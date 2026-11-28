# Glucemia, diabetes y ejercicio — Fase G6: tratamientos (propuesta v0.2)

28 nov 2026 · **v0.2: la v0.1 puesta al día sobre la base calibrada de la G3c** (sesión G6a', Opus 5.5), con las respuestas de la revisión de Fable 5.2 a la calibración (`docs/glucemia/revision-g3-fable.md`, G21 y G22) ya dentro. Sigue sin haber código: es la entrada de la G6b (motor, datos, tests y calibración) y de la G6c (interfaz y fichas). Mantiene la forma de `docs/insuficiencia-cardiaca/propuesta-ic6.md` y lo aprobado en la G1 (`docs/glucemia/propuesta-modelo.md` v0.2: alcance de la G6, C2, C40–C44 y C46).

**Qué cambia de la v0.1 a la v0.2.** La v0.1 se escribió con la base de la G3 (`35eff08`) mientras Fable revisaba la calibración; la revisión cambió siete relaciones (439 en dos tramos con el modulador **499**, 442 con umbral **0,35**, 416 a **0,8**, 429 a **0,71**, 407 a **0,3**, 435 a **0,3**, 425 a 0,32) y el mapa, y la G3c lo aplicó (`491ad1a`). **El prototipo se ha repetido entero sobre esa base** (`/tmp/claude-0/g6b/`) y con eso:

- **Tres de los diez hallazgos de la v0.1 los resuelve la base y desaparecen** (F2, F6 y F9): las cetonas de la tipo 1 tratada, las cetonas del sano con metformina y la enfermedad renal con insulina inyectada. **El caso 43 ya cabe** (era la única celda ✗ de la v0.1).
- **Cambian cinco pesos de partida** (458, 460, 461, 464 y 466) y **cae una pregunta de la propuesta** (P9: el mapa y el aviso ya traen `CETONAS_ACIDOSIS` de la G3c).
- **El caso 38 cambia de ruedas** (pasa a la tipo 2) porque con la acidosis graduada de la 442 la versión de la v0.1 ya era cetoacidosis.
- **Un hallazgo nuevo, F11:** la zona de hipoglucemia, que esta fase abre por primera vez, tiene estados que no convergen con la amortiguación del tema. Se propone un ajuste de la base (la 414 a 0,6) que no toca ningún caso 1–15: pregunta nueva **P19**.

**Cómo se ha comprobado.** Con el motor real (`simular` de `src/motor/motor.ts`) y el modelo calibrado del tema tal como está en la rama (`glucemia` de `src/temas/glucemia/index.ts`, commit `491ad1a`), importados tal cual en un prototipo desechable fuera del repositorio (`/tmp/claude-0/g6b/`), con los 9 nodos y las 22 relaciones nuevas encima, `horizonteHoras` 0,2 y la comida como desencadenante. El cambio de motor que propone esta fase (tratamientos de base en la partida, apartado «Escala Horas») se emula dando a los tratamientos de base el tipo `causa`, que es lo que el motor dejaría en la partida; no se ha tocado el motor. **Los casos 1–15 no cambian:** 1485 valores (15 casos × 3 escalas × 33 nodos) idénticos al modelo de la rama, **diferencia máxima 0**, con las dos maneras de montar la partida y también con el ajuste de la 414 de P19. Los números siguen siendo **sin calibrar**: dicen qué cabe y qué no, no cuánto vale cada peso. **Convergencia:** los 43 estados de la tabla de casos y 600 combinaciones al azar × 3 amortiguaciones (0,1, 0,15 y 0,2), todas convergidas con la 414 en 0,6 (sin ella, 17 de 1800: F11). **Frases:** las 49 de la v0.1, recotejadas hoy (49 de 49 en el resumen), y **11 nuevas, 11 de 11** (`/tmp/claude-0/g1s/cotejar-g1.mts`, `NODE_USE_ENV_PROXY=1`, normalización de `scripts/cotejo.ts`): **60 de 60, 35 artículos**.

## Resumen

La G6 añade **9 tratamientos** como ruedas (0 = sin, 1 = dosis plena): **insulina basal**, **metformina**, **iSGLT2** (el nodo `isglt2` de la insuficiencia cardíaca, reutilizado), **agonista de GLP-1** y **sulfonilurea**, que actúan en todas las escalas; y, **solo en «Horas»**, **insulina rápida**, **glucosa oral**, **glucosa intravenosa** y **glucagón de rescate**. Entran los dos que pedía C44 (sulfonilurea y glucagón de rescate) y no se quita ninguno. Añade **20 relaciones nuevas** (450–469, el bloque lleno) y **2 del modelo en la reserva** (497 y 498: la comida en «Horas», C2; la 499 la gastó la G3c), con **la candidata C40 dentro**, porque ya tiene frase cotejada (452 y 453, 20811038). **Ninguna relación nueva es un supuesto.** Propone la escala **«Horas»** con la comida como desencadenante, **un cambio de motor** (los tratamientos de base van en la partida), **dos avisos** (hipoglucemia, en dos grados, y cetoacidosis, también euglucémica, con un aviso previo de cetosis con iSGLT2) y **29 casos de tratamiento (16–44)** con sus comparaciones «frente a».

Lo que la G6 quiere enseñar (sin cambios respecto a la v0.1, con el caso 38 reconstruido):

1. **El péptido C separa la insulina propia de la inyectada.** Con insulina inyectada la insulina de la sangre sube y el péptido C se queda en el fondo; con una sulfonilurea suben las dos. Es la llave de la tipo 1 frente a la tipo 2 y de la hipoglucemia «que no cuadra» (casos 16, 29, 30 y 42).
2. **La hipoglucemia del diabético es la dosis más la defensa que falla.** La insulina inyectada no baja cuando la glucosa baja y, sin célula β, el glucagón no sube: con la misma dosis de insulina rápida, la tipo 1 cae a −0,50 y el sano a −0,21, y el glucagón del sano sube y el de la tipo 1 no (casos 19 y 20; G-E10).
3. **Cada rescate tiene su condición.** La glucosa por boca sirve si puede tragar; el glucagón saca glucosa del hígado y **no funciona con el depósito vacío** (ayuno, regla 419) ni basta solo si sigue la insulina alta; la glucosa por vena es del hospital (casos 21–23).
4. **En la cetoacidosis se sigue con la insulina y se añade glucosa.** La insulina cierra la grasa y las cetonas; cuando la glucosa baja, la glucosa por vena deja seguir con la insulina sin hipoglucemia; la glucosa sola empeora todo (casos 24–26). El potasio, que estaba normal o alto, baja al tratar.
5. **Los fármacos de la tipo 2 actúan en sitios distintos del mismo mapa:** la metformina, en el hígado (y sube el lactato, que solo se convierte en acidosis con el riñón enfermo y un segundo golpe); la sulfonilurea, en la célula β (y no hace nada sin ella); el agonista de GLP-1, en la célula β que responde a la glucosa, en la célula α y en el vaciado del estómago (sin hipoglucemia propia); el iSGLT2, en el riñón (y menos cuanto menos filtra) (casos 27–36).
6. **La glucosa normal no descarta la cetoacidosis.** Con un iSGLT2 y poca insulina la glucosa no avisa: cetoacidosis euglucémica (casos 37 y 38; G-E3 se cierra aquí con su fuente).
7. **En la consulta de fisioterapia:** quién puede tener una hipoglucemia (insulina y sulfonilurea, no la metformina ni el GLP-1 solos), qué preguntar (la última dosis, si ha comido) y qué hacer (la regla de los 15 g; si no puede tragar, glucagón y 112).

Lo que **no** cambia: ningún nodo, relación ni intensidad de los otros tres temas (el iSGLT2 de la IC se reutiliza como nodo; sus relaciones 355 y 357 no entran aquí), y ninguna flecha de los casos 1–15 de la glucemia (los tratamientos valen 0 en ellos; comprobado: diferencia 0, también con el ajuste de P19).

## Lo que la base de la G3c ya resuelve (G21)

Las ocho notas de G21 de la revisión, comprobadas en el prototipo nuevo:

| Nota de G21 | Qué decía | Qué sale en el prototipo sobre la base de la G3c |
| --- | --- | --- |
| (a) Peso de la insulina inyectada | 2 o más (la escala satura por debajo de 0, G13) | Se mantiene la **450 y la 451 en 2**: la tipo 1 con basal 0,7 queda en +0,06 (dosis 0,8, −0,12; dosis 0,6, +0,22) |
| (b) La hipoglucemia tiene suelo | «↓↓» no se alcanza en estado estable: el segundo grado, en −0,3 | En «Horas» sí se alcanza (caso 19, −0,50; caso 23, −0,62), porque el glucógeno de la partida ya está donde está. **Los umbrales −0,15 y −0,3 se mantienen** (P18) |
| (c) C40 | Deja de hacer falta para las cetonas y se queda para lo suyo | Cierto: sin C40, el caso 16 tiene cetonas +0,12 (antes +0,31) y ya no sale en cetosis. **C40 se queda** por lo demás: con ella el caso 16 pasa de +0,16 a +0,06 de glucemia y la caída del caso 19 frente al 20 crece de 0,17 a 0,29 (G-E10) |
| (d) P11, cetonas del sano con metformina | Se resuelve en la base | **Resuelto:** sano con metformina, cetonas **+0,07** (v0.1: +0,14, a 0,01 de la franja). **F6 desaparece** y la regla «< 0,15» queda solo como test |
| (e) P13 y F9, insulina y riñón | Se resuelve con la 407 en 0,3 | **Resuelto:** el **caso 43 cabe** (glucemia −0,06 frente a +0,06 del 16: baja 0,11). **F9 desaparece** |
| (f) P4, iSGLT2 | Con la 435 en 0,3 la vía física ya baja la glucosa; la 458 puede quedarse más débil | A medias: con la 457 sola (sin 458) la tipo 2 baja de +0,35 a **+0,30**, no a +0,27 (la 433 de la G3c quedó en 1,4, no en 1,16). **La 458 baja de 0,3 a 0,25** y sigue haciendo falta |
| (g) P9, cetoacidosis del mapa | Sí, atada al umbral de la 442 (0,35) | **Hecho en la G3c:** `CETONAS_ACIDOSIS` = 0,35 en `mapa.ts`, con test que la ata a la 442. **El aviso usa la misma constante** y **P9 se retira**. El caso 28 (acidosis láctica, cetonas +0,23) ya no se llama cetoacidosis ni en el mapa ni en el aviso: **F8 queda resuelto a medias** (sigue haciendo falta la 443, ver P10) |
| (h) Cetoacidosis euglucémica | En la tipo 2 sale sola; **en la tipo 1 no** | Confirmado. El **caso 37 se construye bajando la dosis** (tipo 1 con basal 0,2 y iSGLT2: glucemia +0,37, cetonas +0,57, bicarbonato −0,53), que es lo que pasa en la clínica, y el **caso 38 pasa a la tipo 2** (ver «Casos») |

De los diez hallazgos de la v0.1 quedan en pie **F1, F3, F4, F5, F7, F8 (a medias) y F10**; **F2, F6 y F9 los resuelve la base**; y entra **F11** (convergencia en la hipoglucemia).

## Nodos: 9 tratamientos

Sin cambios respecto a la v0.1.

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

Todos `tipo: 'farmaco'`, rango 0–1, etiquetas «sin · dosis plena», en la pestaña «Tratamientos». Los cuatro «solo en Horas» lo son por el dato, como los sueros (todas sus relaciones de suma con `tiempo` y `hasta` en «horas»), y girarlos pasa a «Horas». «De base» quiere decir que en «Horas» van **en la partida** (cambio de motor, apartado «Escala Horas»). Los códigos G1–G8 son provisionales (la G6b elige).

**El iSGLT2, una sola vez.** El nodo `isglt2` vive en `src/fisiologia/tratamientos-corazon.ts` (F10); la glucemia lo importa con nombre y explicación del tema, como hace con el simpático o la TFG. Sus relaciones de la IC (355, natriuresis; 357, remodelado) no pasan: este tema no tiene sodio corporal ni corazón. Las de aquí son nuevas (457–459).

**Sulfonilurea y glucagón de rescate (C44): entran los dos.** La sulfonilurea es, con la insulina, el otro fármaco que da hipoglucemia (15200348: «The major adverse effect of sulphonylureas is hypoglycaemia»), y en el modelo es la pareja exacta de la insulina basal: las dos bajan la glucosa de la tipo 2 casi lo mismo (0,11 y 0,15), pero una sube el péptido C y la otra no (casos 29 y 30). El glucagón de rescate es lo que un fisioterapeuta puede tener que usar o pedir, y enseña la 419 (el depósito vacío); con la 416 en 0,8 (G9) esa lección es ahora más clara que en la v0.1. No se quita ninguno: la glucosa intravenosa, la candidata a salir según C44, se queda porque es la que deja enseñar la lección 4 y la hipoglucemia del hospital (P7).

**Fuera:** inhibidores de la DPP-4, pioglitazona (P14), insulinas premezcladas, bombas y asa cerrada, agonistas duales GIP/GLP-1, acarbosa, meglitinidas, bicarbonato y potasio de la cetoacidosis y el suero de la cetoacidosis (no hay volumen en el tema).

## Cómo actúan

| Tratamiento | Cómo, en el modelo | Por qué así |
| --- | --- | --- |
| Insulina basal y rápida | **Suma sobre «Insulina»** (450, 451), no sobre la secreción: la insulina inyectada llega a los tejidos sin pasar por la célula β ni por el péptido C. Y **frena algo la célula α** desde la sangre (452, 453: C40) | Lo que la G1 dejó preparado. La rápida y la basal se diferencian **por la escala**, no por su curva: la basal está en la partida y en todas las escalas; la rápida, solo encima, en las horas de un bolo |
| Metformina | **Suma** sobre la gluconeogénesis (−, 454) y el lactato (+, 455). La TFG baja **multiplica** su lactato (456, `modula` con `soloNegativo`) | 32897388: el efecto principal es frenar la gluconeogénesis. 26773926: sube el lactato según su concentración, que sube con el riñón enfermo. No toca la insulina: no da hipoglucemia sola |
| iSGLT2 | **Suma** sobre la glucosuria (+, 457) y sobre la glucemia (−, 458); la TFG **modula** las dos (459, como la 434) | Ver «La glucosa que el iSGLT2 saca por la orina» y P4 |
| Agonista de GLP-1 | **Modula** la 403 (glucemia → secreción, +, 460): potencia la secreción que pide la glucosa; **suma** sobre el glucagón (−, 461); **modula** la comida (431 y 497, −, 462): vacía más despacio el estómago | 33068776: «augmentation of hyperglycemia-induced insulin secretion, suppression of glucagon secretion at hyper- or euglycemia, deceleration of gastric emptying». Al ser un `modula` de la 403, solo actúa cuando la glucosa sube y no hace nada sin célula β (la 402 ya modula la 403): sin hipoglucemia propia y sin efecto sobre la insulina en la tipo 1 |
| Sulfonilurea | **Suma** sobre la secreción (+, 463), sin pasar por la glucosa. El déficit de célula β la **modula** (464, como la 402) y la TFG baja la **multiplica** (465) | 15200348 y 11916913: la célula β suelta insulina y péptido C aunque la glucosa esté baja. Sin célula β no hay a quién estimular. 2645125: la enfermedad renal y comer poco preparan la hipoglucemia |
| Glucagón de rescate | **Suma** sobre la glucogenólisis (+, 466, solo en «horas»); el glucógeno vacío la **apaga** (467, como la 419) | 12626323 y 21824265 (lo que sube deprisa con el glucagón es la glucogenólisis, y es la defensa contra la hipoglucemia), 27797928 y 29393039 (falla tras días con pocos hidratos, tras el alcohol y con la insulina muy alta). No entra en el nodo «Glucagón» (ver abajo) |
| Glucosa oral e intravenosa | **Suma** sobre la glucemia (+, 468 y 469, solo en «horas») | 35775070: glucosa de acción rápida si está consciente; glucagón si no hay vía; glucosa por vena si la hay |

### La glucosa que el iSGLT2 saca por la orina (458) — P4 contestada a medias

La vía física es la glucosuria (457) → la glucemia (435). La G3 dejaba la **435 en 0,15** y esa vía no bajaba nada (F4: +0,35 → +0,33). **La G3c la sube a 0,3** (G12), y ahora la vía física sí cuenta: con la 457 sola, la tipo 2 baja de **+0,35 a +0,30**. Sigue siendo poco para la lección del caso 35 (0,15 de diferencia), así que **se mantiene la relación propia 458, con 0,25 en vez de 0,3**:

- Con 457 = 0,4 y 458 = 0,25: tipo 2 **+0,17** (baja 0,18), con enfermedad renal **+0,23** (baja 0,10, la mitad: 459), sano **−0,10** con cetonas +0,11 (fuera de la cetosis) y la tipo 1 con poca insulina en **+0,37**, por debajo de 0,4 (lo que el aviso euglucémico necesita, con 0,03 de margen).
- Con 458 = 0,2 el caso 37 se va a +0,41 y deja de ser euglucémico; con 458 = 0,3 (la v0.1) la tipo 2 queda en +0,15 y el caso 37 en +0,33: también cabe, con menos margen por arriba.
- La **alternativa de subir más la 435** ya no está disponible: la G3c la fijó en 0,3 con su propia regla (la poliuria del caso 4, G12). Lo que queda es subir la 457 (con 0,6 la glucosuria del sano llega a +0,54, que es mucha glucosa en la orina para una dosis normal).

Con la 458, la cetoacidosis euglucémica sale como preveía la G1: la glucosa baja, baja la insulina propia, sube el glucagón y suben las cetonas (26861783; 42352947: «reduced insulin secretion and increased glucagon levels, leading to free fatty acid production»). Y con la **499** de la G3c, además, solo si la insulina queda baja, que es lo que dicen las fuentes: por eso el **sano** con iSGLT2 ya no hace cetosis (+0,11) y la **tipo 2 en ayunas** sí (+0,31, caso 38). La producción hepática **sube** con el iSGLT2 (tipo 2: +0,18 → +0,27), como en 24463454 y 26861783.

### El glucagón de rescate (466 y 467) y su techo (F7) — P8 contestada

Se probó como suma sobre el nodo «Glucagón» (la hormona es la misma): pasa por la 416 y la 423 (gluconeogénesis), así que con el depósito vacío seguiría subiendo la glucosa por la gluconeogénesis y la lección de la 419 se pierde. Por eso va **directo a la glucogenólisis** y lo apaga el depósito vacío (467: glucógeno ⊗ 466, +1, `soloNegativo`, la misma regla que la 419; alternativa: añadir la 466 a la lista de la 419, P5).

**El techo sigue ahí, pero ahora el rescate sirve.** La producción hepática es 0,3 · glucogenólisis + 0,7 · gluconeogénesis (G2 de la revisión lo mantiene): aunque la glucogenólisis llegue a +1, el hígado solo sube +0,3. Con la **466 en 8** (la v0.1 proponía 4), el caso 22 pasa de −0,50 a **−0,27**: sube **0,23** y **sale de la hipoglucemia grave**, aunque **sigue en hipoglucemia**. Y el techo se ve: la glucogenólisis queda en **+0,86** y con la 466 en 12 sube a +0,99 y la glucemia solo 0,03 más (−0,23). Se propone **aceptarlo como lección** («el glucagón sube la glucosa y saca de lo peor, pero no quita la insulina: después hay que comer») y decirlo en la ficha. Que la insulina alta lo frene sale solo (la 415 resta) y coincide con 29393039. **No hace falta tocar los pesos de la producción hepática** (la alternativa 0,4 · 0,6 de G2): con la 416 en 0,8 y la 466 en 8 la lección cabe.

### C40: la insulina de la sangre también frena la célula α (452 y 453) — P3

**Tiene frase**: Cooperberg y Cryer 2010 (20811038), en personas con tipo 1 a las que se infunde insulina (glulisina). Sale de **los dos nodos de insulina inyectada** (452 desde la basal, 453 desde la rápida, 0,3), no del nodo «Insulina», que se mueve en los casos 1–15.

**Qué cambia ahora (y qué ya no).** Con la base de la G3c, el motivo de la v0.1 («sin C40 la tipo 1 tratada sale en cetosis») **ya no vale**: lo arregla la 499 (G21c).

| Situación | Sin C40 | Con C40 (0,3) |
| --- | --- | --- |
| Tipo 1 con basal 0,7 (estable): glucemia · glucagón · cetonas | **+0,16** · +0,29 · +0,12 | **+0,06** · +0,09 · +0,04 |
| El bolo sin comer (caso 19): glucemia · glucagón | −0,36 · +0,33 | **−0,50** · +0,03 |
| El sano con la misma dosis (caso 20): glucemia | −0,19 | −0,21 |
| Diferencia 19 − 20 (la lección de G-E10) | 0,17 | **0,29** |

Lo que C40 aporta hoy: la tipo 1 bien tratada queda **en la glucosa normal** (+0,06 frente a +0,16, que es «↑») y su glucagón **no responde** a la hipoglucemia, así que cae bastante más que el sano con la misma dosis. Eso sigue siendo G-E10 y la lección 2. Sin C40 todo se enseña igual, pero más flojo.

## Relaciones reutilizadas

Ninguna nueva de la biblioteca de otros temas. Se usan, sin cambiarlas, las del modelo que los tratamientos necesitan: 402 (déficit ⊗ 403: sin célula β, el GLP-1 tampoco tiene a quién potenciar; la G3c la devolvió a **1**), 407 (la TFG baja sube la insulina, también la inyectada; ahora en 0,3: es lo que hace que el caso 43 quepa), 415 (la insulina alta frena el rescate), 416 (en 0,8: el glucagón abre el grifo del glucógeno), 419 (como modelo de la 467), 434 (como modelo de la 459), 442 (con umbral 0,35: es la que marca cuándo hay acidosis), 443 (lactato → bicarbonato: con la metformina se alcanza por primera vez, ver P10), 445 (la insulina baja el potasio al tratar) y 499 (el glucagón solo abre la cetogénesis si falta insulina: la que deja que los fármacos no den cetonas al sano).

**Dos cambios del tema en relaciones existentes:**

| # | Relación | De | A | Por qué | Casos 1–15 |
| --- | --- | --- | --- | --- | --- |
| P10 | **443** · lactato → bicarbonato (umbral 0,4) | 1 | **2** | Con 1, la metformina con enfermedad renal y estrés (caso 28b) deja el bicarbonato en −0,12 («=») y la lección de la acidosis láctica no se ve; con 2, en −0,24. Con 1,5, −0,18 (cabe con 0,03 de margen) | Ninguno la alcanza (lactato máximo +0,22): **sin cambios** |
| **P19** | **414** · glucemia → adrenalina (umbral −0,15) | 1 | **0,6** | **F11**: con 1, el codo del umbral en la zona de hipoglucemia hace oscilar el lazo; 17 de 1800 simulaciones no convergen con amortiguación 0,15 o 0,2 (todas con la glucemia entre −0,13 y −0,28). Con 0,6, **0 de 1800**; la adrenalina del caso 19 sigue en «↑» (+0,20) | Ninguno baja de −0,02: **diferencia 0** (comprobado) |

## Relaciones nuevas (450–469, 497 y 498)

Pesos de partida (sin calibrar; los del prototipo nuevo). «Horas»: `tiempo` y `hasta` en «horas», como los sueros. **Todas tienen frase literal cotejada**; ninguna es un supuesto. La comida de «Horas» va en la reserva del modelo (497 y 498), no en el bloque de tratamientos (C2; P6). **La 499 ya no está libre: la gastó la G3c** (modulador Insulina ⊗ 439); si hiciera falta otro número del modelo, va a 500–519.

| # | Relación | Signo | Partida (v0.1) | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 450 | Insulina basal → Insulina | + | 2 (=) | Minutos | 30929185, 27196896 | La basal cubre las 24 horas entre comidas; entra en la sangre sin pasar por la célula β: la insulina sube y el péptido C no. Con 2, la basal 0,7 deja a la tipo 1 en glucosa normal (+0,06) |
| 451 | Insulina rápida → Insulina | + | 2 (=) | **Horas** | 30929185, 28183452 | El bolo de la comida (o la corrección, o la perfusión), en las horas que actúa |
| 452 | Insulina basal → Glucagón | − | 0,3 (=) | Minutos | 20811038 | **C40.** La insulina de la sangre también frena la célula α, menos que la del islote (412) |
| 453 | Insulina rápida → Glucagón | − | 0,3 (=) | **Horas** | 20811038 | **C40**, la de la rápida |
| 454 | Metformina → Gluconeogénesis | − | 0,3 (=) | Minutos | 32897388 | Frena la gluconeogénesis: su efecto principal. Con la 499 en la base ya cabría 0,4 (el sano se queda en cetonas +0,10), pero 0,3 basta para la lección (0,12 de diferencia con el caso 7) |
| 455 | Metformina → Lactato | + | 0,2 (=) | Minutos | 26773926 | Frena la respiración mitocondrial del hígado y sube el lactato según su concentración. Con 0,3 el riñón enfermo **solo** ya acidificaría (−0,17): no cabe |
| 456 | TFG ⊗ 455 | modula (−1, `soloNegativo`) | — | — | 26773926 | Con el riñón enfermo la metformina se acumula: más lactato (+0,34 frente a +0,20). La acidosis láctica pide además un segundo golpe |
| 457 | iSGLT2 → Glucosuria | + | 0,4 (=) | Minutos | 33190567 | Baja el umbral y el máximo de reabsorción: glucosa en la orina con la glucemia normal (+0,38 en el sano) |
| 458 | iSGLT2 → Glucemia | − | **0,25** (0,3) | Minutos | 33190567, 24463454 | La glucosa que sale por la orina baja la glucemia. Baja porque la 435 de la G3c ya hace parte del trabajo (P4) |
| 459 | TFG ⊗ 457 y 458 | modula (+0,6) | — | — | 27878313, 26511213 | Como la 434: la válvula funciona mientras se filtre |
| 460 | Agonista de GLP-1 ⊗ 403 | modula (**+0,2**; 0,4) | — | — | 33068776 | Potencia la secreción que pide la glucosa alta. **Con 0,4 el lazo del sano no converge** con amortiguación 0,15 o 0,2 sobre la base de la G3c (la 429 en 0,71 subió la ganancia): 0,2 converge en toda la rueda |
| 461 | Agonista de GLP-1 → Glucagón | − | **0,5** (0,3) | Minutos | 33068776 | Frena el glucagón con la glucosa alta o normal. Sube para compensar la 460: la tipo 2 baja 0,16 (con 0,3, 0,10, al filo de la lección) y el sano sigue sin hipoglucemia (−0,08) |
| 462 | Agonista de GLP-1 ⊗ 431 y 497 | modula (−0,4) | — | — | 33068776 | Vacía el estómago más despacio: la glucosa de la comida sube menos (en «Minutos» y en «Horas») |
| 463 | Sulfonilurea → Secreción de insulina | + | 0,8 (=) | Minutos | 15200348, 11916913 | Cierra el canal de potasio de la célula β y suelta insulina, también con la glucosa baja: péptido C alto. Con 1 el sano con sulfonilurea llega a −0,31 (hipoglucemia grave): demasiado |
| 464 | Déficit de insulina ⊗ 463 | modula (**−1**; −0,94) | — | — | 15200348, 19729529 | Sin célula β no hay a quién estimular; **el mismo peso que la 402, que la G3c devolvió a 1** (alternativa: añadir la 463 a la lista de la 402, P5) |
| 465 | TFG ⊗ 463 | modula (−1, `soloNegativo`) | — | — | 2645125 | La enfermedad renal (y comer poco, la edad) prepara la hipoglucemia de la sulfonilurea |
| 466 | Glucagón de rescate → Glucogenólisis | + | **8** (4) | **Horas** | 12626323, 21824265, 35775070 | Saca glucosa del glucógeno. Sube porque el hígado solo pasa 0,3 de la glucogenólisis a la producción hepática: con 8, el rescate sube la glucosa 0,23 y saca del grave (F7); por encima de 12 la glucogenólisis satura |
| 467 | Glucógeno ⊗ 466 | modula (+1, `soloNegativo`) | — | — | 27797928, 29393039, 21824265 | Con el depósito vacío el glucagón no saca glucosa: el caso 23 da **exactamente** lo mismo con y sin rescate (alternativa: lista de la 419, P5) |
| 468 | Glucosa oral → Glucemia | + | 0,6 (=) | **Horas** | 35775070, 41821607 | 15 g de glucosa y volver a medir a los 15 minutos: el caso 21 sube 0,39 y sale de la hipoglucemia |
| 469 | Glucosa intravenosa → Glucemia | + | 1 (=) | **Horas** | 35775070, 2645125 | Por vena, si hay vía; en la hipoglucemia por sulfonilurea, mantenida |
| 497 | Comida rica en hidratos → Glucemia | + | 1,1 (= 431) | **Horas** | 3524617 | La comida de «Horas» (C2): la misma frase y el mismo peso que la 431, que solo actúa en «Minutos» |
| 498 | Comida rica en hidratos → Secreción de insulina | + | 0,4 (= 404) | **Horas** | 29364588 | El efecto incretina en «Horas»: la misma frase y el mismo peso que la 404 |

**Cuentas:** 20 nuevas en 450–469 (13 de suma y 7 `modula`; el bloque de tratamientos queda **lleno**: lo que llegue después va a 520–539, C46) y 2 en la reserva del modelo (497 y 498; **la 499 la usó la G3c**, así que la reserva del modelo queda agotada y lo siguiente va a 500–519). Con la alternativa de P5 quedan libres la 464 y la 467. Las 22 van en un archivo nuevo de la biblioteca, `src/fisiologia/tratamientos-glucosa.ts` (la 497 y la 498 pueden ir en `glucosa.ts`, con el modelo).

**Los casos 1–15 no cambian:** los tratamientos valen 0 (una suma desde 0 no aporta; un `modula` desde 0 multiplica por 1); la 497 y la 498 no actúan en «minutos», «días» ni estado estable, y la 443 no se alcanza. La 414 de P19 tampoco los toca. Comprobado en el prototipo: 1485 valores, diferencia 0.

## Frases (60, cotejadas el 28 nov 2026: 60 de 60)

Cotejo con `/tmp/claude-0/g1s/cotejar-g1.mts` (TSV n · pmid · frase; `efetch` de PubMed, `elink` y `efetch` de PubMed Central si no está en el resumen; normalización de `scripts/cotejo.ts`; `NODE_USE_ENV_PROXY=1`): **las 49 de la v0.1 (49 de 49, recotejadas hoy) y 11 nuevas (11 de 11), todas en el resumen de PubMed**; 35 artículos. Las marcadas «(G1)» ya estaban cotejadas en la propuesta del modelo y las marcadas «(G3c)» están ya en `bibliografia.ts` desde la G3c.

### Nuevas en la v0.2

| PMID | Frase literal | Para |
| --- | --- | --- |
| 26078479 | «We identified 13 episodes of SGLT-2 inhibitor-associated euDKA or ketosis in nine individuals, seven with type 1 diabetes and two with type 2 diabetes, from various practices across the U.S.» | Caso 38 en la tipo 2 (G21h) |
| 26078479 | «SGLT-2 inhibitors should only be used with great caution, extensive counseling, and close monitoring in the setting of type 1 diabetes.» | Caso 37, ficha del iSGLT2 |
| 42352947 | «These drugs can cause this disorder through several mechanisms, including reduced insulin secretion and increased glucagon levels, leading to free fatty acid production, which generally occurs in the presence of some risk factors such as reduced dietary carbohydrates, intercurrent illnesses, surgical stress and alcohol consumption.» | 458, casos 37 y 38, aviso euglucémico |
| 42882058 | «Fasting or poor oral intake was the commonest precipitant (11/15).» | Caso 38 (el ayuno es la rueda que lo desencadena) |
| 42882058 | «clinicians should nonetheless consider ketoacidosis in exposed patients with anion-gap acidosis or ketosis even without hyperglycemia» | Aviso euglucémico, «En la consulta» |
| 42882058 | «Fifteen cases met the criteria (median age 61 years; 6/15 nondiabetic; 6/15 receiving it for heart failure).» | Límite: el sano con iSGLT2 y ayuno también hace cetonas (+0,38) |
| 18184896 (G3c) | «A HCO(3) level of 18 mEq/l corresponded with betaOHB levels of 3.0 and 3.8 mmol/l in children and adults, respectively.» | Umbral del aviso de cetoacidosis (`CETONAS_ACIDOSIS`, 0,35) |
| 21824265 (G3c) | «The enhancement of glycogenolysis in response to elevated glucagon is critical in the life-preserving counterregulatory response to hypoglycaemia, as well as a key factor in providing adequate circulating glucose for working muscle during exercise.» | 466 (el rescate con glucagón) |
| 21824265 (G3c) | «This dramatic rise in glycogenolysis in response to hyperglucagonemia wanes with time.» | 467, F7 (el efecto se agota) |
| 6134753 (G3c) | «glucagon can further augment KB production when FFA concentrations are increased but only in the setting of insulin deficiency» | Por qué los fármacos que bajan la glucosa ya no dan cetonas al sano (499) |
| 6134753 (G3c) | «When basal plasma insulin concentrations were maintained, hyperglucagonemia did not further increase KB production» | Lo mismo, en la tipo 1 tratada (caso 16) |

### Las de la v0.1 (49, sin cambios)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 30929185 | «While prandial insulins are designed to have quick time-action profiles that minimize postprandial glucose excursions, basal insulins are designed to have a protracted time-action profile to facilitate basal glucose control over 24 h.» | 450, 451 |
| 30929185 | «Given that all insulins have the same mechanism of action at the target tissue level, the differences in time-action profiles are achieved through different mechanisms of protraction, resulting in different behaviors in the subcutaneous space and different rates of absorption into the circulation.» | 450, 451 (por qué se diferencian por la escala) |
| 27196896 (G1) | «Since, in contrast to insulin, C-peptide is not extracted by the liver and other organs, C-peptide reflects endogenous insulin secretion more accurately than insulin.» | 450, casos 16, 30 y 42 |
| 28183452 | «fixed rate insulin infusion represents the best option to suppress hepatic glucose production, ketogenesis, and lipolysis.» | 451, caso 24 |
| 28183452 | «Insulin therapy should be guided by β-hydroxybutyrate normalization and not by blood glucose.» | Casos 24 y 25, G-E21, inercia de las cetonas (F10) |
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
| 26861783 | «The associated hormonal milieu (lower insulin-to-glucagon ratio) favors glucose release and ketogenesis.» | 458, caso 38 |
| 42340294 (G1) | «Diabetic ketoacidosis is a severe complication of diabetes mellitus resulting from profound absolute or relative insulin deficiency and counterregulatory hormone excess.» | Casos 37 y 44 |
| 2509198 (G1) | «Failure to recognize the magnitude of total-body potassium depletion and to begin replacement despite an initially normal serum potassium level may lead to fatal cardiac arrhythmia.» | Caso 24, G-E24 |
| 26615015 (G1) | «An important clinical role of C-peptide is differentiating between type 1 and type 2 diabetes.» | Casos 29 y 30 |
| 32455432 (G1) | «Risk of hypoglycemia is increased by failure of kidney gluconeogenesis, impaired insulin clearance by the kidney, defective insulin degradation due to uremia» | Caso 43 |

**Artículos nuevos para `bibliografia.ts`** (los 18 de la v0.1 y 15887449 siguen pendientes; dos más en la v0.2): 42352947 · Confederat L, Pînzariu A, Serban IL, Condurache M, Dragostin O. SGLT2 inhibitors between benefits and euglycemic ketoacidosis: a concise review. Int J Mol Sci. 2026;27(12):5224. doi:10.3390/ijms27125224 · 42882058 · Itagaki H, Endo T. Ketoacidosis at hypoglycemic and low glucose levels associated with SGLT2 inhibitor use: a descriptive systematic review of published cases. J Clin Med. 2026;15(19):7595. doi:10.3390/jcm15197595. Las frases de 18184896, 21824265 y 6134753 ya están en `bibliografia.ts` (G3c).

**Candidatos que no se usan:** 39052901 y 19564476 (consensos de crisis hiperglucémicas): sin resumen en PubMed. 27872155 (posición ADA/EASD sobre los 54 mg/dL): sin resumen; el segundo grado del aviso se apoya en 8447379. 27042263: el resumen es una frase sin dato. 35932416 y 26294774 (sin resumen).

## Escala «Horas» en la glucemia

### Qué representa

«Horas» = **las horas que siguen a una comida, a un bolo de insulina, a una hipoglucemia o al primer tratamiento de una cetoacidosis**, con el patrón de la natremia y de la IC (`simularHoras`): primero el paciente (partida), y encima lo que pasa en esas horas, con lo lento congelado.

| Paso | En este tema |
| --- | --- |
| 1. Partida | Las causas **y los tratamientos de base** (insulina basal, metformina, iSGLT2, GLP-1, sulfonilurea), en estado estable (**crónica**, por defecto: «su día a día») o en «Días» (**aguda**: «unos días», el debut o la infección que descompensa). El ayuno va dentro de la partida (C1) |
| 2. Encima | Los cuatro «solo en Horas» (insulina rápida, glucosa oral, glucosa intravenosa, glucagón de rescate) y la **comida** (desencadenante, J3 de la IC6), con la 451, 453, 466, 468, 469, 497 y 498 |
| 3. Lo lento, congelado | La HbA1c (446) y la enfermedad renal (41) quedan en el valor de la partida en la crónica y apagadas en la aguda. El glucógeno (acumulador) se mueve durante el horizonte: tras comer se llena (tipo 1 tratada: −0,07 → +0,02) y el glucagón de rescate lo vacía (+0,12 → −0,70). La 441 (cetonas), la 448 y la 449 (cortisol) ya actúan |

**`horizonteHoras` 0,2**, como la natremia y la IC. Paso 0,005, como el tema. Todos los casos del prototipo convergen (con la 414 de P19, también con amortiguación 0,1 y 0,2).

**Partida por defecto: la crónica** (P2). La lección más frecuente del tema en «Horas» es la del paciente de siempre con su tratamiento (bolo, comida, hipoglucemia, rescate). La cetoacidosis se enseña en la aguda: el caso 4 en «Días» (cetonas +0,63, bicarbonato −0,63) es la cetoacidosis de unos días. Nombres del interruptor (`vista.textos.horas`): «Su día a día (estado estable)» y «Unos días (debut o enfermedad)».

### Desencadenantes: la comida (C1, C2)

`horas.desencadenantes: ['comida']`. En «Horas» la comida no va en la partida y actúa encima con relaciones propias (497 y 498), porque la 404 y la 431 tienen `hasta: 'minutos'` (C2). Con la opción limpia de C2 no hay que tocar `relacionActiva` ni pasar las instantáneas de los otros temas. En «Minutos» la comida sigue como siempre; en «Días» y estado estable, nada. La interfaz deja de marcarla «solo en Minutos»: pasa a «en Minutos y en Horas».

Comprobado sobre la base de la G3c: el sano tras comer da +0,20 en «Minutos» y +0,22 en «Horas»; la tipo 2 tras comer en «Horas», +0,69 con glucosuria +0,38 (en «Minutos», caso 8, +0,70).

**El estrés no es desencadenante** (P15): se queda en la partida. «Días de enfermedad» de la tipo 1 tratada es el caso 44 en «Días».

### Tratamientos de base en la partida (cambio de motor, P1)

En la natremia y en la IC la partida de «Horas» va **sin tratamientos** y todo lo que se gira va encima (J4 de la IC6). En la glucemia eso no sirve: la tipo 1 con su insulina basal en «Horas» tendría como partida **la tipo 1 sin insulina** (la cetoacidosis), con la HbA1c del paciente sin tratar congelada y el glucógeno de la cetoacidosis.

| Tipo 1 con basal 0,7 en «Horas» (crónica) | J4, como la IC (todo encima) | Tratamientos de base en la partida |
| --- | --- | --- |
| Sin nada más: glucemia · HbA1c · glucógeno | −0,05 · **+0,55** · **−0,43** | +0,06 · +0,06 · −0,07 (igual que su estado estable) |
| Con un bolo sin comer (caso 19): glucemia | −0,55 | −0,50 |
| Y con glucagón de rescate (caso 22): glucemia · lo que sube | −0,49 · **+0,06** | −0,27 · **+0,23** |

Con J4, la HbA1c del paciente bien tratado sale la del debut, y el rescate con glucagón casi no funciona porque parte del glucógeno de la cetoacidosis: la lección del caso 22 se invierte. **Propuesta: una lista del tema, `horas.encima: 'soloHoras'`** (o `horas.tratamientoDeBase: true`): en «Horas», `encimaDeHoras` pone encima solo los tratamientos «solo en Horas» (los que ya marca la interfaz por el dato) más los desencadenantes y el ejercicio de «Horas»; el resto de tratamientos va en la partida. Pocas líneas en `simularHoras`/`encimaDeHoras`; la natremia y la IC no lo declaran y no cambian (sus instantáneas no se regeneran). La ficha y la nota de «Horas» lo dicen: «En Horas, la insulina basal y los fármacos de cada día ya están en la partida; encima, solo lo de estas horas».

### Qué no hace «Horas»

- **Las cetonas no tienen inercia** (son una suma, con `tiempo: 'horas'` en la 441): al tratar la cetoacidosis bajan a la vez que la glucosa (caso 24: cetonas +0,11 con la glucemia ya en +0,16). En la clínica la glucosa se corrige antes y por eso se añade glucosa mientras se sigue con la insulina (28183452). El caso 25 lo enseña con la dosis (la insulina plena sin glucosa da hipoglucemia, −0,46), no con el tiempo. **Sigue siendo un límite** (F10): la G3c no lo toca, porque hacer de las cetonas un acumulador es un cambio de motor que afectaría a «Días» de los casos 1–15 y a su instantánea. Queda como alternativa en P13.
- **Una sola curva por insulina**: la rápida no tiene pico ni cola; la basal no tiene día y noche.
- **El horizonte es uno**: «Horas» es el final de esas horas, no una película. El efecto del glucagón, que se agota al vaciar el depósito (21824265: «wanes with time»), sale como «lo que queda al final».

## Avisos

Van en `avisos` del tema con su umbral, su test y sus frases cotejadas, como el de potasio de la IC; junto al mapa glucosa–cetonas (`ponerAviso` de la vista) y en «Qué mirar». Salen en cualquier escala en la que se dé la condición. Anclas de la glucemia de la G1 (C15): 0 ≈ 90 mg/dL, −0,15 ≈ 70 mg/dL (3,9 mmol/L) y **−0,3 cerca de 54 mg/dL** (3,0 mmol/L); las anclas finales son de la G8.

| Aviso | Cuándo sale (propuesto) | Texto (borrador para Fable) | Fuentes |
| --- | --- | --- | --- |
| **Hipoglucemia** | Glucemia ≤ −0,15 con insulina (basal o rápida) o sulfonilurea ≥ 0,15 | «Glucosa baja con un fármaco que la baja. Si puede tragar: 15 g de glucosa y volver a medir a los 15 minutos; después, algo de comer. No empezar ni seguir el ejercicio hasta que se recupere. Con la tipo 1 o una diabetes de muchos años, los síntomas pueden faltar.» | 8447379, 41821607, 12766131, 23506375, 15200348 |
| **Hipoglucemia grave** | Glucemia ≤ −0,3 con los mismos fármacos | «Hipoglucemia grave. Si no puede tragar o está confuso: nada por boca, glucagón si lo lleva y llamar al 112. Con una sulfonilurea la hipoglucemia puede durar horas.» | 8447379, 35775070, 2645125 |
| **Cetosis con iSGLT2** (precaución) | Cetonas ≥ 0,15 con iSGLT2 ≥ 0,15, sin cetoacidosis | «Cetonas altas con un iSGLT2. Si además hay náuseas, vómitos o malestar, hay que medir las cetonas aunque la glucosa sea normal.» | 26078479, 42352947 |
| **Cetoacidosis** | Cetonas ≥ `CETONAS_ACIDOSIS` (**0,35**, la constante del mapa) **y** bicarbonato ≤ −0,15 | «Cetoacidosis: cetonas muy altas y la sangre se acidifica. Es una urgencia; no es momento de ejercicio.» | 15887449, 42340294, 18184896 |
| **Cetoacidosis euglucémica** | La de arriba con la glucemia < 0,4 (por debajo del umbral del riñón) | «Cetoacidosis con la glucosa casi normal. Con un iSGLT2 (o con poca insulina y sin comer) la glucosa no avisa: lo que manda son las cetonas.» | 26078479, 28099783, 42882058 |

**El umbral de las cetonas ya no lo decide esta propuesta (P9 se retira).** La v0.1 proponía 0,5 propio y avisaba de que el mapa tenía el mismo problema; **la G3c lo resolvió en la base** (G24): `CETONAS_ACIDOSIS` = 0,35, el umbral de la 442, con un test que ata la constante a la relación. El aviso usa esa misma constante, así que el mapa y el aviso no pueden separarse. Comprobado: la metformina con enfermedad renal y estrés (caso 28b: cetonas +0,23, lactato +0,52, bicarbonato −0,24) **no** sale como cetoacidosis ni en el mapa ni en el aviso, que era el problema de F8.

**Comprobados en el prototipo:** hipoglucemia en los casos 20, 22, 31, 42 y el sano con sulfonilurea o basal; grave en el 19, el 23 y la insulina plena sin glucosa del 25; cetoacidosis en el 4, el 24 sin tratar, el 26 y el 32; euglucémica en el 37; cetosis con iSGLT2 en el 38; ninguno en el 28 ni en el 39. Con `Expectativa.avisoHipoglucemia` y `avisoCetoacidosis`, como `avisoSesion` en la IC7.

## Casos de tratamiento (16–44)

Numeración seguida a los casos 1–15, como la natremia (15–36) y la IC (16–40); la G7 seguiría en el 45 (P16). «T1B» = tipo 1 (déficit 1) con insulina basal 0,7; «tipo 2» = resistencia 1 y déficit 0,3. Flechas con los umbrales de siempre; «frente a» = comparación con otro caso, con la partida o con las mismas horas sin el tratamiento, con `comparar.ts` como en la IC. **Prueba**: valor del prototipo sobre la base de la G3c con los pesos de partida de arriba; ✓ cabe, **✗** no cabe (con su motivo).

| N.º | Caso | Ruedas | Escala | Esperado | Prueba (base G3c) |
| --- | --- | --- | --- | --- | --- |
| 16 | La tipo 1 con insulina basal | T1B | Estable | Glucemia =; insulina =; **péptido C ↓↓**; glucagón =; cetonas = (fuera de la franja); bicarbonato =; HbA1c =. Frente al 4: glucemia más baja (0,4), cetonas más bajas (0,4) | +0,06; −0,01; −0,90; +0,09; **+0,04**; 0; +0,06 ✓. Frente al 4 (+0,62 y +0,63) ✓ |
| 17 | Comer sin el bolo | T1B, comida | Horas, crónica | Glucemia ↑↑; glucosuria ↑. Frente a las mismas horas sin comer: glucemia más alta (0,3) | +0,53; +0,17; frente a +0,06 ✓ |
| 18 | Comer con el bolo | T1B, comida, rápida 0,4 | Horas, crónica | Glucemia = o ↑ y más baja que en el 17 (0,2); cetonas =; péptido C ↓↓ | +0,17; 0,00; −0,81 ✓ (baja 0,36) |
| 19 | El bolo sin comer: hipoglucemia | T1B, rápida 0,4 | Horas, crónica | Glucemia ↓↓ (aviso **grave**); **glucagón que no sube sobre la partida**; adrenalina ↑; péptido C ↓↓ | −0,50; +0,03 (partida +0,09: baja 0,06, no sube); +0,20; −0,90 ✓ |
| 20 | El sano con la misma dosis | Rápida 0,4 | Horas, crónica | Glucemia ↓ (aviso); **glucagón ↑** (sube 0,1 sobre la partida); péptido C ↓ (la primera defensa). Frente al 19: glucemia menos baja (0,15) | −0,21; +0,18 (partida 0,00); −0,39 ✓; **0,29** de diferencia ✓ |
| 21 | Glucosa por boca | El 19 con glucosa oral | Horas, crónica | Glucemia = (sale de la hipoglucemia), al menos 0,3 más alta que en el 19 | −0,10 (sube 0,39) ✓ |
| 22 | Glucagón de rescate con el depósito lleno | El 19 con glucagón | Horas, crónica | Glucemia al menos 0,15 más alta que en el 19 y **fuera del aviso grave**; glucógeno ↓; glucogenólisis ↑↑. **Sigue en hipoglucemia**: después, comer | −0,27 (sube **0,23**, aviso de hipoglucemia sin «grave»); −0,70; +0,86 ✓ |
| 23 | Glucagón con el depósito vacío | T1B, ayuno, rápida 0,4, glucagón | Horas, crónica | Frente a las mismas horas sin glucagón: glucemia igual (±0,05); glucógeno en el tope (**declarado**); aviso grave | −0,62 y −0,62 (iguales a cuatro decimales) ✓; −1,00; grave ✓ |
| 24 | Cetoacidosis: la insulina | Déficit 1, rápida 0,6 | Horas, aguda | Frente a las mismas horas sin tratar: glucemia más baja (0,3); cetonas por debajo de 0,35 (y más bajas, 0,3); bicarbonato = (de ↓↓); **potasio de ↑ a =** | +0,16 frente a +0,62; +0,11 frente a +0,63; −0,00 frente a −0,63; +0,06 frente a +0,26 ✓ |
| 25 | … y la glucosa por vena | Déficit 1, rápida 1, glucosa intravenosa 0,5 | Horas, aguda | Glucemia =; cetonas = y no más altas que en el 24. Frente a la rápida 1 sin glucosa: glucemia más alta (0,2), sin hipoglucemia (la otra, aviso grave) | −0,13; 0,00 ✓; −0,46 sin glucosa ✓ |
| 26 | Glucosa sin insulina en la cetoacidosis (el error) | Déficit 1, glucosa intravenosa 1 | Horas, aguda | Glucemia ↑↑ y más alta que sin ella (0,2); cetonas y bicarbonato como sin ella (±0,05) | +0,92; +0,63 y −0,63 (sin ella +0,63 y −0,63) ✓ |
| 27 | Tipo 2 con metformina | Tipo 2, metformina | Estable | Frente al 7: glucemia más baja (0,1); HbA1c más baja (0,1). Insulina = o ↓; **lactato ↑**; cetonas =; sin aviso | +0,24 frente a +0,35 (0,118) ✓; +0,23 frente a +0,34 ✓; +0,03; +0,20; **0,00** ✓ |
| 28 | Metformina, riñón y un segundo golpe | Tipo 2, metformina, enfermedad renal (28a) · y estrés 1 (28b) | Estable | 28a: lactato ↑, más alto que en el 27 (0,1); bicarbonato =. 28b: lactato ↑↑; **bicarbonato ↓**; **sin aviso de cetoacidosis y el mapa sin acidosis**. Frente al mismo sin metformina (28c): bicarbonato = | 28a: +0,34, 0 ✓. 28b: +0,52; −0,24 (443 en 2, P10); cetonas +0,23 < 0,35, «Hiperglucemia con cetosis» sin acidosis ✓. 28c: 0 ✓ |
| 29 | Tipo 2 con sulfonilurea | Tipo 2, sulfonilurea | Estable | Frente al 7: glucemia más baja (0,1). Insulina ↑; **péptido C ↑** | +0,245 frente a +0,354 (0,109; margen 0,009) ✓; +0,49; +0,49 ✓ |
| 30 | Tipo 2 con insulina basal | Tipo 2, basal 0,4 | Estable | Frente al 7: glucemia más baja (0,1). Insulina ↑↑; **péptido C = y no más alto que en el 7**. Frente al 29: péptido C más bajo (0,3) | +0,20 (0,154) ✓; +0,67; +0,00 frente a +0,11 ✓; frente a +0,49 ✓ |
| 31 | La hipoglucemia de la sulfonilurea | Resistencia 0,6, déficit 0,3, sulfonilurea, enfermedad renal, ayuno | Estable | Glucemia ↓ (aviso); péptido C ↑↑; **glucagón = (no sube como en el 20)**. Frente al mismo sin sulfonilurea: glucemia más alta (0,2) | −0,19; +0,68; +0,11 ✓; +0,14 sin ella (0,33) ✓ |
| 32 | Sulfonilurea sin célula β | Déficit 1, sulfonilurea | Estable | Como el 4 (±0,05 en glucemia, insulina, péptido C y cetonas) | +0,62; −0,89; −0,90; +0,63 ✓ |
| 33 | GLP-1 y la comida | Tipo 2, GLP-1, comida | Horas, crónica | Frente a la misma comida sin GLP-1: glucemia más baja (0,15); glucagón más bajo; glucosuria más baja | +0,42 frente a +0,69; −0,61 frente a −0,38; +0,03 frente a +0,38 ✓ |
| 34 | Tipo 2 con GLP-1 | Tipo 2, GLP-1 | Estable | Frente al 7: glucemia más baja (0,1), HbA1c más baja (0,1); glucagón ↓ | +0,197 (0,157) ✓; +0,19; −0,42 ✓ |
| 35 | Tipo 2 con iSGLT2 | Tipo 2, iSGLT2 | Estable | Frente al 7: glucemia más baja (0,15); HbA1c más baja; producción hepática más alta; glucagón no más bajo. Glucosuria ↑; cetonas no más bajas que en el 7 | +0,174 (0,180) ✓; +0,17; +0,27 frente a +0,18; +0,07 frente a −0,07; +0,38; +0,04 ✓ |
| 36 | iSGLT2 con enfermedad renal | Tipo 2, iSGLT2, enfermedad renal | Estable | Frente al 14: glucemia más baja, pero menos de lo que baja el 35 frente al 7; glucosuria menor que en el 35 | +0,232 frente a +0,331 (baja 0,098; el 35, 0,180) ✓; +0,21 frente a +0,38 ✓ |
| 37 | Cetoacidosis euglucémica (bajar la dosis, G21h) | Déficit 1, basal 0,2, iSGLT2 | Estable | Glucemia ↑ y < 0,4; cetonas ↑↑; **bicarbonato ↓↓**; aviso **euglucémico**. Frente al mismo sin iSGLT2: glucemia más baja (0,15) con las cetonas iguales (±0,05) | +0,37 (margen 0,03); +0,57; −0,53 ✓; +0,57 y +0,57 sin él ✓ |
| 38 | Cetosis con iSGLT2 y sin comer (**ruedas nuevas**) | Tipo 2, iSGLT2, ayuno | Días | Glucemia =; cetonas ↑; bicarbonato =; aviso de **cetosis con iSGLT2** (no cetoacidosis). Frente al mismo sin iSGLT2: glucemia más baja (0,15) con las cetonas más altas | +0,10; +0,31; 0 ✓; +0,28 y +0,19 sin él (baja 0,17) ✓ |
| 39 | Control: sano con iSGLT2 | iSGLT2 | Estable | Glucemia =; **glucosuria ↑ con la glucemia normal**; producción hepática =; cetonas = (**fuera de la cetosis**, con la 499: P12 se cierra) | −0,10; +0,38; +0,14; **+0,11** ✓ |
| 40 | Control: sano con metformina | Metformina | Estable | Glucemia = (sin aviso); lactato ↑; cetonas = | −0,07; +0,20; **+0,07** ✓ (P11 se cierra) |
| 41 | Control: sano con GLP-1 | GLP-1 | Estable | Glucemia = (sin hipoglucemia propia); glucagón ↓ | −0,08; −0,37 ✓ |
| 42 | ¿Insulina inyectada o sulfonilurea? | Sano con sulfonilurea · sano con basal 0,3 | Estable | Las dos: glucemia ↓ (aviso). Con la sulfonilurea, péptido C ↑; con la insulina, **péptido C ↓** | −0,27 y −0,16; +0,43 y −0,30 ✓ |
| 43 | Insulina y enfermedad renal | T1B, enfermedad renal | Estable | Frente al 16: glucemia más baja (0,1): el riñón aclara menos la insulina (32455432) | −0,06 frente a +0,06 (**0,112**) ✓ **(era ✗ en la v0.1; lo arregla la 407 en 0,3)** |
| 44 | Días de enfermedad con la insulina de siempre | T1B, estrés 1 | Días | Glucemia ↑↑; cetonas ↑; bicarbonato = (todavía). Frente a T1B en «Días»: glucemia (0,3) y cetonas (0,2) más altas | +0,51; **+0,3508**; **−0,002 ✗ por margen** (las cetonas quedan 0,0008 por encima del umbral de la 442 y el bicarbonato empieza a bajar); frente a +0,07 y +0,04 ✓ |

**Celdas que no caben y por qué (una, y dos al filo):**

- **Caso 44, «bicarbonato = (todavía)» ✗ por margen.** Con la acidosis graduada de la G3c (442 con umbral 0,35), las cetonas de la tipo 1 tratada con unos días de infección caen **justo** en el umbral (+0,3508) y el bicarbonato sale en −0,002: la celda se lee «=», pero por 0,002. Tres salidas para la G6b: calibrar para que las cetonas queden por debajo de 0,33 (bastaría la 452 algo más fuerte); declarar la celda **«= o ↓»** y contar la lección como «la acidosis empieza»; o subir la dosis del caso a basal 0,8 (cetonas +0,26, bicarbonato 0 exacto), que tiene el precio de que T1B 0,8 en «Días» sin estrés ya queda en −0,12 (casi hipoglucemia) y la pareja «frente a» se rompe.
- **Caso 29 al filo (margen 0,009):** la glucemia de la tipo 2 con sulfonilurea baja 0,109 frente al caso 7, y la comparación pide 0,1. La 463 en 1 lo llevaría a 0,13, pero entonces el sano con sulfonilurea entra en hipoglucemia grave (−0,31). Lo resuelve la calibración o un «frente a» de 0,08.
- **Caso 37 al filo (margen 0,03):** la glucemia tiene que quedar por debajo de 0,4 para que el aviso sea euglucémico; sale +0,37. Depende de la 458 (con 0,2, +0,41 y deja de serlo).

**Las parejas que enseñan:** 16 frente a 4; 17–18–19; 19 frente a 20 (la defensa que falta: C40 y G-E10); 19 frente a 21, 22 y 23 (cada rescate, su condición); 24–25–26; 29 frente a 30 y 42 (el péptido C); 31 frente a 20; 32 frente a 4; 35 frente a 36 (el riñón); 37 y 38 frente a 4 (la glucosa no avisa); 27 frente a 28 (la acidosis láctica pide riñón y segundo golpe); 39 y 40 frente a 38 (con la 499, un fármaco que baja la glucosa no hace cetonas si queda insulina); 44 (no dejar la insulina en los días de enfermedad).

**Topes:** solo el glucógeno del caso 23 (declarado; es el del caso 3 en estado estable) y el del caso 31 (ayuno con enfermedad renal: −1,00, el mismo motivo). Ningún otro tope en los 29 casos.

## En la consulta de fisioterapia (borrador para Fable 5.2)

Un texto por tratamiento, como en la IC (`consulta`). Son propios; donde dicen un dato, llevan la fuente de la tabla de frases. Lo del ejercicio de verdad es de la G7: aquí solo lo que el tratamiento cambia.

| Tratamiento | En la consulta de fisioterapia |
| --- | --- |
| Insulina basal | Sola, rara vez da una hipoglucemia; con la rápida o con el ejercicio, sí. Pregunta si la dosis ha cambiado hace poco y ten a mano glucosa. Si en los días de enfermedad la persona la ha dejado «porque no come», avisa: sin insulina la tipo 1 hace cetosis (caso 44) |
| Insulina rápida | El riesgo de hipoglucemia es mayor en las horas que siguen al bolo, sobre todo si no ha comido lo previsto. Antes de la sesión, pregunta cuándo se puso la última dosis y qué ha comido. La hipoglucemia de quien lleva insulina es más honda y avisa menos: la insulina no baja y el glucagón no sube (12766131) |
| Metformina | Sola no da hipoglucemia: no sube la insulina. Puede dar molestias digestivas. Si tiene enfermedad renal y además una infección grave, vómitos o deshidratación, no es momento de ejercicio: es la situación de la acidosis láctica, que es rara (26773926) |
| iSGLT2 | Orina más glucosa y más agua: hidratación y vigilar infecciones urinarias o genitales. Si está enfermo, vomita, no come o va a operarse, la glucosa normal **no** tranquiliza: las cetonas pueden subir con la glucosa casi normal (42352947); deriva si hay náuseas, vómitos o malestar (26078479). En la tipo 1 se usa con mucha prudencia (26078479) |
| Agonista de GLP-1 | No da hipoglucemia por sí solo (33068776); con insulina o sulfonilurea, sí. Náuseas y poca hambre al empezar o al subir la dosis: puede llegar a la sesión sin haber comido. Pierde peso: es buen momento para el trabajo de fuerza |
| Sulfonilurea | Da hipoglucemias como la insulina, más en mayores, si come poco o tiene enfermedad renal (2645125), y pueden durar horas. Ten glucosa a mano; si se repite, que lo sepa su médico |
| Glucagón de rescate | Si la persona no puede tragar o está confusa: nada por boca, glucagón (nasal o inyectado) si lo lleva y llama al 112 (35775070). Funciona peor si lleva días comiendo pocos hidratos o ha bebido alcohol (29393039). Cuando despierte, que coma: el glucagón saca la glucosa del depósito del hígado y ese depósito se agota (21824265) |
| Glucosa oral | La regla de los 15: 15 g de glucosa (pastillas, un vaso de zumo o refresco con azúcar), volver a medir a los 15 minutos y repetir si sigue baja (41821607); después, algo de comer. Con la glucosa por debajo del umbral no se empieza ni se sigue la sesión |
| Glucosa intravenosa | Es del hospital: la hipoglucemia grave con vía y la cetoacidosis cuando la glucosa ya ha bajado, para seguir con la insulina. El paciente con una perfusión de insulina y glucosa está en tratamiento de una urgencia: no es momento de rehabilitación activa |

## Errores frecuentes nuevos (G-E17…G-E24)

| # | Error | Lo cierto | Dónde se ve |
| --- | --- | --- | --- |
| G-E17 | Insulina alta en la analítica = el páncreas fabrica mucha | Con insulina inyectada la insulina sube y el péptido C está bajo; con una sulfonilurea suben las dos (27196896, 11916913) | Casos 29, 30 y 42 |
| G-E18 | Con la glucosa normal no hay cetoacidosis | Con un iSGLT2 y poca insulina, cetoacidosis euglucémica (26078479, 28099783, 42882058). Cierra el «no siempre» de G-E3 | Casos 37 y 38; aviso |
| G-E19 | El glucagón de rescate siempre funciona | Saca glucosa del glucógeno: falla tras días con pocos hidratos o con alcohol, y la insulina alta lo frena (29393039, 27797928); el pico se agota (21824265). Después hay que comer | Casos 22 y 23 |
| G-E20 | La metformina da hipoglucemias | Frena la producción del hígado y no sube la insulina (32897388): sola no la da | Casos 27 y 40 |
| G-E21 | En la cetoacidosis, cuando la glucosa baja se para la insulina | Se sigue con la insulina hasta que bajan las cetonas y se añade glucosa (28183452) | Casos 24 y 25 |
| G-E22 | Solo la insulina da hipoglucemias | La sulfonilurea también, y es la causa más frecuente de hipoglucemia por fármacos (2645125, 15200348) | Casos 31 y 42 |
| G-E23 | Si no come, que no se ponga la insulina | En la tipo 1 la insulina basal no se deja: sin ella, cetosis en horas o días (42340294) | Caso 44; caso 4 |
| G-E24 | Potasio normal en la cetoacidosis = no falta potasio | Falta en el cuerpo y la insulina lo mete en las células: al tratar, baja (2509198) | Caso 24 |

## Qué necesita el motor y la interfaz (G6b y G6c)

1. **Archivo nuevo de la biblioteca** `src/fisiologia/tratamientos-glucosa.ts` con los 8 nodos nuevos y las relaciones 450–469; la 497 y la 498 en `glucosa.ts`. Frases y citas Vancouver en `bibliografia.ts` (**21 artículos** que todavía no están: los 18 nuevos de la v0.1, 15887449 y los dos de la v0.2, 42352947 y 42882058). El tema importa `isglt2` con nombre y explicación propios.
2. **Parámetros del tema:** `horizonteHoras: 0.2`; `horas: { desencadenantes: ['comida'] }`.
3. **Cambio de motor (P1): tratamientos de base en la partida de «Horas»** (`horas.encima: 'soloHoras'` o el nombre que se elija): `encimaDeHoras` lleva solo los tratamientos «solo en Horas», los desencadenantes y el ejercicio de «Horas». Test: la natremia y la IC no lo declaran y sus instantáneas no cambian.
4. **Partida por defecto del tema: la crónica** (P2), con sus nombres (`vista.textos.horas`).
5. **Avisos nuevos** en `AvisosTema`: hipoglucemia (dos niveles) y cetoacidosis (precaución con iSGLT2, cetoacidosis, euglucémica), **con `CETONAS_ACIDOSIS` de `mapa.ts`** (no una constante propia), con `Expectativa.avisoHipoglucemia` y `avisoCetoacidosis`, sus frases en `frasesDeCasosYAvisos` y test en matriz (como `avisoPresionNoSube`).
6. **Mapa glucosa–cetonas: nada que cambiar** (lo hizo la G3c, G23 y G24). Conviene un test de que el aviso y el mapa usan la misma constante.
7. **`cambios` y calibración del tema:** la 443 a 2 (P10) y **la 414 a 0,6 (P19, F11)**, con la zona de hipoglucemia añadida al test de convergencia (amortiguación 0,1, 0,15 y 0,2, con los tratamientos girados).
8. **Casos 16–44** en `src/temas/glucemia/casos-tratamiento.ts`, con `comparaciones`, los topes declarados de los casos 23 y 31 y `consulta` en cada tratamiento (test, como la IC6d).
9. **Casos 1–15 idénticos:** la instantánea `tests/instantaneas/glucemia.json` **no se regenera** (ya se regeneró en la G3c); conviene una instantánea nueva de los casos 16–44 al acabar la G6b.
10. **Interfaz (G6c):** pestaña «Tratamientos» con las 9 ruedas; «Horas» en el selector con el interruptor; la comida marcada «en Minutos y en Horas»; los avisos junto al mapa (el mapa ya tiene sitio para el segundo grado de hipoglucemia, C33, y la franja del bicarbonato de la G3c). En el dibujo (G4), la insulina inyectada necesita su entrada (jeringa o pluma hacia la sangre, sin pasar por el páncreas), la sulfonilurea y el GLP-1 en el páncreas, la metformina y el glucagón de rescate en el hígado, el iSGLT2 en el riñón y la glucosa oral e intravenosa en la sangre: **es diseño**, se pide en el encargo de la vista. Ojo con el plano del mapa de G25 (cetonas de −0,05 a 0,8 y glucemia de −0,6 a 1): **la hipoglucemia de esta fase llega a −0,62** (caso 23), un poco por debajo de lo que preveía la revisión.

**No hace falta:** tocar `relacionActiva` (C2, opción limpia), cambiar ninguna relación de otro tema ni ninguna lista de bloqueo de la biblioteca.

## Lo que dijo el prototipo (sobre la base de la G3c)

**F1. La insulina inyectada necesita peso** (sigue). Con la 450 en 2, la basal 0,7 normaliza a la tipo 1 (+0,06); con 0,8, −0,12 y con 0,6, +0,22. Consecuencia: el sano con basal 0,3 ya tiene una hipoglucemia (−0,16), que es lo que pasa. Coincide con G13 y G21a.

**~~F2. Sin C40, la tipo 1 tratada sale en cetosis.~~ Resuelto en la base** (499, G6 de la revisión): sin C40, las cetonas del caso 16 son +0,12 y la zona es «Hiperglucemia sin cetosis». C40 se queda por otra razón (ver «C40»).

**F3. Con J4 (todo encima), la tipo 1 tratada no se puede enseñar en «Horas»** (sigue, y más claro: la HbA1c sale +0,55 y el rescate del caso 22 sube 0,06 en vez de 0,23). Es el único cambio de motor.

**F4. El iSGLT2 no baja la glucosa solo por la vía física** (sigue, más suave): con la 435 en 0,3 la vía física lleva la tipo 2 de +0,35 a +0,30; hace falta la 458, que baja a 0,25 (P4).

**F5. El GLP-1 como `modula` de la 403 desestabiliza el lazo** (sigue, y es peor que en la v0.1): con 0,4 el sano no converge con amortiguación 0,15 ni 0,2 (la 429 en 0,71 subió la ganancia del lazo, C17); con **0,2** converge en toda la rueda. El efecto se recupera con la 461 (0,5).

**~~F6. Cualquier fármaco que baja la glucosa sin subir la insulina sube el glucagón y las cetonas.~~ Resuelto en la base** (499): el sano con metformina queda en cetonas +0,07 y con iSGLT2 en +0,11, los dos fuera de la franja. P11 y P12 se cierran.

**F7. El glucagón de rescate tiene techo, pero ya sirve.** La producción hepática solo pasa 0,3 de la glucogenólisis (G2 se mantiene), así que el rescate no puede subir la glucosa más de ~0,25; con la 466 en 8 sube 0,23 y **saca de la hipoglucemia grave** (la v0.1, con la 416 en 0,25 y la 466 en 4, subía 0,18 y no). P8 se contesta sin tocar los pesos del hígado.

**F8. La acidosis láctica de la metformina pide la 443 más fuerte** (sigue: P10). Lo otro que decía F8 (que había que separar el aviso del mapa) **lo resolvió la G3c** con `CETONAS_ACIDOSIS`: P9 se retira.

**~~F9. La enfermedad renal casi no cambia la insulina inyectada.~~ Resuelto en la base** (407 a 0,3, G11): el caso 43 cabe.

**F10. Las cetonas bajan a la vez que la glucosa** al tratar la cetoacidosis (sin inercia). Sigue siendo un límite; el caso 25 enseña la lección por la dosis.

**F11 (nuevo). La zona de hipoglucemia no siempre converge.** Esta fase es la primera que lleva el modelo por debajo de −0,15 de forma habitual, y ahí está el codo de la **414** (glucemia → adrenalina, umbral −0,15, intensidad 1): 17 de 1800 simulaciones al azar (600 combinaciones × amortiguación 0,1, 0,15 y 0,2) no convergen, todas con la glucemia entre −0,13 y −0,28; entre ellas, el sano con basal 0,3–0,4. Con la **414 en 0,6**, 0 de 1800, y la adrenalina del caso 19 sigue en «↑» (+0,20, frente a +0,14 con 0,4, que ya no se vería). Los casos 1–15 no la alcanzan (el más bajo es el ayuno, −0,02): diferencia 0. **P19.**

## Límites conocidos (previstos)

- **Una curva por insulina.** La rápida y la basal se diferencian por la escala; no hay pico, cola ni horario. El efecto del ejercicio sobre su absorción, de la G7.
- **Las cetonas no tienen inercia**: al tratar, bajan con la glucosa (F10). En la clínica tardan más y por eso se añade glucosa (28183452): el caso 25 lo enseña por la dosis.
- **El glucagón de rescate no saca de la hipoglucemia** (techo de la producción hepática, F7); sí del grado grave. La ficha dice «después, comer».
- **La hipoglucemia que no avisa** (fallo autonómico tras hipoglucemias repetidas, 23506375) no se modela: la adrenalina siempre responde. Va en el texto del aviso y en la ficha. Con la 414 en 0,6 (P19) responde algo menos, que es un paso en esa dirección, pero no es el fallo autonómico.
- **El agonista de GLP-1 no baja la resistencia ni el peso**: el modelo no deja que un tratamiento mueva una causa. Lo mismo la pioglitazona, que queda fuera.
- **Sin potasio corporal ni agua**: la cetoacidosis tratada baja el potasio de la sangre (445) pero no hay déficit que reponer, ni volumen ni deshidratación (la sed y la diuresis sí). La deshidratación es parte del mecanismo de la cetoacidosis euglucémica en las fuentes (26078479).
- **La cetoacidosis euglucémica de la tipo 1 no sale sola** (G21h): hay que bajar la dosis de insulina, que es lo que pasa en la clínica (caso 37). El iSGLT2 encima de una tipo 1 bien tratada baja la glucosa y no mueve las cetonas.
- **El sano con iSGLT2 y dos o tres días de ayuno hace cetonas altas** (+0,38, bicarbonato −0,08): el modelo no distingue «sin diabetes» de «con diabetes» para este riesgo. En las fuentes también ocurre en personas sin diabetes (42882058: «6/15 nondiabetic»), así que no es un error, pero el texto no debe presentarlo como lo habitual.
- **No hay paciente que tome la sulfonilurea y se salte una comida en «Horas»**: la partida ya es el ayuno de la noche; «saltarse la comida» es no girar la comida, y el ayuno de días va en la partida.

## Preguntas para Fable 5.2

Las que la revisión de la G3 ya contestó quedan marcadas; las abiertas son P1, P2, P3, P5, P6, P7, P8, P10, P14, P15, P16, P17, P18 y la nueva **P19**.

| # | Pregunta | Estado | Opción principal | Alternativa |
| --- | --- | --- | --- | --- |
| P1 | ¿Tratamientos de base en la partida de «Horas» (cambio de motor, opt-in del tema)? | Abierta | Sí: `encimaDeHoras` con solo los «solo en Horas», los desencadenantes y el ejercicio de «Horas» (F3) | J4 como la IC, y aceptar que la tipo 1 tratada no se enseña en «Horas» |
| P2 | ¿Partida por defecto? | Abierta | Crónica («su día a día»), como la natremia | Aguda, como la IC |
| P3 | C40: ¿entra como 452 y 453 con 20811038? | Abierta (**cambia el motivo**: G21c) | Sí, débil (0,3): ya no hace falta para las cetonas, pero deja la tipo 1 tratada en la glucosa normal y hace que caiga más que el sano (0,29 frente a 0,17) | No ponerla: todo se sigue enseñando, más flojo. (Desde el nodo «Insulina» sigue descartado: cambiaría los casos 1–15) |
| P4 | El iSGLT2 y la glucemia | **Contestada a medias** (G21f) | La 458 se queda, en 0,25: con la 435 en 0,3 la vía física lleva la tipo 2 solo a +0,30 | Subir la 457 (glucosuria del sano +0,54) o aceptar que el iSGLT2 baje poco la glucosa |
| P5 | ¿Modula nuevos (464, 467) o ampliar las listas de la 402 y la 419? | Abierta | Nuevos: no se toca ninguna relación de la biblioteca (la 464 con el mismo peso que la 402, ahora 1) | Ampliar las listas y dejar libres la 464 y la 467 |
| P6 | La comida de «Horas» (497, 498) en la reserva del modelo | Abierta (**la 499 ya no está libre**) | Sí: es la rueda «Comida» (C2); con la 499 gastada por la G3c, la reserva queda agotada | En 500–519 |
| P7 | ¿Nueve tratamientos, también la glucosa oral y la intravenosa? | Abierta | Sí (casos 21, 25 y 26) | Quitar la intravenosa (C44) |
| P8 | El techo del glucagón de rescate (F7) | **Contestada** (G2 + 416 en 0,8) | Aceptarlo con la 466 en 8: sube 0,23 y saca del grado grave, sin sacar de la hipoglucemia («después hay que comer»). No hace falta cambiar los pesos de la producción hepática | 0,4 · 0,6 en `phg` (la alternativa de G2), que obliga a recalibrar los casos 1–15 y a regenerar su instantánea |
| ~~P9~~ | ~~Aviso de cetoacidosis y mapa: ¿cetonas ≥ 0,5?~~ | **Retirada** (G24) | El mapa y el aviso usan `CETONAS_ACIDOSIS` = 0,35, el umbral de la 442, ya en la rama | — |
| P10 | La 443 de 1 a 2 en los `cambios` del tema | Abierta (**confirmada la falta**) | Sí: con 1, el bicarbonato del caso 28b queda en −0,12 y la lección no se ve. Casos 1–15 sin cambios | 1,5 (−0,18, margen 0,03). La 455 más fuerte no cabe: con 0,3 el riñón enfermo solo ya acidifica |
| ~~P11~~ | ~~La metformina y las cetonas del sano~~ | **Contestada** (G6) | La base lo resuelve (cetonas +0,07); la regla «< 0,15» queda como test | — |
| ~~P12~~ | ~~El sano con iSGLT2 sale en la zona de cetosis~~ | **Contestada** (G6) | La base lo resuelve (+0,11, fuera de la franja) | — |
| ~~P13~~ | ~~Caso 43 (insulina y riñón) y la inercia de las cetonas~~ | **Contestada a medias** (G11) | El caso 43 cabe con la 407 en 0,3. **La inercia de las cetonas sigue siendo un límite** (F10): hacerlas acumulador es un cambio de motor que tocaría «Días» de los casos 1–15 | Si alguna vez se quiere la inercia: nodo `cetonas` como acumulador, recalibrar «Días» y regenerar la instantánea |
| P14 | ¿Fuera la pioglitazona y los iDPP-4? | Abierta | Sí | — |
| P15 | ¿El estrés como desencadenante de «Horas»? | Abierta | No: se queda en la partida | Sí (la infección que empieza sobre la tipo 1 tratada) |
| P16 | Numeración de los casos | Abierta | 16–44, seguidos; la G7 desde el 45 | 20–39 como decía el plan, con huecos |
| P17 | ¿Un aviso de acidosis láctica con metformina? | Abierta | No: el caso 28 lo cuenta en «Qué mirar» (y el mapa ya no lo llama cetoacidosis) | Sí (lactato ≥ 0,4, bicarbonato ≤ −0,15 y metformina) |
| P18 | Umbrales de la hipoglucemia: −0,15 y −0,3 | Abierta (**confirmada** por G21b) | Sí, anclados en 8447379; en «Horas» el segundo grado se alcanza (casos 19, 23 y 25) | −0,15 y un segundo grado en la G8 |
| **P19** | **La 414 de 1 a 0,6 por la convergencia en la hipoglucemia (F11)** | **Nueva** | Sí, en la calibración del tema: 0 de 1800 simulaciones sin converger (con 1, 17), la adrenalina del caso 19 sigue en «↑» y los casos 1–15 no cambian (diferencia 0) | Dejar la 414 en 1 y aceptar que algunos estados de hipoglucemia no convergen con amortiguación 0,15 o 0,2 (el test de la banda tendría que excluirlos). O bajar la amortiguación del tema, que obliga a recalibrar «Días» (G5) |
| P20 | **Caso 44: ¿cómo se cuenta el bicarbonato «todavía normal»?** | Nueva | Declarar la celda **«= o ↓»** y contar que la acidosis empieza (cetonas +0,3508, justo en el umbral de la 442) | Calibrar para que las cetonas queden por debajo de 0,33, o montar el caso con basal 0,8 (rompe la pareja «frente a») |

## Plan de la G6

| Paso | Qué | Modelo y sesión |
| --- | --- | --- |
| G6a | Borrador (v0.1) | Opus 5.5 (hecho) |
| G6a' | **Esta v0.2**: prototipo repetido sobre la base de la G3c, respuestas de G21 y G22 incorporadas, pesos y flechas al día, cotejo (60 de 60) | Opus 5.5 (hecho) |
| G6a'' | Revisión fisiológica y de fuentes de la v0.2, y las decisiones de P1–P20 | **Fable 5.2, sesión aparte** |
| G6b | Cambio de motor (P1) con sus tests; `tratamientos-glucosa.ts`, nodos, importación del `isglt2`, `horizonteHoras`, desencadenantes, avisos, casos 16–44 como tests y calibración con su tabla (la 443, la 414 y los pesos nuevos); cotejo. Instantáneas de los cuatro temas sin regenerar | Opus 5.5 (calibración larga: sesión nueva) |
| G6b' | Revisión de la calibración | Fable 5.2, sesión aparte |
| G6c | Pestaña «Tratamientos», «Horas» con la partida, fichas de los 9 tratamientos con «En la consulta», «Qué mirar» de los casos, avisos, capturas | Opus 5.5; la vista nueva (la insulina inyectada en el dibujo) pide un encargo de diseño; los textos los revisa Fable 5.2 |
