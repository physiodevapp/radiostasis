# Insuficiencia cardíaca — Revisión de Fable 5.2 de la propuesta de la IC6 (tratamientos)

27 nov 2026 · revisión fisiológica, docente y de fuentes de `docs/insuficiencia-cardiaca/propuesta-ic6.md` (v0.1, borrador de Opus 5.5). No se ha tocado código, datos ni tests. **Lo marcado [MODELO] cambia contenido docente; lo marcado [MOTOR] pide un cambio pequeño de `src/motor/motor.ts`.** Edu pidió completar el tema siguiendo las recomendaciones: las opciones principales se aplican en la v0.2 de la propuesta.

## Resumen

- **El alcance es bueno y las siete lecciones son las correctas.** Los nueve tratamientos, «Horas» como descompensación aguda y el abandono como pareja de casos se aprueban. Las 50 frases del borrador están literalmente en PubMed (las he vuelto a cotejar: 50 de 50).
- **Siete cosas del borrador no son como están escritas** (comprobado con el motor):
  1. **F3 no es un problema de estructura.** El ARA-II y el ARNI no son más débiles que el IECA: con la misma fracción dan lo mismo (sano: sodio −0,20 y −0,19). Quedaron en 0,01 porque la búsqueda los apagó para salvar al sano con los cuatro pilares. Y el IECA solo, con el 0,35 de la hipertensión, **no** lleva al sano al tope bajo (sodio −0,14): lo que seca es la suma de los cuatro (J6).
  2. **`soloExceso` no sirve** como salida de la P9: deja al ARA-II y al ARNI sin efecto en el daño 0,6 (sodio 1,00 y 0,94), porque en este tema la angiotensina II de los casos casi equilibrados apenas pasa de 0 (J6).
  3. **La 359 como suma da la lección contraria** fuera de la FE reducida: sube la contractilidad del sano (+0,15) y la del ventrículo rígido (+0,17, «↑»). Como bloqueo de la 301 solo desde el estado estable, no (J9).
  4. **El caso 34 pasaba por un artefacto.** La frecuencia 0,41 del borrador sale de haber marcado la fibrilación como fármaco en el prototipo; con el nodo como causa, 0,56 («↑↑»). La 358 necesita un máximo más alto (J10).
  5. **El aviso de potasio pide una combinación que el modelo no ve.** El IECA no suma nada al potasio: cardiorrenal con antagonista 0,59, con antagonista e IECA 0,59 (J8).
  6. **Con el ARNI igualado al IECA, la 353 en 0,03 ya no enseña que el BNP sube** (0,25 frente a 0,25). Tiene que ser mayor, y eso es además el beneficio propio del ARNI (J7).
  7. **Los pilares bajan la natremia y el gasto** más de lo que deben (caso 18: natremia −0,69 frente a −0,21 sin tratar). En la clínica el IECA corrige la hiponatremia dilucional (J14).
- **Tres hallazgos del borrador se confirman tal cual:** F1 (desde el tope no se ve nada en «Horas»), F2 (hay que frenar la 302) y P12 (los bloqueos actúan sobre lo congelado).
- **Tres cambios pequeños de motor**, probados juntos: los 617 tests pasan, con las dos instantáneas (hipertensión y natremia) sin regenerar (J2, J3, J9).
- **Fuentes nuevas, cotejadas:** cuatro artículos, seis frases (apartado 6).
- **Propongo 24 decisiones** (J1–J24) y mi recomendación para P1–P12, al final.

## Cómo lo he comprobado

Prototipo desechable fuera del repositorio, con el motor real y el modelo calibrado de la IC3c: los 10 nodos y las relaciones 82–85, 87–89, 91, 248 y 350–369 como datos, con los pesos de partida del borrador. Reproduce sus números (caso 16: sodio 0,07, presión de llenado 0,27, NT-proBNP 0,38; caso 28: 0,23) y **los casos 1–15 dan exactamente lo mismo** (diferencia 0).

Para los cambios de motor, una copia de `src/` con `motor.ts` parcheado (J2, J3 y J9). Además puse ese `motor.ts` en el repositorio, pasé `npx vitest run` (**34 archivos, 617 tests, todos en verde**, con `tests/instantanea.test.ts` y `tests/instantanea-natremia.test.ts`) y lo devolví a su estado: el árbol quedó limpio.

Los números entre paréntesis son valores del modelo (−1 a +1). **No son una calibración**: dicen qué sale solo y qué no. Cuando pongo «configuración de prueba» es: una sola fracción de 0,2 para el eje renina-angiotensina (87, 88, 350 y 352), antagonista 0,25, bloqueos de la 302 que suman 0,6, 353 en 0,15, 358 en 0,6 y la 359 como bloqueo de la 301 (0,3).

## 1. La escala «Horas»

### 1.1 F1: desde el tope no se ve nada. Confirmado, y es más serio de lo que parece [MODELO]

Partida crónica del caso 3 (daño 1, estado estable):

| Encima | Sodio | Volumen extracelular | Presión de llenado |
| --- | --- | --- | --- |
| Nada | 1,00 | 0,94 | 0,90 |
| Asa intravenosa | 0,91 | 0,92 | 0,90 |
| Nitroglicerina | 1,00 | 0,94 | 0,89 |
| Las dos | 0,91 | 0,92 | 0,88 |
| Asa intravenosa, con el horizonte doble y la 365 en 4 | 0,75 | 0,86 | 0,90 |

No es cuestión de pesos. En este tema, «descompensado» quiere decir «no equilibra», y lo que no equilibra acaba en el tope del acumulador. La partida crónica de un caso descompensado es siempre el tope, y ahí los nodos están en la parte plana de la curva. Tampoco la nitroglicerina se ve: la precarga está igual de saturada (0,94).

Lo que eso significa para quien lo usa: daño a tope, «Horas» (partida crónica, la que sale por defecto), gira el asa intravenosa y **la presión de llenado no se mueve**. Parece roto.

Desde la partida aguda (el caso 2, «Días») sí se ve, como dice el borrador: 0,68 sin tratar → 0,57 con el asa → 0,47 con la nitroglicerina → 0,23 con las dos. Y desde una crónica que equilibra, también (daño 0,4: 0,47 → 0,29 con el asa, 0,13 con la nitroglicerina).

Probé una tercera partida, «crónica reagudizada» (las relaciones de estado estable activas y los acumuladores integrados solo el horizonte de «Días»: remodelado hecho y retención de unos días). Con el daño a tope mejora poco: asa intravenosa 0,87 → 0,83; con la nitroglicerina, 0,73. La precarga sigue saturada por el remodelado. No compensa un tercer tipo de partida.

- **Principal:**
  1. Los casos del asa intravenosa y de la nitroglicerina (27 y 28), con la **partida aguda**, como en el borrador.
  2. En este tema, **la partida por defecto de «Horas» es la aguda** (en la natremia sigue siendo la crónica). Es un dato del tema (`vista.textos.horas`), no del motor. Nombres propios del tema para el interruptor: «Descompensación reciente (días)» y «Estado estable».
  3. **Nota de tope en «Horas»**: si la partida tiene el sodio o el volumen extracelular en el tope y hay un tratamiento intravenoso girado, una nota: «La partida está en el tope de la escala: el simulador no distingue cuánto líquido sobra y aquí el diurético no se ve. Prueba con la descompensación reciente.» Es de interfaz (IC6c).
  4. Un test que lo deje escrito: desde la crónica del caso 3, el asa intravenosa no cambia la presión de llenado en más de 0,05 (es el límite, no un fallo).
- **Alternativa:** la partida «reagudizada» [MOTOR]. Más fiel al paciente real (crónico que se descompensa en días), pero con el daño a tope casi no mejora lo que se ve.

### 1.2 P12: los bloqueos sobre lo congelado. Confirmado; arreglo de dos líneas [MOTOR]

Caso 26 (daño 1, pilares, «Horas», partida crónica): el remodelado pasa de 0,78 a 0,27 en horas. El motivo está en `sumaEntradas`: una relación congelada toma el **origen** de la partida, pero el **bloqueo** con las dosis de hoy.

Arreglo: en «Horas», una relación congelada ve su origen con las dosis de la partida (`base`), no con las de hoy. En la copia del motor:

```ts
const dosis = modo === 'congelada' && c.dosisDePartida ? base! : x;   // dosisDePartida: escala === 'horas'
let e = entradaEfectiva(r, origenVisto(lista, origen, dosis, basal));
```

Resultado: remodelado 0,78 → **0,78**; contractilidad −0,82 (partida −0,78: la 52 bloqueada); gasto −0,72 frente a −0,61. Es lo que el caso 26 quiere enseñar.

**No cambia la hipertensión ni la natremia**, por dos motivos que he comprobado por separado:

- La hipertensión no tiene «Horas», y el arreglo solo actúa con `escala === 'horas'`. (No lo extiendo a la sesión de ejercicio: allí la hipertensión sí tiene bloqueos sobre relaciones lentas, 110, 111, 113 y 115, y no hay que tocarlos.)
- La natremia tiene «Horas», pero ningún bloqueo suyo apunta a una relación de estado estable (66, 75, 228, 229): lo he listado con un script.
- Los 617 tests pasan con el arreglo, con las dos instantáneas a 1e-12.

`bloqueosActivos` y `aporteRelacion` (la ficha) tienen que seguir la misma regla en «Horas», o la ficha dirá que la 302 está bloqueada cuando el motor no la bloquea.

- **Principal:** hacer el arreglo en la IC6b, con un test propio (caso 26) y la frase «en "Horas", lo que es de estado estable usa las dosis de la partida» en `motor.ts`.
- **Alternativa:** dejarlo. No lo recomiendo: no es «poco visible», el remodelado baja 0,5 en horas.

### 1.3 Desencadenantes (C44, P2): opción A, con el nodo como causa [MOTOR]

Probado con una lista del tema que `encimaDeHoras` añade, sin cambiar el tipo del nodo. Ventrículo rígido del caso 6 con la fibrilación encima: presión de llenado 0,54 → **0,74**, gasto −0,19 → −0,30, frecuencia 0,81. Coincide con el borrador. La 310 (taquimiocardiopatía, de estado estable) se queda congelada en 0, como debe: una fibrilación de horas no ha debilitado el ventrículo.

Tres precisiones:

- **En «Horas», la fibrilación es siempre «la que empieza».** Con la lista, la rueda nunca va en la partida de «Horas»: no se puede poner en esa escala un paciente con la fibrilación de siempre (casos 9 y 10). Es aceptable, pero la nota de «Horas» tiene que decirlo.
- **La sal, fuera de la lista**, de acuerdo: en horas no mueve el sodio.
- **Los números del borrador con la fibrilación y el betabloqueante no valen** (caso 34): salen de la emulación con el nodo como fármaco (J10).

Ninguna otra rueda de causa sirve de desencadenante. La crisis hipertensiva sobre un ventrículo rígido sería buena lección para la nitroglicerina, pero la rueda de la hipertensión es la causa crónica de los casos 5 y 6 y no puede ser las dos cosas.

- **Principal:** opción A.
- **Alternativa:** B (mando propio), si Edu quiere poder tener a la vez la fibrilación de siempre y la que empieza.

### 1.4 Tratamiento de base (P6): opción A

De acuerdo. Con el arreglo de la P12 la opción A queda coherente: lo que se gira en «Horas» es lo que se pone hoy, y de lo que es lento no cambia nada. La opción B perdería los casos 25 y 26, que son dos de las mejores lecciones.

### 1.5 El paso (G3)

«Horas» converge con la amortiguación 0,15 y el paso 0,005. Pero, como «Días», **depende algo de los dos**. Caso 28, presión de llenado: 0,226 (paso 0,005, amortiguación 0,15) · 0,253 (0,0025) · 0,266 (0,001) · 0,250 (0,005 con 0,3). La flecha no cambia.

- **Principal:** el paso se queda en 0,005. Test de banda también en «Horas» (amortiguación 0,1 y 0,2), y ningún umbral de los casos de «Horas» con menos de 0,05 de margen.
- **Alternativa:** paso 0,0025 solo en «Horas». No hace falta.

## 2. Estructura de los tratamientos

### 2.1 F3 y P9: un eje, una fracción [MODELO]

El borrador dice que lo que corta el tono de la retención vacía al sano y que la búsqueda dejó el ARA-II y el ARNI en 0,01. He separado las dos cosas.

**Cada fármaco por separado no vacía al sano.** Con los máximos de la hipertensión:

| Sano con… | Sodio | Volumen extracelular | Gasto |
| --- | --- | --- | --- |
| IECA (0,35) | −0,14 | −0,20 | −0,13 |
| ARA-II (0,35) | −0,14 | −0,21 | −0,13 |
| Betabloqueante (0,4) | −0,09 | −0,13 | −0,13 |
| Antagonista (0,6) | −0,17 | −0,24 | −0,17 |
| Los cuatro pilares | **−0,79** | **−0,55** | **−0,48** |

El IECA solo necesita un máximo de 0,9 para llegar al tope bajo. La frase del borrador («con el 0,35 de la hipertensión el IECA solo lleva el sodio al tope bajo») no se reproduce. **Lo que seca es la suma.**

**El ARA-II y el IECA son iguales en el modelo** cuando tienen la misma fracción: daño 0,6, sodio 0,31 y 0,31 (con 0,2); −0,01 y 0,01 (con 0,44). Lo único que cambia es lo que se ve en la angiotensina II (baja con el IECA, sube con el ARA-II), y eso es correcto y enseña. La búsqueda apagó el ARNI porque va en «los pilares» y el IECA no: es un efecto de la función objetivo.

**`soloExceso` no sirve.** Con el receptor AT1 bloqueado solo en el exceso (0,6): daño 0,6 con ARA-II, sodio 1,00; con ARNI, 0,94. La angiotensina II vale 0,06: no hay exceso que cortar. En este tema la acción natriurética de estos fármacos **es** el corte del tono, y está bien que lo sea: desplazan el equilibrio del riñón hacia menos volumen.

**Y el corte no puede ser grande.** El captopril solo no da natriuresis en la insuficiencia grave; con la furosemida, sí (PMID 6372563, frase en el apartado 6). Eso apoya una fracción baja: lo que saca del tope al daño grave es el diurético, no el IECA (casos 18 y 19).

- **Principal:**
  1. **Una sola fracción para el eje**: máximo de la 87 = máximo de la 88 = máximo de la 350 = parte AT1 de la 352, con un test que las ate (como la 250 y la 242 de la natremia). Es un parámetro, no cuatro.
  2. La calibración la fija con estas restricciones: sano con cada pilar, volumen «=» (≥ −0,15); sano con los cuatro, volumen y gasto «= o ↓»; daño 0,6 con el IECA, el ARA-II o el ARNI solos, fuera del tope; daño 1 con los cuatro, congestionado (J20, caso 18). En la configuración de prueba (0,2) las cuatro se cumplen.
  3. Fuera `soloExceso` y fuera «una relación propia del tema en vez de la 88».
- **Alternativa:** dejar el 0,01 y marcar pendientes las celdas de los casos 21 y 22. No: el fallo es de la búsqueda.

### 2.2 El ARNI hace al menos lo que el IECA, y la 353 [MODELO]

Con la fracción atada, el ARNI es por construcción un ARA-II con algo más: la 353 (péptidos) y un bloqueo de la 302 algo mayor (362 ≥ 360).

Pero con la 353 en 0,03 el «algo más» no se ve: caso 16 frente al 16 con IECA, péptidos 0,25 y 0,25. En el borrador salía 0,28 frente a 0,00 solo porque el ARNI no secaba y el IECA sí. Con la 353 en 0,15–0,2:

| | Péptidos | NT-proBNP | Presión de llenado |
| --- | --- | --- | --- |
| Caso 16 (ARNI) | 0,34 | 0,31 | 0,17 |
| El 16 con IECA | 0,25 | 0,40 | 0,27 |

Eso es PARADIGM-HF: BNP más alto y NT-proBNP más bajo. Y es fisiología: los péptidos que el ARNI protege dan natriuresis (333), frenan la renina (334) y dilatan (335). Ese es su beneficio sobre el IECA, y en el modelo sale de las relaciones que ya hay.

**La 354 no es aritmética exacta.** Los péptidos son un nodo con tanh: lo que la 353 les sube depende de dónde estén. En el sano la 354 compensa bien (NT-proBNP 0,00–0,07); cerca de la saturación compensa de más. Daño 1 en el tope, con la misma presión de llenado (0,88): NT-proBNP 0,68 con el ARNI y 0,74 con el ARA-II. Son 0,06 de bajada que no vienen de la congestión.

- **Principal:** 353 de partida 0,15 (la calibración la fija con el caso 22: péptidos al menos 0,08 más altos con el ARNI). 354 = 353 × 336, atadas con un test. Otro test acota el error: con la presión de llenado igual (±0,02), el NT-proBNP con el ARNI no difiere en más de 0,08 del que da el ARA-II. La ficha no dice «aritmética»: dice «el modelo descuenta del NT-proBNP lo que el fármaco sube del BNP».
- **Alternativa:** sin la 354 y con el NT-proBNP algo alto con el ARNI. No: es justo la trampa que se quiere enseñar.

### 2.3 F2 y P8: los bloqueos de la 302 [MODELO]

De acuerdo con la estructura. En los casos que equilibran las neurohormonas están por debajo del umbral 0,25 y todo el remodelado sale de la 302: sin frenarla, ningún pilar haría nada en el caso compensado. Que cada pilar bloquee la 302 es decir lo que se ve (remodelado inverso con cada uno; las seis frases lo respaldan), no por qué. Las fichas tienen que decirlo así: «frena el remodelado que sigue al daño», no «bloquea el daño».

Con la suma en 0,6 (betabloqueante 0,2; ARNI 0,2; IECA y ARA-II 0,15; antagonista 0,1; iSGLT2 0,1): caso 16, remodelado 0,35 → **0,14**; caso 18, 0,78 → **0,24** («↑»). Con 0,8: 0,07 y 0,12.

Precisiones:

- El tope es para **los que van juntos**: el mayor de (IECA, ARA-II, ARNI) más betabloqueante, antagonista e iSGLT2. El motor suma y corta en 1: si alguien gira además el IECA y el ARA-II, pasa de 0,6; no importa (es la combinación que el aviso desaconseja).
- **Orden entre ellos:** 362 (ARNI) ≥ 360 = 361 (IECA y ARA-II); 364 (betabloqueante) el mayor o igual al del ARNI; 363 y 357, los menores. Es el orden de lo que mejora la FE en los ensayos.
- **El 0,9 de la 364 del borrador** era la búsqueda compensando que la 359 fuese una suma. Con la 359 como bloqueo (J9) no hace falta.
- **Cada uno solo se ve poco:** con 0,1, el iSGLT2 baja el remodelado del daño 0,6 de 0,35 a 0,31. La condición del caso 21 («0,05 menos») no cabe para el antagonista ni para el iSGLT2 con este tope. Se baja a 0,03 (J20).
- El caso 16 espera el remodelado «= o ↑», no «=»: los pilares revierten en parte.

- **Principal:** suma de los que van juntos ≤ 0,6, con el orden de arriba y un test.
- **Alternativa:** ≤ 0,8 si la calibración necesita que el caso 16 quede en «=» con margen.

### 2.4 F5 y P10: la 359 como bloqueo de la 301, solo desde el estado estable [MODELO] [MOTOR]

La 359 hace falta: sin ella el betabloqueante en estado estable empeora el gasto (−0,16 → −0,23) y no saca del tope, y en la clínica es el fármaco que más sube la FE. Pero como suma actúa haya daño o no:

| | Suma (0,2) | Bloqueo de la 301 (0,3), desde estado estable |
| --- | --- | --- |
| Sano con betabloqueante, contractilidad | **+0,15** | −0,05 |
| Caso 6 (FE conservada) con betabloqueante, contractilidad | **+0,17 («↑»)** | −0,03 |
| Daño 0,6 con betabloqueante, contractilidad | −0,41 (sin: −0,56) | −0,43 |
| … sodio y gasto | 0,17 y −0,16 | 0,19 y −0,17 |
| Daño 1, «Minutos», gasto | −0,64 (sin: −0,53) | −0,64 |
| Daño 1, «Horas» aguda, gasto | −0,62 (sin: −0,49) | −0,62 |

Como suma, el betabloqueante mejora la contractilidad de un corazón sano y la de un ventrículo rígido: es falso y es justo lo contrario de la lección 4. Como bloqueo de la 301 solo actúa donde hay daño, en la misma medida que el daño, y no toca «Minutos» ni «Horas».

Hace falta que un bloqueo pueda llevar **escala mínima** (`desde: 'estable'`): hoy los bloqueos actúan en todas las escalas. En `compilar`, tres líneas:

```ts
if (r.tipo === 'bloquea') {
  if (r.desde && !sesion && ORDEN_ESCALA[r.desde] > ORDEN_ESCALA[escala === 'horas' ? 'dias' : escala]) continue;
```

Ningún bloqueo de los otros temas lleva `desde`: no cambian (617 tests). En «Horas» un bloqueo `desde: 'estable'` no actúa, que es la misma regla de J2. En la sesión de ejercicio (IC7) sí: el paciente lleva meses con él.

El texto no dice «bloquea el daño». Dice: «Mantenido durante meses, devuelve parte de la contractilidad que el corazón dañado había perdido». La frase de 7897129 lo respalda.

- **Principal:** 359 = «betabloqueante ⊘ 301», `desde: 'estable'`, máximo de partida 0,3.
- **Alternativa:** la suma del borrador con un test (sano ≤ 0,15). Deja el caso 30 con la FEVI a 0,01 del umbral y el caso 36 en ✗.

### 2.5 F4: el potasio (356) y lo que el aviso puede pedir [MODELO]

Confirmado: la actividad mineralocorticoide con el antagonista queda entre −0,10 y −0,17, dentro de la banda en que ni la 37 (umbral +0,2 en el tema) ni la 81 (umbral −0,3) actúan. La 356 directa es la salida más limpia; bajar el umbral de la 81 cambiaría el potasio de la sal alta, donde no sube (llega mucho sodio al colector).

Lo que no dice el borrador: **el IECA no suma nada al potasio en el modelo.**

| | Potasio |
| --- | --- |
| Cardiorrenal (daño 0,4, enfermedad renal 1) | 0,40 |
| … con IECA | 0,40 |
| … con antagonista | 0,59 |
| … con IECA y antagonista | 0,59 |

El «↑↑» del caso 33 sale del riñón (66) y de la 356. Si el aviso exige «antagonista **y** IECA, ARA-II o ARNI», quien quite el IECA verá desaparecer el aviso con el potasio igual de alto.

- **Principal:**
  1. La 356 como en el borrador (antagonista → potasio, +, días).
  2. **El aviso mira el potasio «↑↑» y el antagonista** (≥ 0,15), no la combinación. El texto cuenta la combinación como hecho clínico, con su frase (15295047).
  3. El caso 33 se queda con el IECA (es el paciente real), y su «Qué mirar» dice el límite: «en el simulador, lo que sube el potasio es el antagonista y el riñón; en la clínica el IECA suma».
- **Alternativa:** tres relaciones débiles en la reserva (390–392: IECA, ARA-II y ARNI → potasio, +, días), con 3037893 («Diuretic-induced hypokalemia can also be corrected by angiotensin-converting enzyme (ACE) inhibitors due to blockade of aldosterone production.», cotejada). Es más fiel; cuesta tres relaciones y la hipertensión, que tiene el mismo IECA, no las tendría.

### 2.6 La 358 y el caso 34 [MODELO]

Con la fibrilación como causa (lo correcto), el bloqueo actúa sobre la desviación, x (1 − b). Con el máximo 0,31 del borrador: frecuencia 0,78 → 0,56 («↑↑», no «↑»). Con 0,6: 0,33, y la presión de llenado 0,31 → 0,23.

Dos cosas más del caso 34:

- Con la 359 como bloqueo, la contractilidad queda en −0,15 con la 358 en 0,6 (sin betabloqueante, −0,26). Para «=» con margen la 358 tiene que acercarse a 0,8.
- **El gasto baja** con el betabloqueante (−0,09 → −0,17), aunque la contractilidad se recupere: pesa la frecuencia (54) y la 51 bloqueada. En la clínica controlar la frecuencia no resta gasto.

Fuente: la frase de 41282304 para la 358 habla de añadir betabloqueantes cuando falla el cedilánido; es débil. Propongo 11975840 (apartado 6) y dejar 41282304 para los casos 25 y 35.

- **Principal:** 358 de partida 0,6 (la calibración, entre 0,6 y 0,8). Caso 34: frecuencia «↑» (de «↑↑»); contractilidad mejor que sin él (0,1); FEVI «= o ↓»; **gasto no más bajo que sin él en más de 0,1**.
- **Alternativa:** dos máximos distintos para la 308 y la 310 (dos relaciones). Solo si no cabe con uno.

### 2.7 El asa, la tiazida y el iSGLT2

- **84 por debajo de 0,8** y **248**: de acuerdo. La 248 es la de la natremia, sin cambios.
- **F6 (el asa seca de más):** confirmado, y con el eje bien calibrado más todavía. Con los pilares, el riñón ya no retiene para compensar: daño 1 con pilares y asa a dosis plena, volumen −0,77 y gasto −0,66; con media dosis, presión de llenado 0,34 y gasto −0,52. **Es una lección, no un defecto:** cuando entran los pilares, el diurético se baja. Los casos 17 y 19 la usan (J20).
- **F7 (bloqueo secuencial) y P4 (tiazida sin la 246):** de acuerdo. La hiponatremia y la hipopotasemia del caso 20 salen solas.
- **iSGLT2 (F8):** con la 355 en 0,005 no hace nada, ni en el caso 32 ni en el 21. Con el eje en 0,2 hay sitio para una 355 mayor, pero hace falta mucha (el asa a media dosis, que es 0,35 sobre la reabsorción, baja la presión de llenado del caso 6 en 0,06). Es el fármaco que el modelo peor representa, y el único con beneficio probado en la FE conservada.
  - **Principal:** objetivo de la calibración: caso 32, presión de llenado 0,03 más baja que el caso 6, con el sano en «=». Si no cabe, celda **pendiente con su motivo**, y la ficha lo dice: «su beneficio está probado y su mecanismo no está claro: el simulador solo tiene una natriuresis pequeña y el freno del remodelado».
  - **Alternativa:** quitar el caso 32 y dejar el iSGLT2 solo en la FE reducida.

### 2.8 Los pilares, la natremia y el gasto [MODELO]

En la configuración de prueba:

| | Natremia | Gasto | Presión arterial media |
| --- | --- | --- | --- |
| Caso 38 (daño 0,6) | −0,06 | −0,16 | −0,03 |
| Caso 16 (con pilares) | −0,19 | −0,31 | −0,02 |
| Caso 3 (daño 1) | −0,21 | −0,61 | 0,10 |
| Caso 18 (con pilares) | **−0,69** | −0,41 | −0,01 |
| Caso 6 (FE conservada) | −0,03 | −0,19 | 0,42 |
| Caso 30 (con pilares) | **−0,32** | **−0,43** | 0,37 |

Dos problemas:

- **La natremia baja con los pilares.** Sale sodio, el gasto cae, el volumen circulante efectivo cae y la ADH no osmótica retiene agua. En la clínica es al revés: el IECA corrige la hiponatremia dilucional de la insuficiencia grave (PMID 6326629), porque la angiotensina II es parte de su causa (sed y ADH). En el modelo la 30 y la 31 pesan 0,08 y 0,07, y bloquearlas no se nota.
- **El gasto baja con los pilares** porque se pierde la precarga que lo sostenía y la descarga de la poscarga no lo compensa: la PAM casi no baja (la 27 quedó en 0,25, G8). La 343 (desajuste de poscarga) está ahí para esto y no tiene con qué actuar.

Es el encargo de la G8: al calibrar el IECA y el ARNI, repartir de nuevo la 27 y la 53. Con más peso en la 27, el IECA, el ARA-II y el ARNI bajan la resistencia, la 343 devuelve gasto y la ADH se frena.

- **Principal:** restricciones nuevas de la calibración, con los casos 1–15 sin cambio de flecha:
  1. Natremia con los pilares no más baja que el mismo caso sin tratar en más de 0,1 (casos 16, 18 y 30).
  2. Gasto del caso 16 no más bajo que el del 38 en más de 0,1.
  3. Caso 16: PAM «= o ↓».
  Lo que no quepa, **pendiente con su motivo**, como en la natremia; no se fuerza.
- **Alternativa:** aceptarlo y contarlo como límite. No lo recomiendo para la natremia: −0,69 es «↓↓» donde la clínica mejora.

### 2.9 La nitroglicerina (368 y 369)

De acuerdo con las dos y con sus fuentes (Mason 1978). Desde la partida aguda la 368 es lo que más baja la presión de llenado (0,68 → 0,47) y la PAM se sostiene (0,11 → 0,00). En el sano, precarga −0,23 y gasto −0,22: correcto (un venodilatador en quien no tiene congestión quita llenado). Sirve de caso de control (J20).

## 3. Nodos, lo que queda fuera y avisos

- **P1 (los nueve tratamientos):** aprobar. El ARNI y el iSGLT2 como nodos nuevos; los dos intravenosos, solo en «Horas». Prefiero la nitroglicerina dentro: es lo único que enseña la precarga sin tocar el volumen.
- **P3 (lo que queda fuera):** aprobar. Sin dobutamina: un inotrópico pide su propia lección (sube el gasto y empeora el pronóstico) y la 343 se anularía con la contractilidad alta (G7).
- **P5 (sin aviso de hipotensión):** aprobar, con el límite escrito en las fichas del IECA, el ARNI y la nitroglicerina: «en la clínica la presión baja limita la dosis; en el simulador la presión se sostiene».
- **P7 (el abandono):** aprobar. Pareja 16 y 38 y reto en la IC8.
- **Aviso de combinación:** falta una pareja. El ARNI **ya lleva un ARA-II**: ARNI con ARA-II es doblar el bloqueo. El aviso sale con IECA y ARNI (angioedema) y con ARA-II y ARNI («el ARNI ya lleva un ARA-II»). IECA con ARA-II no lleva aviso propio: CHARM-Added lo estudió y su precio es el potasio, que tiene el suyo.
- **Aviso de potasio:** J8.

## 4. Los casos 16–38

Flechas con los umbrales de siempre. Cambios respecto al borrador, en negrita.

| N.º | Qué cambia | Por qué |
| --- | --- | --- |
| 16 | Remodelado **«= o ↑», y al menos 0,15 menor que en el 38**. Añadir: **natremia no más baja que la del 38 en más de 0,1; gasto no más bajo que el del 38 en más de 0,1; PAM «= o ↓»**. El perfil, **«húmedo o seco»** (lo que dé la calibración): lo que se exige es presión de llenado «= o ↑», de «↑↑» | J5, J14. Con los pilares bien calibrados el caso queda cerca del umbral 0,15 de la presión de llenado |
| 17 | **«Pilares y asa de más»**: presión de llenado más baja que en el 16 (0,1) y «=»; gasto más bajo que en el 16 (0,05). Nota: al entrar los pilares, el diurético se baja | F6: es la lección, no «pilares y asa» como combinación buena |
| 18 | **Sigue congestionado**: presión de llenado «↑↑» y NT-proBNP «↑↑». **El tope del sodio, si lo hay, declarado; no se exige.** Remodelado «↑» (de «↑↑»). Natremia no más baja que la del 3 en más de 0,1 | El tope depende de la fracción del eje; lo que enseña es que no basta |
| 19 | **Asa a la dosis que fije la calibración (0,5 de partida)**: presión de llenado «↑» (de «↑↑») y al menos 0,15 más baja que en el 18; sin tope; gasto no más bajo que en el 18 en más de 0,15. La natremia, **«= o ↓»** | A dosis plena seca de más (volumen −0,77). Fuente nueva: 6372563 |
| 20 | Natremia **«↓ o ↓↓»** (no solo «↓↓») y potasio «↓» con la tiazida. Lo demás, igual | Con los pesos de la tiazida de la biblioteca sale −0,23; el «↓↓» del borrador dependía de los suyos |
| 21 | Remodelado menor que sin tratamiento: **0,03** (no 0,05). **El IECA y el ARA-II dan lo mismo (±0,03 en sodio, presión de llenado y gasto)**. El ARNI, presión de llenado y NT-proBNP no más altos que con el IECA. **Fuera «salen del tope» para el antagonista y el iSGLT2**; sí para el IECA, el ARA-II, el ARNI y el betabloqueante | J5, J6 |
| 22 | Péptidos más altos con el ARNI: **0,08**. NT-proBNP igual o más bajo. Añadir el control: **sano con ARNI, NT-proBNP «=»** | J7 |
| 23 | Igual. El margen del gasto (0,01) es corto: que la calibración lo deje en 0,03 | — |
| 24 | Contractilidad mejor que sin él (0,1); **remodelado menor que sin él (0,05)**, no «=»; sin tope; gasto no peor (**0,05**) | J5 y J9: con el tope de la 302 el betabloqueante solo ya no deja el remodelado en 0 (0,35 → 0,28) |
| 25 | Igual | — |
| 26 | Igual; pasa con el arreglo de la P12 (remodelado 0,78 = partida) | J2 |
| 27 | Igual. **Añadir: natremia no más baja que sin tratar en más de 0,1** (la 367) | — |
| 28 | Igual | — |
| 29 | Igual. Margen corto (presión de llenado 0,14): la dosis del caso la fija la calibración | — |
| 30 | **Contractilidad «=» y FEVI «=»** (con la 359 como bloqueo, sin margen que cuidar). **Gasto no más bajo que en el 6 en más de 0,15; natremia no más baja en más de 0,1.** Fuente añadida para el ARNI: 31475794 | J9, J14. En la prueba el gasto cae a −0,43: demasiado |
| 31 | Igual | — |
| 32 | Presión de llenado **0,03** más baja que en el 6, o pendiente con su motivo | J13 |
| 33 | Potasio «↑↑» (de «↑»); creatinina «↑↑»; aviso. **Añadir: sin el antagonista, potasio «↑» (no «↑↑»)** | J8: que se vea de dónde sale |
| 34 | Frecuencia «↑» (de «↑↑»); **contractilidad mejor que sin él (0,1)**; FEVI «= o ↓»; **gasto no más bajo que sin él en más de 0,1** | J10 |
| 35 | Igual. **Añadir: remodelado y contractilidad como la partida (±0,05)** (la 310, congelada) | J3 |
| 36 | **Contractilidad «=» o «↓»** (con el bloqueo ya no sube). Lo demás, igual | J9 |
| 37 | Igual | — |
| 38 | Igual | — |
| **39** | **Nuevo, control: sano con nitroglicerina · «Horas».** Precarga «↓», gasto «↓», presión de llenado «=», PAM «= o ↓» | Un venodilatador sin congestión quita llenado y gasto: por qué no se da si no hay congestión |
| **40** | **Nuevo: asa intravenosa desde el tope · «Horas», partida crónica, daño 1.** Presión de llenado como la partida (±0,05); sodio urinario «↑↑»; tope declarado | F1 escrito como caso: el límite se enseña, no se esconde |

Con estos cambios, **P11: aprobar** los casos 16–40 como batería. Lo que la IC6b no consiga va como `pendientes` con su motivo, no forzado.

## 5. Lo que la IC6b tiene que hacer distinto del borrador

1. **Motor** (tres cambios, juntos y con sus tests): dosis de la partida para lo congelado en «Horas» (J2); lista de desencadenantes del tema en `encimaDeHoras` (J3); `desde` en los bloqueos (J9). Las dos instantáneas, sin regenerar.
2. **Parámetros atados** con test: 87 = 88 = 350 = AT1 de la 352; 354 = 353 × 336; suma de los bloqueos de la 302 que van juntos ≤ 0,6.
3. **La búsqueda no puede apagar un fármaco**: máximos y pesos con suelo (ningún pilar por debajo de 0,1 en su acción principal), y el sano con cada pilar y con los cuatro en la función objetivo desde el principio.
4. **G8**: la 27 y la 53 entran en la búsqueda, con los casos 1–15 como límite.
5. **El prototipo, con los nodos del tipo que tendrán** (la fibrilación, causa).
6. **Sesión nueva de Opus 5.5** para la IC6b (calibración larga), y la revisión de su tabla conmigo en sesión aparte (IC6b'), como en la natremia.

## 6. Fuentes

### 6.1 Las del borrador

Las 50 frases están literalmente en el resumen de PubMed de su artículo (cotejo propio con `scripts/cotejo.ts` y E-utilities, 27 nov 2026: **50 de 50**, 34 artículos). Tres observaciones:

- **41282304** (revisión narrativa de 2025) sirve para los casos 25 y 35. Para la 358 su frase es floja; se cambia por 11975840.
- **13678869** (CHARM-Added) respalda la 350 con el ARA-II **añadido a un IECA**. Vale para el remodelado; no es un respaldo de dar los dos juntos, y la ficha no debe leerlo así.
- **22336795** (Cochrane): bien usada, con su matiz («remain unclear»).

### 6.2 Fuentes nuevas (cotejadas el 27 nov 2026: 6 de 6)

| PMID | Frase literal | Para |
| --- | --- | --- |
| 11975840 | «Intravenous beta-blockers, verapamil, or diltiazem may be used to immediately slow a fast ventricular rate associated with atrial fibrillation.» | 358 |
| 11975840 | «A fast ventricular rate associated with atrial fibrillation may cause tachycardia-related cardiomyopathy.» | 358; caso 34 |
| 31475794 | «Sacubitril-valsartan did not result in a significantly lower rate of total hospitalizations for heart failure and death from cardiovascular causes among patients with heart failure and an ejection fraction of 45% or higher.» | Caso 30 |
| 6326629 | «These findings support experimental evidence that the renin-angiotensin system is important in the pathogenesis of hyponatremia in patients with severe heart failure treated with diuretics.» | Casos 16, 18 y 19 (natremia con los pilares); J14 |
| 6372563 | «Treatment with furosemide is necessary to promote natriuresis and correction of hyponatremia in patients with severe heart failure treated with captopril; the renal vascular action of captopril enhances the effectiveness of furosemide.» | Casos 18 y 19; J6 |
| 3037893 | «Diuretic-induced hypokalemia can also be corrected by angiotensin-converting enzyme (ACE) inhibitors due to blockade of aldosterone production.» | Solo si se elige la alternativa de J8 |

11975840: Aronow, *Heart Dis* 2002. 31475794: Solomon et al., PARAGON-HF, *N Engl J Med* 2019. 6326629: Packer et al., *Ann Intern Med* 1984. 6372563: Dzau y Hollenberg, *Ann Intern Med* 1984. 3037893: Dzau, *Am J Kidney Dis* 1987. Entran en la bibliografía común cuando una relación o un caso las use (C40); 3037893, solo con la alternativa.

Ninguna relación queda sin frase. La 354 y la igualdad de las fracciones del eje son reglas del modelo (como la 237 de la natremia), no hechos con cita.

## 7. Decisiones para Edu

| # | Decisión | Principal | Alternativa |
| --- | --- | --- | --- |
| J1 | **F1** [MODELO]: «Horas» desde el tope | Casos 27 y 28 en la partida aguda; en este tema la partida por defecto es la aguda, con nombres propios; nota de tope en «Horas»; caso 40 | Partida «reagudizada» [MOTOR] |
| J2 | **P12** [MOTOR]: bloqueos sobre lo congelado | En «Horas», lo congelado usa las dosis de la partida. Probado: 617 tests, instantáneas iguales | Dejarlo |
| J3 | **C44, P2** [MOTOR]: desencadenantes | Opción A: lista del tema con la fibrilación; el nodo sigue siendo causa; en «Horas» la fibrilación es siempre «la que empieza» | B: mando propio |
| J4 | **P6**: tratamiento de base | A: la partida, sin tratamientos | B |
| J5 | **F2, P8** [MODELO]: bloqueos de la 302 | Los que van juntos suman ≤ 0,6; orden 364 ≥ 362 ≥ 360 = 361 > 363, 357; test | ≤ 0,8 |
| J6 | **F3, P9** [MODELO]: el eje renina-angiotensina | Una sola fracción (87 = 88 = 350 = AT1 de la 352), atada con test y calibrada con el sano. Sin `soloExceso` | Dejar 0,01 y celdas pendientes |
| J7 | **353 y 354** [MODELO] | 353 de partida 0,15; 354 = 353 × 336 con test; test del error en saturación (≤ 0,08) | Sin la 354 |
| J8 | **F4** [MODELO]: potasio | 356 directa; el aviso mira el potasio «↑↑» y el antagonista; el límite, en «Qué mirar» del caso 33 | 390–392: IECA, ARA-II y ARNI → potasio |
| J9 | **F5, P10** [MODELO] [MOTOR]: 359 | «Betabloqueante ⊘ 301», `desde: 'estable'` (bloqueos con escala mínima), 0,3 de partida | Suma con test del sano |
| J10 | **358 y caso 34** [MODELO] | Máximo de partida 0,6; fuente 11975840; el gasto no baja más de 0,1 | Dos máximos (308 y 310) |
| J11 | **G3**: paso de «Horas» | 0,005; test de banda en «Horas»; márgenes ≥ 0,05 | Paso 0,0025 |
| J12 | **84, 248, F7, P4**: asa y tiazida | Como en el borrador; tiazida sin la 246 | Importar la 246 |
| J13 | **iSGLT2** (355, 357, caso 32) | Objetivo 0,03 en el caso 32; si no cabe, pendiente y límite en la ficha | Quitar el caso 32 |
| J14 | **Natremia y gasto con los pilares** [MODELO] | Tres restricciones nuevas (natremia, gasto y PAM); la 27 y la 53 en la búsqueda (G8); lo que no quepa, pendiente | Aceptarlo como límite |
| J15 | **Nitroglicerina** (368, 369) | Como en el borrador; caso 39 de control | Sin nitroglicerina |
| J16 | **P1**: los nueve tratamientos | Aprobar | — |
| J17 | **P3**: lo que queda fuera | Aprobar, sin dobutamina | Dobutamina en «Horas» |
| J18 | **P5**: sin aviso de hipotensión | Aprobar, con el límite en tres fichas | Aviso |
| J19 | **P7**: el abandono | Pareja 16 y 38; reto en la IC8 | Escala nueva |
| J20 | **Casos** (apartado 4) y **P11** | Los cambios de la tabla; casos 39 y 40; batería 16–40; lo que no quepa, pendiente | — |
| J21 | **Aviso de combinación** | IECA con ARNI y **ARA-II con ARNI** | Solo IECA con ARNI |
| J22 | **Fuentes** | Añadir 11975840, 31475794, 6326629 y 6372563; 41282304 fuera de la 358 | — |
| J23 | **Textos**: «frena el remodelado que sigue al daño», «devuelve parte de la contractilidad perdida»; nunca «bloquea el daño» | Sí; los reviso en la IC6c | — |
| J24 | **Cómo se calibra** (apartado 5) | Parámetros atados, suelos, sano en el objetivo, prototipo con los tipos reales | — |

### Mi recomendación para P1–P12

| # | Borrador | Mi recomendación |
| --- | --- | --- |
| P1 | Aprobar los 9 tratamientos | **De acuerdo** (J16), con la nitroglicerina |
| P2 | A: lista de desencadenantes | **De acuerdo** (J3), con el nodo como causa y la nota de «la que empieza» |
| P3 | Aprobar lo que queda fuera | **De acuerdo** (J17) |
| P4 | Tiazida sin la 246 | **De acuerdo** (J12) |
| P5 | Sin aviso de hipotensión | **De acuerdo** (J18), con el límite escrito |
| P6 | A: como la natremia | **De acuerdo** (J4) |
| P7 | Abandono como pareja de casos | **De acuerdo** (J19) |
| P8 | Suma de máximos ≤ 0,6 | **De acuerdo, precisada** (J5): los que van juntos, con orden |
| P9 | Igualar y, si no cabe, `soloExceso` | **Cambiada** (J6): una sola fracción atada; `soloExceso` no funciona |
| P10 | Aceptar la suma con test | **Cambiada** (J9): la alternativa del borrador (bloqueo con escala), que pasa a principal |
| P11 | Casos 16–38 como batería | **De acuerdo, con los cambios del apartado 4** (J20): 16–40 |
| P12 | Revisar en la IC6b | **Arreglarlo** (J2): está probado y no cambia los otros temas |

**Sesión y modelo.** La IC6b (motor, datos, tests y calibración) es de **Opus 5.5 en una sesión nueva**: es una calibración larga. Después conviene volver a mí en sesión aparte para dos cosas: la tabla de la calibración (IC6b', sobre todo la fracción del eje, los pendientes de J13 y J14 y «Horas») y los textos de las fichas y los avisos (IC6c). Si Edu elige alguna alternativa de J1, J3, J8 o J9, antes de programarla.
