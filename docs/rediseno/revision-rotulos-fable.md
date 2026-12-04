# Revisión del rediseño de la vista «corazón»: dibujo, rótulos, crédito y fondo (Fable 5.2, 4 dic 2026)

Qué se revisa: el diseño de `docs/rediseno/vista-rediseno.md` tal como queda en el prototipo (`prototipo/corazon-rediseno.js`) y en las capturas de `docs/rediseno/capturas/`, comparado con la vista de hoy (`src/app/corazon/`, `vista-ic4.md`, `revision-ic9-fable.md`) y con las 8 reglas de «La prueba de concepto» del encargo.

**Estado: aprobada por Edu el 4 dic 2026 con la opción principal en todas las decisiones (R1–R22) y aplicada el mismo día en la rama `rediseno`, con los avisos B1–B3.** Ninguna decisión toca el modelo, los casos ni las instantáneas: son geometría de la capa, rótulos y textos de la vista. Los textos son los propuestos aquí, tal cual. Cómo quedó cada una, en «Cómo se aplicó», al final; las capturas, en `docs/rediseno/capturas-poc/`. Como cambian frases de «Cómo leerla», conviene una pasada corta de Fable 5.2 sobre las capturas nuevas.

Cómo se comprobó: los valores de los casos son los del motor (tablas de `encargo-ic4-diseno.md`); con ellos se ejecutó `RSC.calcular` del prototipo para los casos normal, 1, 2, 3, 5, 7, 8, 9, 11 y 13 (el 1 y el 8 no están en `RSC.CASOS`; se añadieron con los valores de la tabla) y se compararon medidas y rótulos con `calcularDibujo` de `calculo.ts`.

## Resumen

| Bloque | Decisiones | Resultado |
| --- | --- | --- |
| El dibujo dice lo mismo (reglas 1–8) | R1–R6 | Las fórmulas son las de hoy. Un defecto de geometría (R1) y tres pérdidas respecto de hoy (R4, R5, R6); una lectura nueva que conviene evitar (R3) |
| Rótulos y flechas | R7–R15 | Cuatro cambios (R7, R8, R9, R12), una frase rehecha (R15) y cuatro sin cambios |
| Crédito, licencia y notas | R16–R18 | Dos cambios y uno sin cambios |
| Lo que el fondo invita a leer | R19–R22 | Un cambio en la exportación (R19), uno de rótulo (R20) y dos sin cambios |
| Colocación (no es texto) | B1–B3 | Tres avisos para quien programe |

Lo más importante, por orden: **R1** (en la FE conservada el ventrículo «pequeño» sobresale del tamaño normal por la punta), **R19** (el corazón derecho, macizo y sin datos), **R4** (la estenosis deja de nombrarse fuera del reto) y **R7** («vacía» se lee como adjetivo).

## 1. ¿El dibujo nuevo dice lo mismo que el de ahora?

### Las ocho reglas, una a una

| Regla | Veredicto | Comprobación |
| --- | --- | --- |
| 1. Tamaño = precarga | Sí, con R1 | k = 1 + 0,35 · precarga, igual que hoy. Casos 1 → 2 → 3: semieje largo 131 → 142 → 153 (normal 115); la punta de la cavidad baja 30, 50 y 66 unidades (16, 27 y 36 px en el móvil): se ve mejor que hoy, porque todo el crecimiento va a un lado. Caso 5: 109; caso 8: 108. **Pero la referencia punteada no es concéntrica (R1).** |
| 2. Vaciado = FEVI | Sí | La misma fórmula. Caso 3: la elipse ámbar al 85 % de la cavidad (banda fina); caso 5: al 64 % (banda ancha, como lo normal, 63 %). La pareja 3–5 se distingue de un vistazo por la banda y por la pared. |
| 3. Pared y fibrosis | Sí, con R6 | grosor = rigidez − 0,3 · remodelado, igual. Caso 5: pared 49 (normal 25); caso 3: 20, con 11 marcas de fibrosis. El rótulo solo dice una de las dos cosas (R6). |
| 4. Presión de llenado en la aurícula y el pulmón | Sí | Caso 5: «Ventrículo ↓» con «Aurícula ↑↑ · tensa» y alvéolos al 64 %. Caso 13: «Ventrículo ↑» con «Aurícula = · normal» y «Pulmón = · seco». Caso 11: «↑↑ · tensa» y alvéolos al 84 %. La pareja 13–11 se lee bien. El corte de 0,15 es el del perfil. |
| 5. Válvula, arterias y chorro | Con R3 y R4 | Apertura, largo y ancho del chorro, y luz de la arteria, con las fórmulas de hoy. Cambia cómo se dibuja la presión (R3) y se pierde el nombre de la válvula (R4). |
| 6. Yugular, tobillos y venas | Sí, con R5 y R12 | Las mismas fórmulas. Las venas (simpático), solo en el escritorio: aceptable (duda 3 del diseño), el simpático tiene su ventana. |
| 7. Ritmo, legible en pausa | Sí | La tira es estática y la aurícula dentada no depende del latido. Casos 8 y 9: «Ritmo ↑↑ · irregular», sin onda P. |
| 8. Reto sin corregir | Sí, con R4 | «no se contrae» en lugar de «fibrila»; la válvula sin rótulo; «· irregular» describe la tira y no nombra la causa (F2 de la IC9). Falta la frase del lector de pantalla (R4). |

### Las parejas que se pedían

- **3 y 5** (FE reducida y conservada): grande, banda fina y fibrosis frente a pequeño, pared gruesa y banda ancha. Se distinguen. Falla un detalle: en el 5 la línea continua (lleno) sobresale 10 unidades de la punteada (normal) por la punta (R1), justo en el caso que enseña «algo menor de lo normal».
- **1, 2 y 3** (minutos, días, estable): la cavidad crece en cada paso con la banda igual de fina; el pulmón pasa del 25 % al 61 % y al 100 %; los tobillos, de «sin edemas» a edemas con fóvea. Dice lo mismo que hoy.
- **8 y 9** (fibrilación en un corazón sano y en uno rígido): los dos con la aurícula dentada y la tira irregular; el 9 añade pared gruesa, «vacía ↓», «Aurícula ↑↑» y el pulmón al 87 % (21 % en el 8). Se distinguen. En el 9, con la precarga en «=», la cavidad queda corrida 19 unidades hacia la punta respecto de la punteada y parece mayor que la del 8 más de lo que dice el modelo (R1).
- **13 y 11** (sal alta en un corazón sano y en uno dañado): aurícula normal y pulmón seco frente a aurícula tensa y pulmón mojado, con el chorro largo en los dos. Se distinguen. Los dos dicen «edemas» (R12).

### Decisiones

**R1. El tamaño normal (punteada) no comparte centro con la cavidad cuando la pared es gruesa.**

- *Actual:* la base de la **pared** se queda fija; el centro de la cavidad está a 0,86 · (ry + g) de la base, y el de la punteada, fijo a 0,86 · (115 + 25). Con la pared gruesa (g mayor), la cavidad se corre hacia la punta. Punta de la cavidad (la normal, en 839): caso 5, 849; caso 9, 859; caso 7, 868. Base de la cavidad (la normal, en 609): 631, 627 y 622.
- *Propuesto:* la punteada, **concéntrica con la cavidad** (mismo centro que la línea continua en cada caso), como hoy. El caso 5 queda entero dentro de la punteada, y el 9, encima de ella.
- *Motivo:* regla 1. «Ventrículo ↓» con la línea de lleno por fuera de la de lo normal en la punta se contradice, y es la comparación que más se mira en la pareja 3–5. Hoy las tres elipses son concéntricas y los tests de `corazon-vista.test.ts` comparan tamaños, no posiciones: no cambian.
- *Opción principal:* punteada concéntrica; la pared sigue creciendo desde la base fija (decisión 1 del diseño intacta).
- *Alternativa:* fijar la base de la **cavidad** (centro a 0,86 · ry + 21,5) y dejar la punteada fija. La comparación queda aún más limpia (la cavidad pequeña, entera dentro), pero la pared gruesa sube hasta 24 unidades sobre el plano de las válvulas y pisa la aurícula y la válvula.
- *Además (para mirar en el Pixel 8, sin decisión):* la silueta de fuera del caso 5 llega a 898 por la punta (normal 864; caso 3, 926): a simple vista el corazón del 5 parece «algo grande». Es la pared, y hoy pasa igual, pero ahora todo va hacia un lado. Si molesta, que la pared gruesa crezca hacia dentro y hacia fuera a partes iguales.

**R2. Decisión 1 del diseño (el fondo enseña lo que no cambia; la capa, lo que cambia): sin cambios.**

- *Actual:* velo sobre el ventrículo, la aurícula y la válvula del render; en la exportación definitiva, esas piezas «fantasma».
- *Propuesto:* sin cambios. En las capturas no se ven dos ventrículos. El tamaño normal de la capa (190 × 280 con la pared, girado) coincide con la caja del ventrículo izquierdo del render (`corazon-movil.json`: 264 × 287): la capa no agranda el corazón respecto del tórax.
- *Opción principal:* piezas fantasma en la exportación (duda 1 del diseño) y quitar los velos. *Alternativa:* velos, mientras tanto.

**R3. La presión arterial dibujada como grosor de la pared de la arteria.**

- *Actual:* corte de una arteria; luz = resistencia; **pared = 7 + 9 · máx(0; PAM)**, del color del corte. Hoy la presión es el trazo de la aorta, que «se llena».
- *Propuesto:* la pared de la arteria, de grosor fijo; la presión, un **halo ámbar** por fuera (ancho 9 · máx(0; PAM)), como en la pauta de la hipertensión del mismo lienzo («halo ámbar = presión») y como anuncia la decisión 2 («el halo de la presión»).
- *Motivo:* una pared de arteria gruesa con la luz estrecha se lee como un cambio de estructura (hipertrofia de la pared, arteriosclerosis), y el modelo solo dice «la presión media sube». En el caso 5 las dos cosas cambian a la vez y la lectura equivocada es la más natural. Con el halo, los cuatro temas dicen «presión» igual.
- *Opción principal:* halo ámbar y pared fija. Añadir una fila a «Qué muestra la vista»: «Halo de la arteria · presión arterial media» (nodo `pam`); hoy la presión tiene rótulo y no tiene fila.
- *Alternativa:* dejar la pared y decirlo en «Cómo leerla» («la pared del corte engrosa con la presión; no es un cambio de la arteria»).

**R4. La válvula aórtica pierde su nombre también fuera del reto.**

- *Actual (prototipo):* la válvula nunca lleva rótulo. La descripción para el lector de pantalla (`aria`) no menciona la estenosis.
- *Hoy:* en el escritorio, «válvula aórtica» y, con la rueda desde 0,15 y fuera de un reto sin corregir, «válvula aórtica estrecha»; en el móvil, sin rótulo. `descripcion` dice «Válvula aórtica estrecha.» o, en el reto, «Chorro aórtico fino.».
- *Propuesto:* escritorio, como hoy («válvula aórtica» / «válvula aórtica estrecha»). Móvil, solo cuando lo está y fuera del reto: «válvula estrecha». Lector de pantalla: la `descripcion` de `calculo.ts`, no el `aria` del prototipo.
- *Motivo:* reglas 5 y 8. En el caso 7 los velos pasan de 34 a 8,5 de apertura, que en el móvil son 19 y 5 px: se ve poco (duda 5 del diseño), y fuera del reto no hay motivo para callarlo. Quien usa lector de pantalla perdería la estenosis.
- *Opción principal:* la de arriba. *Alternativa:* móvil sin rótulo, como hoy, y agrandar los velos.

**R5. Las flechas de «Pulmón» y «Tobillos» sin líquido ni edema.**

- *Actual (prototipo):* «Pulmón» lleva siempre la flecha de la presión de llenado y «Tobillos» la del volumen extracelular. Con un diurético o con la sal muy baja saldría «Pulmón ↓ · seco» o «Tobillos ↓ · sin edemas».
- *Hoy:* la flecha solo sale si hay líquido (o edema visible); si no, «=».
- *Propuesto:* la regla de hoy.
- *Motivo:* un pulmón no puede estar «menos que seco»; «Pulmón ↓» no dice nada del dibujo. La aurícula y la yugular sí encogen o bajan, y conservan su flecha.
- *Opción principal:* la regla de hoy. *Alternativa:* ninguna razonable.

**R6. «· fibrosis» tapa «· pared gruesa».**

- *Actual:* con el remodelado desde 0,15, «· fibrosis»; si no, con el grosor desde 0,15, «· pared gruesa». Con las dos cosas (hipertensión mantenida y daño, que el usuario puede poner), solo «fibrosis», aunque la pared se dibuja gruesa y el lector de pantalla dice las dos.
- *Propuesto:* las dos, en este orden: «· pared gruesa · fibrosis».
- *Motivo:* regla 3: son dos lecturas distintas (rigidez y remodelado).
- *Opción principal:* las dos en la misma línea; el texto más largo («se vacía ↓↓ · pared gruesa · fibrosis», 37 caracteres) cabe centrado en el móvil (unas 470 de 744 unidades) y entra en el test de rótulos. *Alternativa:* con las dos, «· gruesa · fibrosis».

## 2. Rótulos y flechas

Regla que se mantiene y conviene escribir en `vista-rediseno.md`: **la flecha de un rótulo es siempre la de su nodo del modelo** (la de la ficha y la ventana), nunca la de la forma dibujada. Donde la forma va al revés que la flecha (R9), lo arregla la segunda línea.

| N.º | Actual | Propuesto | Motivo |
| --- | --- | --- | --- |
| R7 | «vacía ↓↓» · «vacía =» (segunda línea de «Ventrículo») | «se vacía ↓↓» · «se vacía =» | Sola en su línea, «vacía» se lee como adjetivo: un ventrículo «vacío». Hoy va en la misma línea («Ventrículo ↑↑ · vacía ↓↓») y se entiende como verbo. «se vacía» es además lo que dice el lector de pantalla («se vacía poco»). |
| R8 | «Gasto ↓↓» · «el chorro» | Móvil: sin cambios. Escritorio: «Gasto ↓↓» · «lo que sale por la válvula» | La segunda línea de hoy, ya revisada, explica; «el chorro» solo nombra la pieza. En el escritorio cabe. En el móvil no: desde 10 caracteres choca con «Arterias» (B2), y «el chorro» es correcto. |
| R9 | «Arterias ↑↑» · «presión =» | «Arterias ↑↑» · «estrechas · presión =» (resistencia ↑ o ↑↑); «anchas · presión =» (↓ o ↓↓); «presión =» (resistencia =) | La flecha es la resistencia, y el círculo de la luz **encoge**: en un corte aislado, con su anillo de «lo normal», «↑↑» junto a un círculo más pequeño confunde más que hoy. La palabra lo resuelve y es la del lector de pantalla («arterias estrechas»). Cabe (22 caracteres con la letra de 22). |
| R10 | «Yugular ↑↑» · «presión venosa» | Sin cambios | Mejor que hoy («Venas ↑» · «yugular»): el nombre es la pieza y la segunda línea, el valor. La línea discontinua marca lo normal. |
| R11 | «Aurícula ↑↑» · «tensa» / «normal» / «fibrila» / «no se contrae» (reto) | Sin cambios | Son los del móvil de hoy. Con fibrilación se pierde «tensa», pero quedan la flecha, el borde ámbar grueso y el pulmón (casos 8 y 9: «↑» y «↑↑»). El escritorio pasa de «presión normal» y «fibrila: no se contrae» a las formas cortas: aceptable, la ficha lo dice. |
| R12 | «Tobillos ↑» · «edemas» / «sin edemas» | «sin edemas» (edema ≤ 0,05) · «algo hinchados» (hasta 0,3) · «edemas» (desde 0,3, cuando se dibuja la fóvea) | Hoy el dibujo no escribe la palabra. Con el texto nuevo, el control sano con sal alta (caso 13, «seco y caliente», volumen extracelular +0,26) diría «edemas», igual que el caso 11, cuyo «Qué mirar» dice «edemas marcados». Con tres estados, el rótulo sigue al dibujo (ondas; ondas y fóvea): caso 13, 5 y 2, «algo hinchados»; 7, 9, 3 y 11, «edemas». |
| R13 | «Pulmón ↑↑» · «líquido» / «seco» | Sin cambios (con R5) | Corto y claro. «líquido en los alvéolos» sigue en «Cómo leerla». |
| R14 | «Ritmo ↑↑ · irregular» | Sin cambios | F2 de la IC9. |
| R15 | Leyenda corta del móvil: «Crema: lleno · ámbar: se vacía hasta ahí» | «Línea continua: lleno · ámbar a trazos: hasta dónde se vacía · punteada: lo normal» | Subir, bajar y cada línea no se distinguen solo por el color (accesibilidad): hay que nombrar el trazo. Faltaba la punteada, que es la referencia de todo el dibujo (ventrículo, aurícula, arteria y yugular). Son las palabras de «Cómo leerla». |

**«Cómo leerla» (no está en los textos provisionales, pero deja de ser verdad).** Hoy dice «Desde la aorta, la sangre va por las arterias … a los tejidos y vuelve por las venas. … En el móvil, esta parte va debajo del corazón.» Con el rediseño no hay segunda franja ni tejidos. Propuesta para el tercer tramo (los dos primeros no cambian, salvo «El ventrículo izquierdo, dibujado sobre el corte» al empezar):

> «Alrededor del corazón, cada pieza es una medida: el corte de una arteria (su luz es la resistencia; el halo, la presión), la columna de la yugular (la presión venosa), los tobillos (los edemas) y la tira de ritmo (la frecuencia). Las líneas punteadas marcan lo normal. El resto del corazón, los pulmones y los grandes vasos son el fondo: no cambian con el modelo. Con fibrilación auricular…» (sigue igual).

Si no se aprueba R3, «el halo, la presión» pasa a «el grosor de su pared, la presión». En «Qué muestra la vista» no hay ninguna fila del corazón derecho que quitar (la regla de `vista-rediseno.md` que lo pide sobra); «Calibre de las arterias» puede quedarse.

## 3. Crédito, licencia y notas

**R16. La línea de crédito.**

- *Actual:* «Anatomía: Z-Anatomy y BodyParts3D · CC BY-SA» (móvil, si no cabe: «Anatomía: Z-Anatomy · CC BY-SA»).
- *Propuesto:* «Fondo anatómico: Z-Anatomy, a partir de BodyParts3D · CC BY-SA 4.0». En el móvil: «Fondo: Z-Anatomy · CC BY-SA 4.0».
- *Motivo:* (1) la licencia cubre solo el fondo; «Anatomía» abarca todo el dibujo, y el ventrículo, la aurícula y la válvula que se ven son capas propias, no de Z-Anatomy. Es la misma lectura de la licencia que hace el encargo. (2) Falta la versión: CC BY-SA 2.1 Japón y 4.0 son licencias distintas, y los fondos se publican con la 4.0. (3) «y BodyParts3D» sugiere dos fuentes; ninguna pieza se toma directamente de BodyParts3D (el riñón, al final, se dibuja): es el origen de Z-Anatomy.
- *Opción principal:* el texto propuesto, enlazado a `fondos/LICENCIA.txt`. En el móvil de las capturas el crédito largo parte en dos líneas; el corto cabe en una.
- *Alternativa:* «Anatomía de fondo: Z-Anatomy y BodyParts3D · CC BY-SA 4.0».

**R17. `LICENCIA.txt` y «Acerca de», para la app.**

- *Actual:* la `LICENCIA.txt` de `fondos-prueba/` dice «Son fondos DE PRUEBA… No los carga la aplicación» y describe los cuatro fondos. «Acerca de» no tiene texto.
- *Propuesto:* al copiarla a `public/fondos/`, quitar ese párrafo, dejar solo los fondos que se publican (al principio, el del corazón) y añadir a «Qué se ha cambiado» lo que salga de la exportación definitiva (las piezas fantasma de R2 y R19). Para «Ajustes → Acerca de»: «Los fondos anatómicos son una obra derivada de Z-Anatomy (Gauthier Kervyn, Marcin Zielinski y colaboradores, CC BY-SA 4.0), que parte de BodyParts3D (The Database Center for Life Science, CC BY-SA 2.1 Japón). Se publican con la licencia CC BY-SA 4.0. Lo que se dibuja encima (cámaras que cambian, flechas, medidas) es de Radiostasis.» y el enlace a la licencia.
- *Motivo:* la atribución completa pide autor, fuente, licencia y qué se cambió; la línea corta enlaza y «Acerca de» lo dice entero. La lista de piezas debe ser la de lo publicado.
- *Opción principal:* lo propuesto. *Alternativa:* una sola `LICENCIA.txt` para los cuatro fondos desde el principio, aunque la app cargue uno.

**R18. Notas de los casos del lienzo: sin cambios.**

Son notas de diseño y no entran en la app. Fisiológicamente están bien (caso 2: «se vacía igual de poco»; caso 5: «la presión de llenado está en la aurícula y el pulmón, no en el tamaño»; caso 11: «húmedo y caliente»). Solo una advertencia: «Algo pequeño» del caso 5 es verdad en el dibujo cuando se aplique R1. Si alguna pasara a la app, se revisa entonces («tobillos a tope» no vale como texto docente).

## 4. Lo que el fondo invita a leer y el modelo no dice

**R19. El corazón derecho, macizo y con detalle, sin datos detrás.**

- *Actual:* la aurícula y el ventrículo derechos del render, con sus trabéculas, son lo más detallado de la imagen y no cambian nunca. El modelo no tiene corazón derecho: tiene la presión venosa (la yugular). En el caso 3 («Yugular ↑↑», edemas) el alumno mira el ventrículo derecho y lo ve normal; con fibrilación tiembla una aurícula y la otra no; el ventrículo izquierdo late y el derecho no.
- *Propuesto:* en la exportación definitiva, **la aurícula y el ventrículo derechos, translúcidos**, como los pulmones (contexto), con el tabique como límite. Y la frase de «Cómo leerla» de arriba («El resto del corazón… son el fondo: no cambian con el modelo»).
- *Motivo:* es la regla de estilo que Edu ya eligió: «lo que enseña, macizo; el contexto, translúcido». Lo que no tiene valor del modelo es contexto. Un corazón derecho macizo y fijo dice «normal», y en la insuficiencia biventricular eso es falso; translúcido, no dice nada.
- *Opción principal:* translúcido en la exportación (va a la lista de fondos, con las piezas fantasma de la duda 1) y la frase.
- *Alternativa:* dejarlo macizo y ponerle el rótulo tenue de hoy, sin flecha: «corazón derecho», con la frase. Nombra el lado, pero no evita la lectura «está normal».

**R20. «Ventrículo» y «Aurícula», con cuatro cámaras a la vista.**

- *Actual:* «Ventrículo ↑↑», «Aurícula ↑↑». Hoy solo hay un ventrículo dibujado; ahora el fondo enseña los dos, y en una vista de frente el izquierdo queda a la derecha de la imagen, que es donde más se equivoca un estudiante.
- *Propuesto:* rótulos sin cambios si se aprueba R19 (solo quedan macizos el ventrículo y la aurícula del modelo), y «izquierdo» en los textos: «Cómo leerla» ya dice «El ventrículo izquierdo»; añadirlo a la descripción del lector de pantalla («Ventrículo izquierdo grande…») cuando se toque.
- *Opción principal:* la de arriba. *Alternativa (obligada si R19 no se aprueba):* «Ventrículo izq. ↑↑» y «Aurícula izq. ↑↑»; el segundo no cabe en el móvil desde su ancla actual (se sale 50 unidades) y habría que anclarlo por la derecha.

**R21. La aorta, las cavas y los pulmones del fondo: sin cambios.**

La aorta del render ya no «se llena» con la presión (pasa al corte de la arteria, R3) y el chorro queda dentro de la ascendente: no se contradicen. La yugular es una columna con su línea de lo normal y se lee como una medida, no como un vaso del render. Los pulmones translúcidos no dicen tamaño ni agua; el líquido solo está en los alvéolos de la capa, en los dos pulmones, con el rótulo en uno: suficiente. Las venas del escritorio (simpático) siguen sin rótulo, como hoy.

**R22. El agua en azul (duda 2 del diseño): sin cambios.**

El azul del agua (`#5B7D96`) no lleva flecha ni rótulo azul al lado; «baja» se lee siempre por la flecha. No lo veo ambiguo en las capturas. Cambiarlo solo aquí rompería la igualdad con la natremia.

## 5. Colocación (avisos para quien programe; no son textos)

- **B1. «Ritmo» pisa la segunda línea del ventrículo en el móvil.** En los casos 3, 5 y 9 las placas de «Ritmo ↑» y de «vacía ↓↓ · fibrosis» se solapan (se ve en `movil-caso-3.png` y `movil-caso-9.png`). Con R6 y R7 la línea es más larga. El test de rótulos de la disposición debe usar los textos más largos de esta revisión: «se vacía ↓↓ · pared gruesa · fibrosis», «estrechas · presión ↑↑», «Ritmo ↑↑ · irregular», «algo hinchados», «no se contrae», «válvula estrecha».
- **B2. «Gasto» y «Arterias» se tocan en el móvil** (las placas se solapan en el caso 3). Por eso la segunda línea del gasto se queda en «el chorro» (R8).
- **B3. La yugular en el móvil.** El tubo mide 13 px de ancho y el relleno malva sobre fondo oscuro se distingue poco en las capturas; la línea de lo normal, menos. Para mirar en el Pixel 8: si no se lee, aclarar el relleno o ensanchar el tubo. La fórmula no cambia.

## Dudas del diseño: mi recomendación

| Duda de `vista-rediseno.md` | Recomendación |
| --- | --- |
| 1. Velo o piezas fantasma | Fantasma (R2), y además el corazón derecho translúcido (R19) |
| 2. El agua en azul | Mantenerlo (R22) |
| 3. Las venas en el móvil | Aceptarlo |
| 4. Un solo fondo | Sin objeción docente |
| 5. Reto 5, la válvula | Agrandar los velos si no se ve; fuera del reto, nombrarla (R4) |
| 6. Las otras tres vistas | Una ronda por vista; en cada una, la misma pregunta de R19: lo que no tiene valor del modelo, translúcido |

## Qué no se ha podido comprobar

- Las capturas son del prototipo, no de la app, y solo hay una de escritorio (caso 3). Las parejas se han comprobado con las medidas de `RSC.calcular`, no píxel a píxel.
- La animación (latido, temblor de la aurícula) no se ve en capturas: queda para la prueba en el móvil.
- Los casos 4, 6, 10, 12, 14 y 15 y los de tratamientos y ejercicio no tienen captura; sus rótulos salen de las mismas reglas.

## Cómo se aplicó (4 dic 2026)

| N.º | Dónde | Qué quedó |
| --- | --- | --- |
| R1 | `vista.ts` | La punteada de lo normal, concéntrica con la cavidad (`cy` 0). Además, con el latido nuevo, «hasta dónde se vacía» se dibuja donde acaba la cavidad en sístole, contraída hacia la punta (`centroSistole`): siempre dentro de la línea continua (test) |
| R2 | fondo | Ya estaba: piezas fantasma, sin velos |
| R3 | `calculo.ts`, `vista.ts`, `vista.ts` del tema | Pared del corte fija (7); halo ámbar de ancho 9 · máx(0; PAM) (`haloPresion`). Fila nueva de «Qué muestra la vista»: «Halo de la arteria · presión arterial media» |
| R4 | `rotulosVista` | Escritorio: «válvula aórtica» y, con la estenosis fuera del reto, «válvula aórtica estrecha» en ámbar. Móvil: «válvula estrecha» solo así. El `aria-label` es la `descripcion` |
| R5 | `rotulosVista` | Ya estaba: «=» sin líquido ni edema |
| R6, R7 | `rotulosVista` | «se vacía ↓↓ · pared gruesa · fibrosis» |
| R8 | `rotulosVista` | Escritorio: «lo que sale por la válvula»; móvil: «el chorro» |
| R9 | `rotulosVista` | «estrechas · presión =», «anchas · presión =» o «presión =», con la flecha de la resistencia |
| R12 | `rotulosVista` | «sin edemas» · «algo hinchados» · «edemas» (cortes 0,05 y 0,3 del dibujo) |
| R15 | `vista.ts` del tema y de la app | Leyenda corta bajo el dibujo en el móvil y tercer tramo de «Cómo leerla», tal cual; el primero empieza «El ventrículo izquierdo, dibujado sobre el corte» |
| R16 | `CREDITO`, `CREDITO_MOVIL` | «Fondo anatómico: Z-Anatomy, a partir de BodyParts3D · CC BY-SA 4.0»; en el móvil, «Fondo: Z-Anatomy · CC BY-SA 4.0» |
| R17 | `public/fondos/LICENCIA.txt`, `ATRIBUCION` | La licencia de la app, sin el párrafo de los fondos de prueba, con el corazón derecho fantasma en «Qué se ha cambiado»; «Acerca de» con el texto propuesto |
| R19 | `tools/fondos/exportar.py`, `public/fondos/corazon.webp` | Exportación nueva del fondo `corazon-app`: las cuatro cámaras con todas sus valvas y papilares, fantasma y cortadas (queda el tabique como límite). 27 kB, 0 píxeles cerca del ámbar y del azul, el mismo encuadre (`corazon.json` no cambia). El zip y el `.blend`, borrados al acabar |
| R20 | `descripcion` | «Ventrículo izquierdo grande…» |
| R10, R11, R13, R14, R18, R21, R22 | — | Sin cambios |
| B1 | test | El test de rótulos recorre los casos 1–55 y los extremos, y comprueba que entre sus textos están los seis más largos de la revisión; con `getBBox` en las capturas, nada se pisa |
| B2 | — | Resuelto por R8 («el chorro» en el móvil) |
| B3 | `vista.ts` | Relleno de la yugular más claro (`#A48CB4`) y la raya de lo normal más visible; el tubo no cambia (fórmula y caja iguales). Para mirar en el Pixel 8 |
