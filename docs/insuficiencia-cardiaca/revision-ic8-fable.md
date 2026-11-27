# Revisión de la fase IC8 de la insuficiencia cardíaca (uso docente)

27 nov 2026 · Fable 5.2 · rama `insuficiencia-cardiaca`, commit `8ddfe84` · revisión fisiológica, docente y de fuentes de `docs/insuficiencia-cardiaca/propuesta-ic8.md` (retos, notas de interacción, interacciones de tratamientos, P1–P10) y de `docs/insuficiencia-cardiaca/valores-orientativos.md` (anclas, bandas, V1–V10). **Solo este documento:** no se ha tocado código, datos, tests ni los dos borradores. **Aprobada por Edu el 27 nov 2026 con las opciones principales** (también las respuestas a P1–P10 y V1–V10 del apartado 7); se aplica en la IC8b.

Las decisiones van numeradas: **T1–T27** (retos, notas e interacciones) y **U1–U14** (valores orientativos). Cada una lleva opción principal y alternativa. **[MODELO]** marca lo que tocaría el modelo o un aviso que ya existe: ninguna opción principal lo hace; solo tres alternativas u observaciones (T22, U8 y U4).

## Resumen

- **Los dos borradores son sólidos.** Las 68 claves de los 13 retos y las 4 reservas coinciden con el motor, con sus márgenes, perfiles y avisos; ningún tope ni «Combinación hipotética». Los valores de las 9 notas y las 6 interacciones coinciden. La tabla caso a caso de los valores coincide en los 55 casos (una fila, la del caso 44, no es la primera expectativa: U13).
- **Fuentes: 44 de 44.** Todas las frases de los dos borradores están literalmente en el resumen de PubMed con la normalización de `scripts/cotejo.ts`, y los artículos son los que se citan. Añado 8 frases cotejadas de 6 artículos (4 nuevos) que resuelven dos pendientes: el corte del sodio urinario tras el diurético (V6) y el mecanismo de la fibrilación en las notas 5, 6 y 8.
- **Retos: ninguno es injusto, pero hay un problema de conjunto y seis retoques.**
  - De conjunto: en seis retos el enunciado ya dice «FE reducida», que es la respuesta (T3), y nueve de trece tienen el daño del miocardio en la solución; la estenosis aórtica no sale en ninguno (T2: entra R2 por el reto 5, que el 9 repite).
  - Reto 7: «Dice que come sin sal» invita a marcar «sal baja», que el modelo no distingue del abandono (sodio urinario −0,49 frente a −0,40) (T7).
  - Reto 10: con la nitroglicerina en 0,7 la clave estrecha pasa de un margen de 0,04 a 0,17 sin cambiar nada más (T9).
  - Reto 12: el paciente es el único que dispara el aviso sin topes, pero es un bajo gasto en reposo (≈ 2,0 L/min/m²), hipotenso y seco de volumen; hay que decirlo (T11).
  - Reto 13: la capacidad «↑» de un paciente con FE reducida entrenado, por encima de un sano sin entrenar, es el límite V7; el texto tiene que decirlo y una clave cambia (T12).
  - Retos 1, 4, 8 y 12: frases que la pantalla contradice o cifras del modelo que el estudiante no ve (T4, T6, T8).
- **Notas:** las nueve dicen lo que muestra el modelo. Cambios de texto en la 2 (el efecto es de la sal baja, no del corazón enfermo, y el ensayo comparó poca sal con muy poca), la 6 y la 9, y una frase mejor para el mecanismo de las notas 5, 6 y 8 (T14–T17).
- **Interacciones:** la I3 dice lo contrario de lo que hace el simulador (con los dos, la presión de llenado baja de 0,79 a 0,69 y el sodio corporal de 0,69 a 0,33: sí suman) (T19). La I4 en «Horas» solo enseña el potasio (T20). La I6 necesita la otra mitad de la lección: el betabloqueante que ya se tomaba se mantiene (T21, frase del B-CONVINCED). Propongo una I7 con nivel «nota» para la FE conservada, con frase encontrada (T23).
- **Valores: de acuerdo con casi todo.** Dos cambios:
  - **Presión capilar pulmonar con anclas 3 · 7 · 12 · 22 · 35** en vez de 3 · 6 · 10 · 20 · 35: «húmedo» (v ≥ 0,15) empieza entonces en 15 mmHg, que es el límite de lo normal en reposo de la frase ya cotejada, y el 18 del catéter queda en v = 0,30. Resuelve la mitad de la V3 sin frases en la ficha (U3).
  - **El «frío» del perfil no se arregla con anclas:** 22 de los 55 casos son «fríos» con un índice entre 2,2 y 2,8 L/min/m², por encima del corte del catéter. Hay que decirlo donde se enseña la cifra (U4).
  - Y un aviso: con los pilares el potasio sale en 5,0–5,4 mmol/L en todos los pacientes bien tratados. En los ensayos, la mayoría queda por debajo de 5,0 (U6).
- **Los dos hallazgos del borrador (4.3) son ciertos**, leídos en `src/motor/reto.ts` y `src/app/main.ts` (apartado 5).

## Cómo lo he comprobado

- Motor: `simular` sobre el modelo completo (`insuficienciaCardiaca`), con `npx tsx`, en la escala, la partida y el momento de cada reto, nota e interacción; avisos con `avisoPotasioAlto`, `avisoPresionNoSube`, `avisoSesionNoIndicada` (con `reposoSinEntrenamiento`), `enTope`, `combinacionHipotetica` e `interaccionesActivas`; perfil con `perfilHemodinamico`. Los 55 casos, en su primera expectativa, traducidos con `interpolar` (y sobre el logaritmo para el NT-proBNP). Los scripts quedan fuera del repositorio.
- Búsquedas: 48 pacientes alternativos para el reto 12 (dos grados de daño × 12 tratamientos × 2 intensidades), 8 dosis para el reto 10, la sal de −1 a 1 en el reto 7 y 6 variantes del reto 13.
- Frases: las 19 de la propuesta y las 25 distintas de los valores (el borrador cuenta 31 con las repetidas), con E-utilities (`efetch`, `NODE_USE_ENV_PROXY=1`) y `normalizarXml` y `esta` de `scripts/cotejo.ts`. Las nuevas, igual. He leído los resúmenes enteros de los artículos nuevos para ver si respaldan lo que se afirma.
- Lo que no he hecho: no he abierto la aplicación en un navegador ni he pasado `npm test`. Los dos hallazgos están confirmados en el código.

## 1. Retos

### 1.1 Comprobación con el motor

La tabla 2.2 del borrador es exacta (claves, márgenes, perfiles, topes y avisos), y también las «comparaciones que usan los textos». Lo que añade esta revisión son valores que los textos usan o que la pantalla enseña y no son clave:

| Reto | Lo que dice el texto | Valor del modelo | Veredicto |
| --- | --- | --- | --- |
| 1 | «La tensión, casi normal» | Sistólica −0,26 («↓»); media +0,10 («=») | Matizar (T4) |
| 1 | «El simpático cierra las venas y pasa sangre al tórax» | Relación 342 (simpático → precarga); precarga +0,40 con el volumen en 0,00 | Vale |
| 2 | «Con el betabloqueante la FEVI pasa de «↓» a «=»» | −0,26 → −0,12 | Vale |
| 4 | (no lo dice) perfil húmedo y **frío** | Gasto −0,19: «frío» por 0,04. Con las anclas, ≈ 2,7 L/min/m² | Ver U4; que el test no fije este perfil |
| 4 | «Le encuentran la tensión alta» | Media +0,42; sistólica +0,20 | Da la respuesta (T6) |
| 6 | «Si hubiera dejado el tratamiento, el sodio urinario estaría bajo» | Reto 7: −0,40 | Vale |
| 7 | «Dice que come sin sal» | Con sal −0,5 añadida: sodio urinario −0,49, renina +0,37 (sin ella, −0,40 y +0,30) | Cambiar el enunciado (T7) |
| 7 | «Con los pilares la presión de llenado queda en «↑» bajo» | En estado estable, 0,18 (caso 16). En «Días», la escala del reto, los pilares no la cambian: 0,41 con y sin ellos | Decir «con el tiempo» (T7) |
| 8 | «Sin el asa el gasto está mejor: −0,21 frente a −0,33» | Exacto, pero el estudiante no ve cifras del modelo | T8 |
| 9 | «Lo retienen el antagonista y, más aún, el riñón» | Riñón solo +0,40; antagonista solo +0,29; sin el IECA, el mismo +0,62 | Vale; el IECA no suma (J8) y el texto no dice que sume |
| 10 | «Sigue húmedo y frío, menos» | Presión de llenado +0,19 (margen 0,04) | Subir el margen (T9) |
| 11 | «De 0,54 a 0,74» | Exacto; cifras del modelo | T8 |
| 12 | «FE muy reducida… primera sesión de rehabilitación» | Reposo: gasto −0,63, sistólica −0,30, volumen extracelular −0,26, natremia −0,26, potasio −0,36, creatinina +0,42, renina +0,73 | Decir quién es (T11) |
| 13 | «Capacidad alta» | +0,23; el sano entrenado, +0,37; el sano sin entrenar, 0 | Decir el límite (T12) |
| 13 | «La presión de llenado sigue igual» | 0,47 → 0,41 (las dos «↑») | Vale |

### 1.2 Las preguntas P1–P6

**T1 · P1, P2, P4 y P5: lo que necesita el reto.**
- **Principal: las cuatro recomendaciones del borrador.**
  - P1 A: `Reto.momento`. El aviso «la presión no sube» solo existe «Durante», y es la lección de fisioterapia más propia del tema.
  - P2 A y B a la vez: el reto en «Horas» declara su partida (test) y `entradasDelReto` recibe la del tema por si no. Confirmado en el código (apartado 5).
  - P4 A: el reto 11 con tres causas en el nivel «dos», entendido como «más de una». La alternativa B no vale: he comprobado que en la partida aguda la rigidez es 0,00, y sin la edad ni la hipertensión la fibrilación cae sobre un ventrículo que la tolera (presión de llenado 0,31).
  - P5 A: nivel `'ejercicio'`.
- Alternativa: P1 B (sin el reto 12). Se pierde el aviso; no lo recomiendo.

**T2 · P6, la lista: entra R2 (estenosis aórtica) y sale el reto 5.**
- **Principal:** 13 retos, con R2 en el sitio del 5.
  - Nueve de los trece retos del borrador tienen el daño del miocardio en la solución, y los retos 5 y 9 tienen **la misma respuesta** (daño y enfermedad renal) y tres claves iguales (creatinina «↑↑», NT-proBNP «↑↑», FEVI «↓»). El 9 enseña todo lo del 5 y además el potasio con el tratamiento y su aviso. La pareja «3 frente a 5» pasa a ser «3 frente a 9» (NT-proBNP 0,28 frente a 0,60).
  - La estenosis aórtica es una de las siete causas y no sale en ningún reto. R2 comprobado: poscarga +0,90, presión arterial media −0,04 («=», margen 0,11), presión de llenado +0,60 (margen 0,10), FEVI −0,23 (margen 0,08); húmedo y caliente, sin topes ni avisos. Es la pareja del reto 4 (IC-E10): poscarga muy alta con la tensión normal frente a poscarga alta con la tensión alta.
  - Condición de R2: menos de 65 años (válvula bicúspide), como dice el borrador; y que el enunciado no hable de esfuerzo ni de rehabilitación (con la sesión saltaría «Sesión no indicada: estenosis aórtica grave»).
- Alternativa: 14 retos (los 13 y R2). Más largo y con la repetición 5–9.
- No recomiendo quitar el 2 (la propuesta del borrador si sobra uno): la taquimiocardiopatía es la única lección reversible de la lista y la única con la fibrilación como causa sola.
- R1, R3 y R4 se quedan de reserva. R3 (la FE conservada en la sesión) es el mejor candidato si en la IC8c el reto 12 no convence: mismo `Reto.momento`, paciente más habitual (T11).

**T3 · Regla nueva de los enunciados: el tipo de insuficiencia no se nombra si es la respuesta.**
- **Principal:** en los retos 6, 7, 8, 12 y 13 el enunciado dice «insuficiencia cardíaca» (o «avanzada», o «estable»), no «FE reducida» ni «FE muy reducida». En el 11, «con insuficiencia cardíaca» sin «con FE conservada».
- Motivo: en esos retos la solución es el daño del miocardio y el enunciado ya lo da. La FEVI «↓» y la contractilidad están en la pantalla: leerlas es el reto. En la natremia, los retos con tratamiento (9, 10 y 11) no nombran el SIADH.
- Se queda la regla del borrador (si el enunciado dice que toma un tratamiento, está en la pestaña; si no, vacía) y la de la edad.
- Alternativa: dejarlos. Entonces esos cinco retos no piden encontrar nada y conviene decirlo en `retos.md` («retos de lectura»).

**T4 · Regla de redacción: «Lo que lo delataba» no cita números de caso ni valores del modelo.**
- **Principal:** fuera «(caso 34)», «(caso 16)», «(caso 42)», «(caso 8)» y las cifras «de −0,30 a −0,24», «−0,21 frente a −0,33», «de 0,54 a 0,74», «(0,29)», «(−0,37 frente a −0,38)». Se dice con flechas y palabras («apenas sube», «de «↑» a «↑↑»») o, si se aprueban los valores, con la cifra clínica.
- Motivo: la interfaz no enseña la escala −1 a 1 ni numera los casos. Es la regla de la revisión D9 de la natremia.
- Para el reto 1, además: enunciado «La tensión, algo baja» y, en el punto 3, «La sistólica baja algo y la presión media se sostiene…». La sistólica se ve en «↓».
- Sin alternativa.

### 1.3 Cambios reto a reto

**T5 · Retos 2, 3, 6 y 9.** Sin cambios, salvo T3 y T4.
- Reto 3: con las anclas, la creatinina «↑↑» es ≈ 1,6 mg/dL. «Creatinina muy alta» es la palabra de la flecha, pero al lado de la cifra chirría; lo mismo en el 9 (≈ 1,8). Para la IC8c: «creatinina alta (flecha doble)» o solo «creatinina alta».
- Reto 6: el margen del sodio urinario (0,06) y la sal en 0,8 están bien razonados; que lo vigile el test.

**T6 · Reto 4, enunciado.**
- **Principal:** quitar «En la consulta le encuentran la tensión alta». Queda: «Mujer de 79 años. Se ahoga al caminar y se le hinchan los tobillos por la tarde. En la ecografía, «el corazón se contrae bien».»
- Motivo: la edad ya va en la solución por la regla de los 65 años; con la tensión dicha, las dos causas están en el enunciado. La presión arterial media «↑» es una clave y la pista 2 manda mirarla.
- Alternativa: dejarlo (reto de lectura, el más fácil del nivel «dos»).

**T7 · Reto 7: que solo haya una respuesta defendible.**
- **Principal: P3 A**, con tres cambios.
  - Título: «No ha sido la sal». Enunciado: «Mujer de 60 años con insuficiencia cardíaca, estable desde hace dos años. Lleva unos días con ahogo y edemas. Asegura que come igual que siempre. Mira la pestaña «Tratamientos».»
  - «Lo que lo delataba», punto 2: «…Con ellos, con el tiempo, el sodio no se acumula y la presión de llenado se queda mucho más baja.»
  - Nota para `retos.md`: marcar «sal alta» da «A medias» con «Sobra: sal alta», que es la lección.
- Motivos:
  - «Dice que come sin sal» hace razonable marcar «sal baja», que es un extremo de la rueda desde la N8. El modelo no los separa: con el daño y la sal en −0,5, sodio urinario −0,49 y renina +0,37; sin ella, −0,40 y +0,30. Las mismas flechas. Es el problema del reto 2 de la natremia («bebe mucha agua»).
  - En «Días» los pilares no cambian la presión de llenado (0,41 con y sin ellos): la comparación con el caso 16 es de estado estable.
- Alternativa: P3 C (sin reto del abandono) y que la lección la dé el reto 6 con su último punto. La B (ocultar fármacos) no compensa: pide motor para un solo reto.
- Límite que se queda (ya está en el borrador): el modelo no tiene «dejar»; el paciente sin pilares es el que nunca los tomó.

**T8 · Reto 8.** T3 y T4. Punto 3 sin cifras: «…Al entrar los pilares, se baja el diurético: sin el asa, el gasto está mejor y no falta volumen.» Comprobado: sin el asa, volumen extracelular −0,01 y presión de llenado +0,18.

**T9 · Reto 10: nitroglicerina en 0,7.**
- **Principal:** `farmacos: { asaIntravenosa: 1, nitroglicerina: 0.7 }`. Claves iguales, con más margen:

| Clave | Borrador (nitroglicerina 1) | Con 0,7 |
| --- | --- | --- |
| sodioU ↑↑ | 0,83 (0,33) | 0,83 (0,33) |
| potasio ↓ | −0,37 (0,13) | −0,37 (0,13) |
| presionLlenado ↑ | 0,19 (**0,04**) | 0,32 (0,17) |
| fevi ↓↓ | −0,60 (0,10) | −0,60 (0,10) |

  Perfil húmedo y frío (0,32, −0,52), sin topes ni avisos. Con 0,6 queda en 0,36; con el asa sola, 0,55.
- Motivo: con 0,04 de margen, cualquier recalibración lo pasa a «=» y el texto («sigue húmedo, menos») se rompe. El caso 28 sigue vigilando la dosis plena.
- Alternativa: dejar la dosis plena y aceptar el margen.

**T10 · Reto 11.** T3 y T4. Sin más cambios: es el mejor reto de la lista. En la corrección saltan las notas 4 y 5, que lo explican.

**T11 · Reto 12: decir quién es este paciente.**
- **Principal:** se queda, con el enunciado y un punto nuevos.
  - Enunciado: «Varón de 56 años con insuficiencia cardíaca avanzada. No tolera los pilares por la tensión baja y toma dos diuréticos (pestaña «Tratamientos»). Lo mandan a rehabilitación; en la primera sesión, en la bici a intensidad moderada (pestaña «Ejercicio»), se agota enseguida.»
  - Punto nuevo en «Lo que lo delataba»: «Ya en reposo el gasto está muy bajo y la tensión baja: es un paciente para hablar con su cardiólogo antes de seguir, no para subir la carga.»
- Motivos:
  - He buscado otro paciente que dispare el aviso sin topes: no lo hay entre 48 combinaciones. Con cualquier pilar, o con un grado menos de daño, la sistólica sube más de 0,1 o el reposo llega al tope y salta «Sesión no indicada». El borrador tiene razón en que es la única configuración.
  - Pero ese paciente tiene en reposo el gasto en «↓↓» (≈ 2,0 L/min/m² con las anclas), sistólica «↓», volumen extracelular «↓» con la presión de llenado en «↑↑», natremia y potasio bajos y creatinina alta. No es «una primera sesión» cualquiera: es un bajo gasto con doble diurético. Si el texto no lo dice, el reto enseña que ese paciente llega a la bici como uno más.
- Alternativa: R3 en su lugar (la FE conservada «Durante»: presión de llenado de 0,54 a 0,83, perfil húmedo y caliente). Paciente habitual, mismo `Reto.momento`, pero sin aviso.
- Para la IC8b: el reto se abre en «Durante»; la pista 1 pide comparar con «Antes» (apartado 5, hallazgo 2).

**T12 · Reto 13: una clave y un límite.**
- **Principal:** claves `musculo ↑↑, capacidad ↑, fevi ↓, presionLlenado ↑` (la presión de llenado en lugar de la frecuencia) y dos cambios en «Lo que lo delataba»:
  - punto 1: «Músculo muy alto y capacidad por encima de la que tenía: ha mejorado el músculo, que saca más oxígeno de la sangre. El simulador exagera cuánto sube la capacidad: en los ensayos la mejora es modesta, y aun así se asocia a menos ingresos.»
  - punto 4: «La presión de llenado sigue alta: la rehabilitación no descongestiona.»
- Valores: músculo +0,58 (margen 0,08), capacidad +0,23 (0,08), FEVI −0,37 (0,13), presión de llenado +0,41 (0,09); sin entrenar, +0,47.
- Motivos: «no descongestiona» es media lección (IC-E24) y hoy no tiene clave; la frecuencia en reposo es lo menos propio. Y la capacidad «↑» pone al paciente por encima de un sano sin entrenar (0): es el límite V7 y el texto no puede callarlo. Frase ya cotejada: 22773109.
- Alternativa: dejar las claves y añadir solo la frase del límite.
- Límite que añado al apartado 7 del borrador: el paciente no toma los pilares (pestaña vacía). Con ellos los márgenes no dan: con daño 0,8 y pilares el músculo queda en +0,52 (margen 0,02), y con daño 0,6 la presión de llenado cruza de «↑» a «=» (0,18 → 0,14) y contradice «no descongestiona».

**T13 · Test de los retos (4.5 del borrador).** De acuerdo, con cuatro ajustes:
- el nivel «farmaco» incluye el reto 7, que no tiene `farmacos`: la regla es «hay `farmacos` si y solo si el enunciado los nombra», no «nivel farmaco ⇔ `farmacos`»;
- el perfil del reto 4 no se fija (gasto a 0,04 del corte); sí los de los demás;
- el reto 10 con la dosis de T9 y la comparación «baja desde la partida y sigue en «↑»»;
- el reto 12: el aviso «la presión no sube» y ningún tope en el reposo ni «Durante»; y que con los pilares añadidos el aviso no salga (es lo que hace único al paciente).

## 2. Notas de interacción (P7)

He simulado las nueve parejas y cada causa sola: todos los valores de la tabla 3.2 coinciden. Los nueve textos caben en 260 caracteres.

| Nota | Veredicto | Observación |
| --- | --- | --- |
| 1 | Bien | La frase habla de la adherencia a la dieta y a la medicación: respalda las dos mitades |
| 2 | **Cambiar el texto** | T14 |
| 3 | Bien | — |
| 4 | Bien | Salta al corregir el reto 4 |
| 5 | Bien, **con otra frase** | T15 |
| 6 | **Cambiar el texto y la frase** | T15, T16 |
| 7 | Bien | La frase lo dice entero; «la tensión alta no quiere decir que la estenosis sea leve» es una buena perla |
| 8 | Bien | La frase es del estudio hemodinámico: es la mejor respaldada |
| 9 | **Retoque** | T17 |

**T14 · Nota 2, «Menos sal no es gratis».**
- **Principal:** título «Muy poca sal» y texto: «Comer muy poca sal quita congestión, pero baja algo el gasto y sube la renina, como en el corazón sano. En pacientes estables que ya comían poca, bajarla aún más no redujo los ingresos ni las muertes.» (205 caracteres)
- Motivos:
  - En el modelo, la bajada del gasto y la subida de la renina son de la sal baja, no del corazón enfermo: con la sal en −1 sola, gasto −0,17 y renina +0,33; con el daño, −0,20 y +0,34. Lo que cambia con el daño es la congestión (0,47 → 0,19).
  - El SODIUM-HF comparó ≈ 2,1 g de sodio al día con ≈ 1,7 g (objetivo < 1,5 g): poca frente a muy poca. La frase cotejada vale, pero «comer menos sal no redujo los ingresos» sin más se lee como «la sal da igual», y la nota 1 dice lo contrario. Frase de apoyo cotejada: «a low sodium diet of less than 100 mmol (ie, <1500 mg/day)» (35381194).
  - «No es gratis» sugiere un daño que el ensayo no vio («No safety events related to the study treatment were reported»).
- Alternativa: el texto del borrador con «muy poca» en las dos frases.

**T15 · Notas 5, 6 y 8: la frase del mecanismo.**
- **Principal:** añadir a las tres la frase de 36069129 (ya en la bibliografía, relación 309): «This hemodynamic deterioration has been explained by several mechanisms such as the loss of atrial contraction, shortening of ventricular filling, or heart rhythm irregularity.»
- Motivo: las tres notas afirman un mecanismo (se pierde la contracción de la aurícula y se acorta la diástole). Las frases del borrador respaldan otra cosa: que la fibrilación rápida descompensa (41282304, una revisión narrativa) y que juntas empeoran el pronóstico (12771006). La nota 6 solo lleva la del pronóstico y no habla del pronóstico.
- Alternativa: dejar las del borrador y añadir «y empeora el pronóstico» a las notas 5 y 6, para que digan lo que su frase respalda.

**T16 · Nota 6, texto.**
- **Principal:** «En la FE reducida la fibrilación rápida quita parte del gasto que quedaba y, mantenida, debilita más el ventrículo. Cada una sola se equilibra; juntas, el simulador no encuentra equilibrio: es una descompensación.» (218 caracteres)
- Motivo: «el sodio no deja de subir» es el tope del simulador contado como fisiología. En estado estable la FEVI baja a −0,53 (con el daño solo, −0,38): la taquimiocardiopatía se suma, y es lo que la nota puede enseñar.
- Alternativa: el texto del borrador.

**T17 · Nota 9, texto.**
- **Principal:** «…Con las dos, puede pasar de 125 pg/mL sin congestión. Por eso en la urgencia los cortes suben con la edad.»
- Motivo: con las anclas, edad y riñón dan ≈ 520 pg/mL: pasa del 125 y del 300, no del 900 ni del 1800 de su edad. «Puede pasar de los cortes» es cierto solo para los dos primeros.
- De las tres frases, la de 12225726 habla del BNP, no del NT-proBNP: vale de apoyo; la primera debe ser la del AugUR (41143903).
- Alternativa: el texto del borrador si los valores no se aprueban.

**T18 · P7.** **Principal: las nueve**, con T14–T17. Alternativa: sin la 6 (la única que cuenta un tope).

## 3. Interacciones de los tratamientos (P8 y P9)

Valores comprobados. La I1 y la I2 no cambian.

**T19 · I3, IECA con ARA-II: el texto contradice al simulador.**
- **Principal: P8 A (precaución)** y texto: «Juntos no mejoran la supervivencia y dan más efectos adversos (tensión baja, riñón, potasio). Con un antagonista de mineralocorticoides, menos aún. El simulador no lo enseña: con los dos baja algo más la congestión y el potasio no cambia.»
- Motivo: el borrador dice «En el simulador no suman». Con daño 0,6 sí suman: presión de llenado 0,79 → 0,69 y sodio corporal 0,69 → 0,33 al añadir el ARA-II; potasio 0,14 → 0,14 y creatinina 0,23 → 0,22. El simulador enseña un beneficio sin coste, lo contrario del ensayo. Hay que decirlo así.
- Frases: las dos del borrador valen. Añadir del mismo artículo (14610160), cotejada: «The valsartan-and-captopril group had the most drug-related adverse events.»
- Alternativa: P8 C (dos avisos; «contraindicado» con el antagonista). Es lo más fiel a las guías, pero no tengo una frase de resumen que diga «contraindicado» para la triple combinación; sin ella, A.
- **Observación para una fase aparte** (no IC8): que los dos sumen congestión de menos es J6 tal como quedó calibrado; no propongo tocarlo.

**T20 · I4, asa y tiazida.**
- **Principal:** entra, con `todas: ['tiazida']` y `alguna: ['diureticoAsa', 'asaIntravenosa']`, y una frase más en el texto: «En «Horas» el simulador solo enseña la bajada del potasio.»
- Motivo: en estado estable el modelo enseña las dos cosas (presión de llenado 0,90 → 0,55; potasio 0,06 → −0,36). En «Horas», con el asa intravenosa, la tiazida no saca más líquido (presión de llenado 0,55 con y sin ella) y el potasio baja de −0,36 a −0,63 («↓↓»). El ensayo de las frases (CLOROTIC) es justo el de la furosemida intravenosa en la descompensación, donde sí mejoró la respuesta.
- Las tres frases respaldan el texto. El resumen del ensayo original dice que la hipopotasemia fue similar entre grupos; la que respalda el potasio es la del análisis posterior (40590131). Bien elegida.
- Para la IC8b: el asa intravenosa girada fuera de «Horas» no actúa; la interacción no debe saltar por ella ahí (o `escalas`, o dos entradas).
- Alternativa: solo con el asa oral (lo que el modelo enseña entero).

**T21 · I5 e I6.**
- **I5, principal:** entra como está, con `escalas: ['horas']` (la rueda de la nitroglicerina puede quedar girada en otra escala). También con la partida aguda, la del tema, se ve: gasto −0,09 → −0,25 y sistólica −0,03 → −0,17. Las frases son del nitroprusiato, no de la nitroglicerina; la primera habla de «vasodilators» y respalda la precaución. Vale.
- **I6, principal:** entra, con una frase más en el texto y su fuente: «…Si ya lo tomaba, en general se mantiene.» Frase cotejada (19717851, B-CONVINCED): «In conclusion, during ADHF, continuation of beta-blocker therapy is not associated with delayed or lesser improvement, but with a higher rate of chronic prescription of beta-blocker therapy after 3 months, the benefit of which is well established.»
- Motivo: en «Horas» todos los tratamientos son «recién puestos», y el aviso solo cuenta esa mitad. Un fisioterapeuta que lea «el betabloqueante resta fuerza en la descompensación» puede concluir que se retira. El texto cabe en 260 caracteres si se quita «a dosis baja» (va en la ficha).
- Alternativa: como en el borrador.

**T22 · [MODELO] P10, los límites del 3.5.** **Principal: A**, no en la IC8. De acuerdo con los tres. Añado uno a la lista: la tiazida en «Horas» no suma diuresis al asa intravenosa (T20). Alternativa: B en una fase aparte, con su instantánea.

**T23 · I7 nueva: nitroglicerina en la FE conservada.**
- **Principal:** entra con nivel **«nota»**, en «Horas», con nitroglicerina + hipertensión mantenida y sin daño del miocardio (`ninguna: ['danoMiocardio']`). Texto: «El ventrículo rígido depende de su llenado. Al quitarle precarga, la tensión cae más y el gasto mejora menos que en la FE reducida. La nitroglicerina se usa, pero con la tensión vigilada.»
- Modelo («Horas», crónica, edad 1 e hipertensión 0,6): gasto −0,19 → −0,40, sistólica +0,20 → +0,02, presión de llenado 0,54 → 0,57.
- Frases cotejadas (22281246): «As compared to patients with HFrEF, patients with HFpEF experience greater blood pressure reduction, less enhancement in cardiac output, and greater likelihood of stroke volume drop with vasodilators.» · «HFpEF patients were fourfold more likely than HFrEF to experience a reduction in stroke volume with nitroprusside (p < 0.0001), suggesting greater vulnerability to preload reduction.»
- Por qué «nota» y no «precaución»: en el edema de pulmón del hipertenso la nitroglicerina es justo lo que se pone. El estudio es con nitroprusiato.
- Un límite que la nota no debe ocultar: en el modelo la presión de llenado no baja (0,54 → 0,57), y en el estudio bajó igual en los dos grupos. Si Edu la aprueba, que el texto no diga nada de la congestión.
- Alternativa: fuera, como en el borrador.

**T24 · P9.** **Principal: I3–I6 con T19–T21, e I7 si se aprueba T23.** Alternativa: sin la I3 (la única que el modelo contradice).

**T25 · El potasio con los tres que lo retienen.** De acuerdo con el borrador: sin interacción, lo dice el aviso de potasio alto. Comprobado: salta en el reto 9 y no con el riñón sano (0,29).

**T26 · Parejas fuera (3.4).** De acuerdo con las cuatro. La de la FE conservada pasa a T23.

**T27 · Avisos durante el reto.** De acuerdo: nada hasta corregir, tampoco las interacciones. En el reto 12 eso incluye «la presión no sube», que es la respuesta.

## 4. Valores orientativos

### 4.1 Anclas y modos

**U1 · V1, anclas compartidas.** **Principal: A.** Natremia, potasio y creatinina como en los otros dos temas. Con ellas: FE reducida descompensada ≈ 136 mmol/L; cardiorrenal, creatinina ≈ 1,8 y potasio ≈ 5,2; reto 9, potasio ≈ 5,7. Ver U6 para el potasio con los pilares. Alternativa: B; no arregla nada.

**U2 · V2, NT-proBNP.** **Principal: A**, logarítmica con 10 · 25 · 50 · 1000 · 10 000.
- Recalculado: 125 pg/mL cae en v = 0,153; 300 en 0,299; 900 en 0,482; 1800 en 0,628; 5180 en 0,857. Los cortes de la crónica y de la urgencia coinciden con los umbrales de las flechas: «↑» empieza en el 125 y «↑↑» en el 900–1000. Es un buen diseño.
- Edad sola ≈ 120; riñón solo ≈ 270; edad y riñón ≈ 520; FE reducida compensada ≈ 850; descompensada ≈ 3100; fibrilación sola en estado estable ≈ 960.
- Para la IC8b: un campo propio para las cifras significativas (`cifras: 2`), no reutilizar `paso`; el separador de miles de `formatear` solo sale desde 10 000 («3100», «10 000»); en el tope, «≥».
- Alternativa: B (bandas). Se pierde la lección de los cortes por edad.

**U3 · V3, presión capilar pulmonar: otras anclas.**
- **Principal: anclas 3 · 7 · 12 · 22 · 35.**

| | Borrador (3 · 6 · 10 · 20 · 35) | Propuesta (3 · 7 · 12 · 22 · 35) |
| --- | --- | --- |
| Sano (v = 0) | 10 | 12 |
| Corte «húmedo» del perfil (v = 0,15) | 13 | **15** |
| 18 mmHg (catéter) | v = 0,40 | v = 0,30 |
| 25 mmHg (esfuerzo) | v = 0,67 | v = 0,62 |
| Caso 4 (FE reducida compensada) | 19 | 21 |
| Caso 6 (FE conservada) | 21 | 23 |
| Caso 3 (descompensada) | 32 | 32 |
| Caso 16 (con los pilares, «↑» bajo) | 14 | 16 |
| Casos 13 y 15 (sal o edad solas, «=») | 12 | 14 |
| Caso 43 (FE conservada, «Durante») | 30 | 30 |

- Motivo: con ellas, **todo perfil «húmedo» tiene 15 mmHg o más y todo «seco» menos de 15** (comprobado en los 55 casos), que es el límite de lo normal en reposo de la frase ya cotejada de 20543134 («pulmonary capillary wedge pressure [PCWP] <15 mm Hg»). La contradicción de la V3 desaparece en el eje de la congestión, y el 18 del catéter queda como «congestión clara» en mitad del «↑». Un sano con 12 mmHg es normal.
- Lo que cambia: el caso 44 «Durante» pasa de ≈ 15 a ≈ 17 (su lección es que sube más que en el sano, no el corte de 25: sigue valiendo).
- Alternativa: A del borrador (anclas 10 · 20 y una frase en la ficha).

**U4 · [MODELO] V3, índice cardíaco: decir que «frío» no es 2,2.**
- **Principal:** anclas del borrador (1,5 · 2,2 · 3,0 · 5,0 · 8,0) y dos textos:
  - en la ficha del perfil: «El simulador llama «frío» a cualquier gasto por debajo de lo normal. El corte clásico del catéter, 2,2 L/min/m², es mucho más bajo: aquí es la flecha doble.»
  - en la ficha del gasto, lo mismo en una frase.
- Motivo, medido: **22 de los 55 casos** son «fríos» con el gasto entre −0,15 y −0,5, es decir, con ≈ 2,2–2,8 L/min/m²; solo 10 están en 2,2 o menos. Entre ellos la FE conservada estable (caso 6, ≈ 2,7) y el paciente con los pilares (caso 16, ≈ 2,7). Ninguna elección de anclas pone 2,2 en −0,15 sin aplastar la escala. En cuanto la cifra esté en pantalla, «frío, ≈ 2,7» necesita esa frase.
- Alternativa [MODELO, no en la IC8]: mover el corte de perfusión del perfil (`CORTE_PERFIL`) a −0,3 (≈ 2,5). No toca el modelo, pero cambia el perfil de muchos casos, sus textos y sus capturas: sería una fase propia.
- Alternativa C del borrador (no traducir el gasto): se pierde la reserva de la sesión (≈ 6 L/min/m² en el sano), que es bonita.

**U5 · V4, FEVI.** **Principal: A.** Anclas 15 · 30 · 60 · 68 · 75 comprobadas: «=» acaba en 51 %, 40 % cae en v = −0,33 y «↓↓» empieza en 30 %. El caso 16 da 39,6 % (se enseña «≈ 40 %») desde 29,6 %: sube 10 puntos y no pasa de 40. He probado la alternativa B: con el ancla en 31 o 32 la subida deja de ser de 10 puntos; no mejora. Texto de «Qué mirar» como propone el borrador.

**U6 · Potasio con los pilares.**
- **Principal:** anclas compartidas y una aclaración en la ficha del potasio: «Con los pilares el simulador lo deja en 5,0–5,4. En los ensayos del antagonista, la mayoría de los pacientes queda por debajo de 5,0 y solo 1 de cada 9 pasa de 5,5.»
- Motivo: los casos 16, 18, 19, 22 y 30 dan 5,1–5,4. El borrador lo llama «hiperpotasemia leve, que no empeora el pronóstico», y es verdad, pero no es lo habitual: es el precio de compartir anclas (0,5 = 5,5) con un antagonista que sube el potasio a «↑».
- Frases cotejadas: 21073363 (EMPHASIS-HF): «A serum potassium level exceeding 5.5 mmol per liter occurred in 11.8% of patients in the eplerenone group and 7.2% of those in the placebo group (P<0.001).» · 42206478, la que de verdad dice lo de la hiperpotasemia leve (el borrador cita otras dos del mismo resumen): «The lowest risk for all outcomes was observed within the baseline serum potassium range of 4.2-5.0 mmol/L, but even 'mild hyperkalaemia' (5.0-5.5 mmol/L) was not associated with worse outcomes in HFrEF.»
- Alternativa: sin aclaración.

**U7 · V5, NT-proBNP fuera del estado estable.** **Principal: A.** Sin cifra en «Minutos», en «Horas» y en la sesión. He comprobado los tres casos del borrador (caso 1, ≈ 300 a los minutos; caso 28, de ≈ 1900 a ≈ 470 en horas; caso 43, de ≈ 1100 a ≈ 1900 «Durante»): las tres cifras serían falsas. En «Días» sí (caso 2, ≈ 1900). Textos: «tarda horas en subir», «en horas apenas cambia», «no se mide durante la sesión». Alternativa: B; no.

**U8 · [MODELO] V7, VO2 pico.** **Principal: A**, banda sin cifra y el dato del HF-ACTION en la ficha del entrenamiento.
- Medido: la capacidad sube 0,44 con el entrenamiento en la FE reducida (de −0,21 a +0,23). Con cualquier ancla que ponga «muy baja» en 14, eso son ≈ 12 mL/kg/min; en el HF-ACTION la mediana subió 0,4.
- La banda tampoco lo esconde: el paciente entrenado sale «alta» (casos 48, 50 y 54) y el sano sin entrenar, «normal». Por eso T12 pide decirlo en el reto 13, y conviene la misma frase en la aclaración de la banda: «el simulador exagera la subida con el entrenamiento».
- Alternativa [MODELO, no en la IC8]: revisar el peso del músculo sobre la capacidad (383–386) en una fase del ejercicio. La IC7b ya vio que la proporción entre la FE reducida y la conservada es buena; lo que sobra es el tamaño.

**U9 · V6, sodio urinario: el corte tiene fuente.**
- **Principal: B, encontrada.** Bandas de la natremia y, en «Horas» con el asa intravenosa, la aclaración: «tras el diurético, por debajo de 50–70 mmol/L la respuesta es insuficiente».
- Frases cotejadas, dos ensayos: 37640861 (PUSH-AHF): «In the natriuresis-guided arm, natriuresis was determined at set timepoints, prompting treatment intensification if spot urinary sodium levels were <70 mmol l-1.» · 38632053: «Diuretic insufficiency was defined as UNa <50 mmol/L.»
- Con las anclas de la banda (50 en v = 0, 100 en v = 0,5), 70 mmol/L es v = 0,2: un sodio urinario en «=» tras el asa intravenosa es respuesta insuficiente. Los casos 27, 28 y 40 dan +0,82 («muy alto»): responden.
- El documento de la HFA (30600580) se queda sin frase y puede salir de las fuentes de los valores.
- Alternativa: A (pendiente).

**U10 · V8, V9 y V10.** De acuerdo con las tres:
- V8 A: sin cifras en los enunciados. No pasaría después a B: al corregir, la analítica ya las enseña, y «NT-proBNP ≈ 270» en el enunciado del reto 3 quita la pregunta («¿está alto?»).
- V9 A: no traducir las presiones arteriales.
- V10: el mismo texto que en los otros temas.

**U11 · Diuresis y partida en «Horas».** Diuresis como en la natremia (solo la palabra en «Horas»). Propongo además `conPartida` para la presión capilar, la natremia y el potasio en «Horas»: en el reto 10 se leería «≈ 25 → ≈ 18 mmHg», que es la pista 1 hecha cifra. Alternativa: solo el valor final.

### 4.2 Fuentes de los valores

Las 25 frases distintas están en PubMed y dicen lo que se les atribuye.

**U12 · Calidad de cuatro fuentes.**
- 10190514 (cortes 18 y 2,2): es un estudio de ecografía que enumera los subgrupos de Forrester, no el trabajo original. La frase es literal y completa. **Principal:** vale, dicho así en `fuentes.md` («los cita»). Alternativa: buscar el original en la IC8b; no lo he encontrado con resumen.
- 12724481 (índice ≤ 2,2): es un criterio de inclusión. Vale como segunda cita del mismo corte.
- 36543554 (125 pg/mL): estudio de precisión diagnóstica que nombra el umbral de la ESC. Vale.
- 12225726 (edad): BNP, no NT-proBNP. De apoyo; delante, 41143903.

**U13 · La tabla caso a caso como test.** De acuerdo. Dos precisiones:
- la fila del caso 44 es «Durante» (su segunda expectativa); la primera es el reposo (≈ 110 pg/mL, 60 %, 12 mmHg, 3,0). Que el test diga qué expectativa usa en cada fila;
- con U3, la columna de la presión capilar cambia entera (valores en la tabla de U3 para los casos que importan).

**U14 · Nota fija de los valores.** Como en la natremia (U11 de su revisión): una línea bajo la analítica, «Cifras orientativas: sirven para situar el cuadro, no para decidir sobre un paciente». Aquí importa más: el 18, el 2,2, el 125 y el 5,5 son cortes con los que se decide.

## 5. Los dos hallazgos del borrador (4.3)

Confirmados leyendo el código:

- **La partida.** `entradasDelReto` (`src/motor/reto.ts`) devuelve `r.partida ?? r.profesor?.partida ?? 'cronica'`, y en este tema la interfaz usa `PARTIDA_POR_DEFECTO` = aguda (`textosTema.horas.porDefecto`, `src/app/main.ts`). Un reto del tema en «Horas» sin `partida` calcularía sus claves con la crónica. Arreglo: `entradasDelReto(r, partidaPorDefecto)` y el test del tema (P2).
- **El momento.** `entradasDelReto` pone `r.profesor?.momento ?? 'antes'`: falta `r.momento`. Y la nota «Estás mirando otra escala…» (`main.ts`, hacia la línea 1685) no sabe del momento. En el reto 12 la pista 1 manda pasar a «Antes»: sin esa nota, las claves dejan de coincidir con la pantalla sin explicación. Texto propuesto por el borrador, bien: «Estás mirando otro momento de la sesión: las claves son las de «Durante»».

Uno más, pequeño: las interacciones con ruedas «solo en Horas» (I4 con el asa intravenosa, I5) necesitan `escalas: ['horas']`; si no, saltan con la rueda girada e inactiva en otra escala.

## 6. Fuentes nuevas

Cotejadas el 27 nov 2026 con E-utilities y la normalización de `scripts/cotejo.ts`: la frase está literalmente en el resumen.

| PMID | Artículo | Frase literal | Para qué |
| --- | --- | --- | --- |
| [19717851](https://pubmed.ncbi.nlm.nih.gov/19717851/) | Jondeau G, et al. B-CONVINCED. Eur Heart J. 2009 | «In conclusion, during ADHF, continuation of beta-blocker therapy is not associated with delayed or lesser improvement, but with a higher rate of chronic prescription of beta-blocker therapy after 3 months, the benefit of which is well established.» | T21, I6 |
| [22281246](https://pubmed.ncbi.nlm.nih.gov/22281246/) | Effects of vasodilation in heart failure with preserved or reduced ejection fraction. J Am Coll Cardiol. 2012 | Las dos de T23 | T23, I7 |
| [37640861](https://pubmed.ncbi.nlm.nih.gov/37640861/) | Ter Maaten JM, et al. Natriuresis-guided diuretic therapy in acute heart failure (PUSH-AHF). Nat Med. 2023 | «…prompting treatment intensification if spot urinary sodium levels were <70 mmol l-1.» (entera en U9) | U9 |
| [38632053](https://pubmed.ncbi.nlm.nih.gov/38632053/) | Spot urinary sodium-guided titration of intravenous diuretic therapy in acute heart failure: a pilot randomized controlled trial. Eur Heart J Qual Care Clin Outcomes. 2025 | «Diuretic insufficiency was defined as UNa <50 mmol/L.» | U9 |
| [21073363](https://pubmed.ncbi.nlm.nih.gov/21073363/) | Eplerenone in patients with systolic heart failure and mild symptoms (EMPHASIS-HF). N Engl J Med. 2011 | La de U6 | U6 |
| 42206478 (ya en los valores) | Ono R, et al. Eur Heart J. 2026 | «…but even 'mild hyperkalaemia' (5.0-5.5 mmol/L) was not associated with worse outcomes in HFrEF.» (entera en U6) | U6 |
| 36069129 (ya en la bibliografía) | The hemodynamic effect of simulated atrial fibrillation on left ventricular function. J Cardiovasc Electrophysiol. 2022 | La de T15 | Notas 5, 6 y 8 |
| 14610160 (ya en la propuesta) | VALIANT. N Engl J Med. 2003 | «The valsartan-and-captopril group had the most drug-related adverse events.» | T19, I3 |
| 35381194 (ya en la propuesta) | SODIUM-HF. Lancet. 2022 | «a low sodium diet of less than 100 mmol (ie, <1500 mg/day)» | T14, nota 2 |

Solo he copiado título, revista y año (y el primer autor donde lo he leído). La cita completa se toma de PubMed al añadirlas a la bibliografía, y manda `npm run cotejar`. En la frase de 42206478 las comillas simples son del resumen: la normalización las acepta.

Los 10 artículos nuevos de la propuesta y los 14 de los valores existen y son los que se citan.

## 7. Lo que decide Edu

| # | Decisión | Principal |
| --- | --- | --- |
| T1 | P1, P2, P4, P5 | `Reto.momento`; la partida la declara el reto y, si no, la del tema; el reto 11 con tres causas; nivel `'ejercicio'` |
| T2 | P6: la lista | 13 retos: entra R2 (estenosis aórtica) y sale el 5 |
| T3 | Regla: el enunciado no nombra el tipo de insuficiencia si es la respuesta | Sí (retos 6, 7, 8, 11, 12 y 13) |
| T4 | Regla: sin números de caso ni valores del modelo en los textos | Sí; y la tensión del reto 1 |
| T5–T12 | Retoques de los retos 4, 7, 8, 10, 12 y 13 | Los de 1.3 (P3 A con el enunciado nuevo; nitroglicerina 0,7; el 12 dice quién es; el 13 con la presión de llenado como clave) |
| T13 | Test de los retos | El del borrador con cuatro ajustes |
| T14–T18 | P7: notas | Las nueve; texto nuevo en la 2, la 6 y la 9; frase del mecanismo en la 5, la 6 y la 8 |
| T19 | P8: IECA con ARA-II | Precaución; el texto dice que el simulador enseña lo contrario |
| T20, T21 | I4, I5 e I6 | Entran; la I4 dice su límite en «Horas»; la I6 añade «si ya lo tomaba, se mantiene» |
| T22 | P10: cambiar el modelo | No en la IC8 |
| T23 | I7: nitroglicerina en la FE conservada | Entra como «nota» |
| T24–T27 | P9 y el resto | I3–I6 (e I7); sin interacción del potasio; nada antes de corregir |
| U1, U2 | V1, V2 | Anclas compartidas; NT-proBNP logarítmico |
| **U3** | V3: presión capilar | **Anclas 3 · 7 · 12 · 22 · 35** («húmedo» desde 15 mmHg) |
| **U4** | V3: índice cardíaco | Anclas del borrador y la frase «frío no es 2,2» en las dos fichas |
| U5 | V4: FEVI del caso 16 | Dejarlo y decirlo |
| U6 | Potasio con los pilares | Aclaración en la ficha, con dos frases |
| U7 | V5: NT-proBNP en minutos, horas y sesión | Sin cifra |
| U8 | V7: VO2 pico | Banda; el límite, dicho |
| U9 | V6: sodio urinario tras el diurético | Corte 50–70 mmol/L, con dos frases |
| U10, U11 | V8, V9, V10 y «Horas» | Sin cifras en los enunciados; sin presiones arteriales; partida y final en «Horas» |
| U12–U14 | Fuentes, test y nota fija | Los de 4.2 |

Respuesta corta a las preguntas: **P1 A · P2 A y B · P3 A (con T7) · P4 A · P5 A · P6 trece, con R2 por el 5 · P7 las nueve (con T14–T17) · P8 A (con T19) · P9 todas, más la I7 · P10 A.** **V1 A · V2 A · V3 A con otras anclas para la presión capilar · V4 A · V5 A · V6 B (encontrada) · V7 A · V8 A · V9 A · V10 como en los otros temas.**

## 8. Orden de aplicación para la IC8b y lo que necesita el motor y la interfaz

Requisito duro, como en el borrador: las cuatro instantáneas pasan sin regenerar y los tests de los casos 41–55 no cambian. Nada de esta revisión toca relaciones, intensidades, parámetros ni los avisos que ya existen.

1. **Motor y tipos, primero y solos, con sus tests** (`src/motor/`):
   - `Reto.momento` y `entradasDelReto(r, partidaPorDefecto)` con `r.momento ?? r.profesor?.momento ?? 'antes'`; `Reto.nivel` con `'ejercicio'`. Un caso nuevo en `tests/retos-enlace.test.ts` (el reto del profesor conserva su momento y su partida).
   - `ValorOrientativo.interpolacion: 'log'` y `cifras`; texto en lugar de la cifra por escala y por momento (U7): hoy existen `bandasHoras` y `enSesionFuerza`; hace falta lo mismo para «minutos», «horas» y la sesión en un valor en modo número.
   - Comprobar que la hipertensión y la natremia salen idénticas (sus tests de retos, notas y valores).
2. **Bibliografía común:** los 10 artículos de la propuesta, los 14 de los valores y los 4 nuevos de esta revisión (19717851, 22281246 si se aprueba T23, 37640861, 38632053, 21073363); fuera el 30600580 de los valores si no se usa. `npm run cotejar -- insuficiencia-cardiaca`.
3. **Valores** (`valores.ts` del tema): con las anclas de U3, las aclaraciones de U4, U6, U8 y U9 y la nota fija (U14). Test de valores con la tabla caso a caso recalculada (U13) y los cortes (125 ↔ 0,15; 15 mmHg ↔ 0,15; 5,5 ↔ 0,5; 40 % ↔ −0,33).
4. **Notas e interacciones** (`avisos.notas`, `avisos.interacciones`): con los textos de T14–T23; `escalas: ['horas']` en la I5, la I6 y la I7; la I4 sin saltar por el asa intravenosa fuera de «Horas». Tests: cada nota con su pareja y no con una causa sola; 260 caracteres; los valores de la tabla 3.2; la I3 con lo que de verdad hace el modelo (T19).
5. **Retos** (`retos.ts` del tema): los 13 con T2–T12. Test del tema con T13.
6. **Interfaz** (`src/app/main.ts`): la nota del momento (hallazgo 2); la presión de llenado, el gasto y la capacidad traducidos en sus fichas y en la ficha del perfil (hoy solo se traduce el panel); `conPartida` en «Horas» (U11). Ningún aviso antes de corregir.
7. **Documentos generados y capturas:** `retos.md`, `notas-interaccion.md`, `fuentes.md`, `revision-fichas.md`; capturas como pide el borrador, y además el reto 12 en «Antes» con la nota del momento, la ficha del perfil con las cifras y un caso «frío» con ≈ 2,7 L/min/m² (U4).

**Sesiones:**
- **IC8b (programación): sesión nueva con Opus 5.5**, con los dos borradores y esta revisión. El paso 1 conviene hacerlo y subirlo antes que los datos.
- **IC8c (textos tal como quedan en la interfaz): otra sesión con Fable 5.2.** Todos los textos de aquí (retos, notas, I3–I7, aclaraciones de los valores) son provisionales hasta entonces; en particular los de T11 y T12, que cuentan un límite del simulador dentro de un reto.
- Los retoques pequeños de interfaz que salgan de las capturas pueden ir con Sonnet 5.5.
- Las tres observaciones [MODELO] (T22, U4 alternativa, U8 alternativa) no son de la IC8: si Edu las quiere, una fase aparte con su recalibración y su revisión.
