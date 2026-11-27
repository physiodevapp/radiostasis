# Insuficiencia cardíaca — Fase IC1: alcance y modelo fisiológico (v0.2)

**v0.2 · Aprobada por Edu el 27 nov 2026 con las opciones principales de la revisión de Fable (C1–C44).** Al día con la IC3c (revisión de la calibración, G1–G24 de `docs/insuficiencia-cardiaca/revision-ic3-fable.md`): relaciones 344 y 345, umbral 0,25 en las 329–331 y las flechas de G11 y G14–G20.

27 nov 2026 · v0.1: propuesta de Opus 5.5 · 27 nov 2026 · **v0.2**: integra la revisión de Fable 5.2 (`docs/insuficiencia-cardiaca/revision-ic1-fable.md`). Edu pidió completar el tema siguiendo las recomendaciones sin consultarle cada paso: se aplican las opciones principales de C1–C44 (ver «Decisiones de Edu»). **No hay código**: este documento es la entrada de las fases IC2 e IC3. Sigue la estructura de `docs/natremia/propuesta-modelo.md`.

## Resumen

El tercer tema del motor enseña **por qué falla el corazón como bomba y por qué el cuerpo, al intentar compensarlo, acaba empeorándolo**. Lo que los otros dos temas no podían enseñar es la bomba misma: **precarga, poscarga, contractilidad y Frank-Starling**, y la diferencia entre **un corazón que no se contrae** (fracción de eyección reducida) y **uno que no se llena** (fracción de eyección conservada). Encima va la respuesta neurohormonal (simpático, renina-angiotensina-aldosterona, ADH y péptidos natriuréticos), que primero sostiene el gasto y después remodela el ventrículo. Las salidas separan las dos caras de la clínica: la **congestión** (presión de llenado, pulmonar y sistémica) y el **bajo gasto**.

Modelo: **7 ruedas de causa, 21 mecanismos, 10 salidas y 6 valores de analítica propios** (con la diuresis, 7 en el panel), unidos por **101 relaciones** (56 reutilizadas de la biblioteca común y 45 nuevas, 301–345; la 344 y la 345, de la IC3c), y **15 casos** con sus resultados esperados (12 de enseñanza y 3 de control), que serán la batería de tests.

Todo lo que entra viene de PubMed. Las relaciones reutilizadas conservan sus PMID y frases ya cotejadas (`docs/fuentes.md`, `docs/natremia/fuentes.md`); las 8 con asterisco llevan frase propia del tema. Las nuevas llevan PMID comprobados y una frase literal del resumen, **cotejada con un script contra E-utilities el 27 nov 2026** con la normalización de `scripts/cotejo.ts`: 74 frases en el resumen y 1 (la de la 56\*, ya en la bibliografía) en el texto completo de PubMed Central. La revisión de Fable 5.2 repitió el cotejo el mismo día (73 frases literales en el resumen y la de la 56\* en el texto completo) y añadió 16 artículos y 27 frases, todas literales en el resumen. **No hay ninguna relación sin frase**; quedan dos con respaldo solo o sobre todo en animales (316 y 319): ver «Respaldo débil».

**Requisito duro para todas las fases:** la hipertensión y la natremia no cambian. Todo lo nuevo va en archivos nuevos de la biblioteca (`src/fisiologia/corazon.ts`) y no se toca ninguna relación existente: las instantáneas (`tests/instantanea.test.ts` y `tests/instantanea-natremia.test.ts`) tienen que seguir pasando sin regenerarse.

### Cambios de la v0.2

| Cambio | Qué | Motivo (revisión de Fable 5.2) |
| --- | --- | --- |
| Nueva 340 | Resistencia vascular periférica → Volumen circulante efectivo (+) | Con un solo sensor que solo ve el gasto, la presión quedaba sin control y la hipertensión sola retenía sodio (C1) |
| Nueva 341 y regla del obstáculo al llenado | Frecuencia cardíaca → Presión de llenado (+, umbral 0,3); 339 fuerte | Lo que dificulta el llenado bajaba la presión de llenado en vez de subirla (C3) |
| Nueva 342 | Simpático → Precarga (+): venoconstricción | La congestión también es redistribución, sin ganar líquido (C6) |
| Nuevo modulador 343 | Contractilidad ⊗ 312 (−) | Desajuste de poscarga: en el corazón que falla la poscarga resta más gasto (C7) |
| Remodelado y rigidez | 329–331 solo por encima de 0; los dos nodos de 0 a 1 | Salían negativos con la renina y el simpático frenados (C4) |
| Péptidos | 333 débil y 334 a 0,15; no pueden vaciar el sodio | La natriuresis dejaba el volumen extracelular por debajo de lo normal (C5) |
| Escala | 303 y 305 en minutos | La carga existe desde el principio; lo que tarda es la rigidez (C8) |
| Intensidades de partida | 55 fuerte, 316 débil, 321 a 0,9; riñón y agua, las calibradas de la natremia; 77\* sin umbral | El corazón dañado no perdía gasto en ninguna escala (C2, C12, C23) |
| Regla del estado estable | En equilibrio, neurohormonas casi en reposo; activación firme en «días» y en los casos que no equilibran | El acumulador de sodio obliga a ello (C9) |
| Flechas esperadas | Casos 1, 3, 6, 7, 8, 9, 10, 12 y 15; perfil esperado de los casos 1, 3, 4, 11, 13 y 14 | C29–C32, C41 |
| Fuentes | 313 y 64\* dejan de ser indirectas; 321 con fuentes en humanos; 16 artículos nuevos | C13–C22, C26–C28 |
| Textos | Frank-Starling: se agota la reserva de precarga, no el mecanismo; errores frecuentes IC-E13 e IC-E14; notas de los casos 6 y 7 | C15, C33–C35, C39 |
| Indicador y vista | Perfil hemodinámico definido como función de dos valores; precisiones para el dibujo | C42, C43 |
| Numeración | 301–349 modelo, 350–369 tratamientos, 370–389 ejercicio, 390–399 reserva | El bloque 301–339 estaba lleno (C25) |
| Parámetros | Propios del tema, partiendo de los de la natremia | Los bucles oscilan (C10) |

## Alcance

### Qué entra en la primera versión

| Bloque | Contenido |
| --- | --- |
| La bomba | Precarga (volumen al final de la diástole), poscarga, contractilidad y frecuencia; Frank-Starling y cómo se agota en el corazón que falla; gasto cardíaco = frecuencia × volumen sistólico |
| Dos tipos de insuficiencia | Fracción de eyección reducida (no se contrae: daño del miocardio, ventrículo dilatado) frente a conservada (no se llena: ventrículo rígido por hipertensión, estenosis aórtica o edad). FEVI en la analítica con los cortes de la definición universal (≤ 40 %, 41–49 %, ≥ 50 %; PMID 33605000) |
| Respuesta neurohormonal | Simpático, renina-angiotensina-aldosterona y ADH, que sostienen el gasto y la presión (minutos y días) y en estado estable remodelan el ventrículo; péptidos natriuréticos como contrapeso |
| Congestión frente a bajo gasto | Presión de llenado izquierda (congestión pulmonar, disnea), presión venosa sistémica (edemas, ingurgitación yugular, congestión renal) y gasto cardíaco; los cuatro perfiles clínicos «seco o húmedo» y «caliente o frío» (PMID 12767667) |
| Riñón y analítica | Retención de sodio y agua por llenado arterial insuficiente (Schrier), hiponatremia dilucional, creatinina por bajo gasto y por congestión venosa, potasio, NT-proBNP y sus trampas (enfermedad renal, fibrilación auricular) |
| Causas | Daño del miocardio (infarto, miocardiopatía dilatada), hipertensión mantenida, estenosis aórtica, fibrilación auricular rápida, sal (descompensación), edad y enfermedad renal |

### Qué queda para fases posteriores (se tiene en cuenta ya en el modelo)

| Fase | Contenido | Qué se deja preparado en IC1 |
| --- | --- | --- |
| IC6 · Tratamientos | IECA, ARA-II, **ARNI** (sacubitrilo-valsartán), **betabloqueante** (empeora en minutos, protege en estado estable), **antagonista de mineralocorticoides**, **iSGLT2**, **diurético de asa** (y tiazida como bloqueo secuencial). Escala **«Horas»** para la descompensación aguda tratada con diurético intravenoso, con partida aguda («Días») o crónica (estado estable), como en la natremia. Abandono del tratamiento como lección (ver P7). El perfil «seco y frío» llega aquí, con el diurético de más (C38) | Reutilizables tal cual: 84 y 85 (asa), 82 y 83 (tiazida), 87 (IECA), 88 (ARA-II), 89 (betabloqueante), 91 (espironolactona). El remodelado sale de la angiotensina II, la actividad mineralocorticoide y el simpático (329–331): el IECA (87) y la espironolactona (91) ya lo frenan **sin tocar nada**, porque cortan el origen; el ARA-II y el betabloqueante necesitan bloqueos nuevos de la 329 y la 331 (números 350–369), **sin cambiar las listas de la 88 ni de la 89**. Candidatos comprobados (título y año): 34447992 y 37622666 (guía ESC 2021 y su actualización de 2023), 25176015 (PARADIGM-HF), 31535829 (DAPA-HF), 32865377 (EMPEROR-Reduced), 10471456 (RALES), 10023943 (CIBIS-II), 10376614 (MERIT-HF), 30600580 (diuréticos en la congestión, posición de la HFA-ESC) |
| IC7 · Ejercicio | Sesión aeróbica en la insuficiencia cardíaca (gasto que no sube lo suficiente, presión de llenado que sube con el esfuerzo en la FE conservada, frecuencia limitada con betabloqueante), **rehabilitación cardíaca** (capacidad funcional, VO₂ pico, adaptaciones periféricas del músculo), disnea de esfuerzo | Reutilizables: 94–99 (sesión aeróbica, `momento: 'durante'`) y 107–111 y 116 (entrenamiento aeróbico). Nodo nuevo previsto: «Capacidad funcional (VO₂ pico)». Números 370–389. Candidatos comprobados: 19351941 (HF-ACTION), 30695817 (Cochrane, rehabilitación basada en ejercicio), 24975908 y 28870770 (fisiología del ejercicio y mejora del VO₂ pico en FE reducida y conservada), 36917048 (presión auricular con el esfuerzo en la FE conservada, frase ya cotejada) |
| IC8 · Uso docente | Retos, notas de interacción (también de los tratamientos), valores orientativos (NT-proBNP en pg/mL con los cortes de la aguda y la crónica, FEVI en %, natremia, creatinina, potasio) | Candidato comprobado: 31222929 (guía práctica de los péptidos natriuréticos de la HFA-ESC) |
| Fuera | Insuficiencia mitral e insuficiencia de alto gasto (anemia, hipertiroidismo); shock cardiogénico como tal; miocardiopatía hipertrófica y amiloidosis como causas propias; obesidad (péptidos bajos); trasplante y dispositivos | Ver «Límites conocidos» |

## Esquema: qué cambia respecto a la hipertensión y la natremia

| Concepto | Hipertensión | Natremia | Insuficiencia cardíaca |
| --- | --- | --- | --- |
| Volumen | Volemia (un acumulador) | Agua y sodio corporal (dos acumuladores), volumen extracelular, volumen circulante efectivo | **Los de la natremia**: así se ven a la vez los edemas (extracelular alto) y la hiponatremia dilucional (agua frente a sodio) |
| Gasto cardíaco | Frecuencia, contractilidad y volemia (Frank-Starling) | No existe | Frecuencia, contractilidad, **precarga** y **poscarga**; Frank-Starling **modulado por la contractilidad** (se aplana en el corazón que falla) |
| Lo que «ven» los barorreceptores y el riñón | La PAM y la volemia | El volumen circulante efectivo, que sale del extracelular | El volumen circulante efectivo, que **sale del gasto cardíaco** (322) **y de la resistencia** (340): el líquido de más solo llena las arterias si el corazón lo bombea, y la vasoconstricción ayuda a mantenerlas llenas |
| Presión arterial | Salida principal | No existe | Se conserva (PAS, PAD, PAM) como salida; la PAM es la poscarga |
| Daño a largo plazo | Rigidez arterial y placa | Osmolitos cerebrales | **Remodelado** del ventrículo (dilatación y fibrosis), de estado estable |

### La bomba, en el modelo

- **Precarga** (mecanismo): el volumen del ventrículo al final de la diástole (PMID 9822173). Sube con el volumen extracelular (el retorno venoso depende del volumen vascular, 315), con la venoconstricción del simpático, que pasa sangre al tórax sin que se gane líquido (342), con la dilatación del remodelado (327) y cuando el ventrículo se vacía peor (316). Baja con un ventrículo rígido que se llena menos (317), con la pérdida de la contracción auricular de la fibrilación (309) y con la taquicardia, que acorta la diástole (320).
- **Presión de llenado** (salida): la presión con la que el ventrículo izquierdo recibe ese volumen; es la de la aurícula izquierda y los capilares pulmonares. Sube con la precarga (319) y, mucho más, con lo que estorba el llenado: la rigidez (318), la fibrilación auricular (339) y la taquicardia (341). Es la **congestión pulmonar**: «hemodinámica» días antes de que haya síntomas (PMID 17113398).
- **Gasto cardíaco**: frecuencia (54), contractilidad (55), precarga (56\*, Frank-Starling) y poscarga (312, en contra). La 321 modula la 56\*: con la contractilidad baja la curva es más baja y más plana, y más precarga apenas da más gasto (PMID 128034; 16624328, en perros). La 343 modula la 312: con la contractilidad baja, la poscarga resta más gasto (desajuste de poscarga, PMID 128034).
- **FEVI** (analítica): sube con la contractilidad (314) y baja algo con la poscarga (313). No depende de la rigidez: por eso el ventrículo rígido tiene presión alta y FEVI normal.

### Cinco reglas del modelo

**El volumen llena las arterias a través del corazón.** En este tema no se importa la 214 (Volumen extracelular → Volumen circulante efectivo). El líquido de más sube la precarga; si el corazón responde (Frank-Starling), sube el gasto y se llenan las arterias (322); si no responde, el líquido se queda como presión de llenado y edemas. Es la idea de Schrier (PMID 2193561, 26239456) dicha como camino del modelo: en el corazón sano, la sal se excreta porque el gasto sube; en el que falla, se retiene aunque sobre líquido. Las arterias se quedan poco llenas por menos gasto **o por menos resistencia** (PMID 9834976): por eso el volumen circulante efectivo sale también de la resistencia (340). Así la vasoconstricción compensa (sostiene el llenado arterial y la presión), la presión no queda sin control y la hipertensión sola no retiene sodio.

**Regla del estado estable.** Como en la natremia, el sodio y el agua solo dejan de subir cuando la reabsorción de sodio vuelve a su tono normal, y eso fija el volumen circulante efectivo cerca de lo normal. En la insuficiencia cardíaca se llega ahí de dos maneras: el corazón recupera el gasto con más precarga (**compensación de Frank-Starling, a costa de la congestión**), o los péptidos natriuréticos contrarrestan en parte a la renina-angiotensina-aldosterona (PMID 29344085). Tres consecuencias (C9):

- **En un caso que equilibra, las neurohormonas están casi en reposo**: gasto «= o ↓» y simpático, renina y aldosterona «= o ↑». La activación firme se ve en «días» y en los casos que no equilibran.
- **Si ninguna de las dos maneras basta, no hay equilibrio**: es la **insuficiencia descompensada**, las neurohormonas siguen altas y el tope del acumulador es parte de la lección (caso 3). El caso 11 llega al tope del sodio por la sal, con la renina frenada. Por eso el remodelado por neurohormonas (329–331) solo progresa en la descompensada; en la compensada sale del daño (302).
- **Hay un salto** entre compensada y descompensada: la rueda «Daño del miocardio» equilibra con holgura hasta 0,5 y llega al tope desde 0,6; el salto está donde la precarga satura y la curva de Frank-Starling ya no da más (G23 de la revisión de la IC3; el objetivo de 0,6 y 0,7–0,8 de la v0.2 no cabía sin romper la C5).

**Obstáculo al llenado.** Todo lo que dificulta el llenado baja la precarga y sube la presión de llenado: queda menos volumen en el ventrículo y más presión en la aurícula. Cada relación «X → Precarga (−)» por obstáculo lleva su pareja «X → Presión de llenado (+)», mayor que lo que le resta la 319: rigidez (317 y 318), fibrilación auricular (309 y 339) y taquicardia (320 y 341) (C3).

**Compensa y después daña** (PMID 27708278). Cada escala enseña una etapa: **minutos**, la hemodinámica inmediata (cae el gasto, sube el simpático, sube la presión de llenado; el volumen aún no cambia); **días**, la retención de sodio y agua (sube el volumen, la precarga y la congestión; el gasto se recupera en parte); **estado estable**, el remodelado (329–331), que baja la contractilidad y cierra el círculo vicioso (PMID 22108726).

**Topes.** Una causa a tope no debe meter en un acumulador más flujo del que el cuerpo compensa, salvo donde el tope es la lección (insuficiencia grave descompensada). Los péptidos natriuréticos frenan la retención, no vacían al paciente: ningún caso sin sal baja queda con el volumen extracelular ↓ (C5). Se usa `fueraDeRango.casos: 'declarados'`, como en la natremia: cada caso declara sus topes y un tope no declarado es un defecto de calibración.

## Nodos

### Causas: 7 ruedas

| Id | Rueda | Rango y extremos | Frecuencia | Reutilizada |
| --- | --- | --- | --- | --- |
| C1 | Daño del miocardio (infarto, miocardiopatía dilatada) | 0 → +1 | Común | Nueva (`danoMiocardio`) |
| C2 | Hipertensión mantenida | 0 → +1 | Común | Nueva (`hipertensionCronica`): en este tema es una causa, no una salida |
| C3 | Estenosis aórtica | 0 → +1 | Común en mayores (3 % por encima de los 65 años, PMID 26926974) | Nueva (`estenosisAortica`) |
| C4 | Fibrilación auricular rápida | 0 → +1 | Común | Nueva (`fibrilacionAuricular`) |
| C5 | Ingesta de sal | −1 baja → +1 alta | Común | Sí (`sal`), tal cual |
| C6 | Edad | 0 joven → +1 mayor | Común | Sí (`edad`) |
| C7 | Enfermedad renal | 0 → +1 | Común | Sí (`caidaFiltracion`, con nombre y explicación del tema) |

C1 junta el infarto y la miocardiopatía dilatada porque en el modelo hacen lo mismo: menos contractilidad y remodelado. La ficha dedica una línea a cada una (el infarto es la causa más frecuente de FE reducida, PMID 22108726; la miocardiopatía dilatada puede ser genética o adquirida —alcohol, quimioterapia, miocarditis, taquicardias—, PMID 37716772). Ver P1.

C2 es la hipertensión como «resistencia alta mantenida» (303): este tema no explica por qué sube la presión, eso lo hace el primer tema. Se nombra «Hipertensión mantenida» para no confundirla con la salida «presión arterial».

El **abandono del tratamiento** y las **transgresiones** distintas de la sal no son ruedas de causa: el primero es quitar fármacos (fase IC6, ver P7).

### Mecanismos: 21 ruedas que se mueven solas

| Id | Rueda | Reutilizado |
| --- | --- | --- |
| M1 | Contractilidad | Sí (`contractilidad`) |
| M2 | Frecuencia cardíaca | Sí (`fc`) |
| M3 | Precarga (volumen al final de la diástole) | **Nuevo** (`precarga`) |
| M4 | Poscarga | **Nuevo** (`poscarga`): la tensión de la pared al expulsar; se sigue con la presión arterial (PMID 9822173) y la sube la estenosis aórtica |
| M5 | Rigidez del ventrículo (función diastólica) | **Nuevo** (`rigidezVentricular`), de 0 a 1. No es la rigidez arterial (`rigidez`) del primer tema |
| M6 | Remodelado del ventrículo (dilatación y fibrosis) | **Nuevo** (`remodelado`), de 0 a 1: solo se mueve en estado estable y nunca baja de lo normal (C4) |
| M7 | Péptidos natriuréticos (BNP y ANP) | **Nuevo** (`peptidos`) |
| M8 | Actividad simpática | Sí |
| M9 | Renina | Sí |
| M10 | Angiotensina II | Sí |
| M11 | Aldosterona | Sí |
| M12 | Actividad mineralocorticoide | Sí |
| M13 | ADH (vasopresina) | Sí |
| M14 | Sed | Sí |
| M15 | Osmolaridad plasmática | Sí (con las entradas de la natremia: 210) |
| M16 | Volumen circulante efectivo | Sí (`vce`, de la natremia), con entradas propias: el gasto cardíaco y la resistencia |
| M17 | Perfusión renal | Sí |
| M18 | TFG | Sí |
| M19 | Reabsorción tubular de Na | Sí |
| M20 | Reabsorción de agua | Sí |
| M21 | Diuresis | Sí (también en la analítica) |

Quedan fuera la rigidez arterial y la placa (hipertensión) y los osmolitos cerebrales (natremia). Son muchos mecanismos: la vista los agrupa (bomba, neurohormonas, riñón y agua; ver IC4).

### Salidas: 10 indicadores

| Id | Indicador | Cálculo | Qué lo determina | Reutilizado |
| --- | --- | --- | --- | --- |
| S1 | Agua corporal total | Acumulador | Sed menos diuresis | Sí (`agua`) |
| S2 | Sodio corporal | Acumulador | Sal menos natriuresis | Sí (`sodio`) |
| S3 | Volumen extracelular (edemas) | Suma | Sodio (212) y algo el agua (213) | Sí (`vec`) |
| S4 | Gasto cardíaco | Suma | Frecuencia, contractilidad, precarga (modulada) y poscarga | Sí (`gc`) |
| S5 | Presión de llenado izquierda (congestión pulmonar) | Suma | Precarga, rigidez, fibrilación auricular, frecuencia | **Nueva** (`presionLlenado`) |
| S6 | Presión venosa (congestión sistémica) | Suma | Presión de llenado izquierda (a través del pulmón y el ventrículo derecho) y volumen extracelular | **Nueva** (`presionVenosa`) |
| S7 | Resistencia vascular periférica | Suma | Simpático, angiotensina II, ADH, péptidos (en contra), hipertensión mantenida | Sí (`rvp`) |
| S8–S10 | PAS, PAD y PAM | Suma y derivada | Gasto y resistencia (57–60) | Sí |

El **indicador principal** que se propone es el **perfil hemodinámico**: un plano con la congestión (presión de llenado) en un eje y la perfusión (gasto cardíaco) en el otro, con los cuatro perfiles de Nohria y Stevenson: «seco y caliente», «húmedo y caliente», «húmedo y frío», «seco y frío» (PMID 12767667, frase cotejada). Enseña de un vistazo «congestión frente a bajo gasto». Ver P6.

**Cómo se calcula (C42).** Es de interfaz y no toca el motor: una función pura del tema, con test. **Húmedo** si la presión de llenado está en ↑ o más (≥ 0,15); **frío** si el gasto cardíaco está en ↓ o menos (≤ −0,15). El plano es continuo (un punto que se mueve) y la etiqueta sale del cuadrante. La presión venosa y el volumen extracelular se enseñan aparte (edemas). En la clínica el perfil se estima con la exploración, no con un catéter: la ficha lo dice. «Seco y frío»: con la sal muy baja (falta de volumen) y, en la IC6, con el diurético de más (G24).

### Analítica: 7 valores

| Id | Valor | Qué lo mueve | Propio o reflejo |
| --- | --- | --- | --- |
| A1 | NT-proBNP | Péptidos (336) y, en contra, la TFG (337: se elimina sobre todo por el riñón) | **Nodo nuevo** (`ntprobnp`): separado de la hormona para que la enfermedad renal lo suba sin insuficiencia cardíaca |
| A2 | FEVI | Contractilidad (314) y poscarga (313) | **Nodo nuevo** (`fevi`) |
| A3 | Natremia | Sodio menos agua (207, 208) | Reutilizado |
| A4 | Creatinina | TFG por debajo de −0,3 (45) | Reutilizado |
| A5 | Potasio | Actividad mineralocorticoide (37, 81) y TFG (66) | Reutilizado; importa en IC6 (IECA, ARA-II, antagonista de mineralocorticoides) |
| A6 | Sodio urinario | Reabsorción de Na (225) y de agua (230) | Reutilizado (`sodioU`); sirve en IC6 para la respuesta al diurético (PMID 30600580). En IC1 no entra en los tests |
| A7 | Diuresis | M21 | Mecanismo |

## Relaciones

Escalas, intensidades y umbrales como en los otros temas: débil 0,3 · moderada 0,6 · fuerte 1,0; minutos · días · estado estable (y «Horas» en IC6). **Las nuevas se numeran desde la 301.** Las reutilizadas conservan número, signo, PMID y frase; las marcadas con \* cambian de origen o de destino respecto al primer tema que las usó y llevan explicación y frase propias de este tema (`Modelo.frases`). Las intensidades son de partida: se ajustan en la calibración (IC3) y se informa a Edu en una tabla. Tiempos y umbrales, por tema, como siempre. **Las reutilizadas del riñón, el agua y el sodio parten de las intensidades ya calibradas de la natremia; las de la bomba y los vasos (51–60, 12, 27 y 53), de la biblioteca (C12).**

### Causas

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 301 | Daño del miocardio → Contractilidad | − | Fuerte | Minutos | 22108726, 37716772 | Menos músculo que se contrae, o músculo que se contrae mal: es la FE reducida |
| 302 | Daño del miocardio → Remodelado | + | Moderada | Estable | 22108726 | Tras el infarto, el ventrículo cambia de forma y se dilata: círculo vicioso de dilatación, más tensión de la pared y más dilatación |
| 303 | Hipertensión mantenida → Resistencia vascular periférica | + | Fuerte | **Minutos** | 15607629, 1791878 | La hipertensión esencial es sobre todo una resistencia periférica alta. La carga está desde el principio; la rigidez (304) tarda |
| 304 | Hipertensión mantenida → Rigidez del ventrículo | + | Moderada | Estable | 28711447, 30917641 | La sobrecarga de presión engrosa la pared (hipertrofia concéntrica) y la vuelve rígida: es la causa más frecuente de FE conservada |
| 305 | Estenosis aórtica → Poscarga | + | Fuerte | **Minutos** | 26926974 | La válvula estrecha es un obstáculo a la salida de la sangre, aunque la presión de las arterias sea normal |
| 306 | Estenosis aórtica → Rigidez del ventrículo | + | Moderada | Estable | 30603022, 33588124 | La hipertrofia que compensa la poscarga, con fibrosis, acaba en disfunción |
| 307 | Edad → Rigidez del ventrículo | + | Débil | Estable | 39034866 | Con los años, más hipertrofia, peor función diastólica y más fibrosis |
| 308 | Fibrilación auricular → Frecuencia cardíaca | + | Fuerte | Minutos | 29627355 | Respuesta ventricular rápida |
| 309 | Fibrilación auricular → Precarga | − | Moderada | Minutos | 36069129, 8235402, 38560658 | Se pierde la contracción de la aurícula, que aporta parte del llenado |
| 339 | Fibrilación auricular → Presión de llenado | + | **Fuerte** | Minutos | 39189473, 36069129 | La aurícula no se vacía bien: sube su presión y da disnea, sobre todo con un ventrículo rígido. Es la pareja de la 309 y tiene que pesar más que lo que esta resta por la 319 |
| 310 | Fibrilación auricular → Contractilidad | − | Débil | Estable | 31456374 | Taquimiocardiopatía: la taquicardia mantenida debilita el ventrículo (y es reversible) |
| 338 | Fibrilación auricular → Péptidos natriuréticos | + | Débil | Minutos | 16919342 | Los péptidos suben con la fibrilación aunque la FEVI sea normal: es una de sus trampas |
| 345 | Fibrilación auricular → Gasto cardíaco | − | Moderada (0,4) | Minutos | 9316536, 36069129, 29627355 | **Nueva (IC3c, G4).** El ritmo irregular y la pérdida del empuje de la aurícula restan gasto a igual frecuencia; no pasa por la precarga y la 321 no la aplana |
| 41 | Enfermedad renal → TFG | − | Fuerte | Estable | (los de la 41) | Reutilizada tal cual; la ficha del tema habla de enfermedad renal crónica |
| 204 | Ingesta de sal → Sodio corporal | + | Moderada | Días | (los de la 204) | Reutilizada de la natremia |

### La bomba

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 315 | Volumen extracelular → Precarga | + | Fuerte | Minutos | 30370277, 9822173 | El retorno venoso depende del volumen de los vasos: más volumen, más llenado |
| 316 | Contractilidad → Precarga | − | **Débil** | Minutos | 2668474 (en cerdos) | El ventrículo que se vacía peor queda más lleno al empezar el latido siguiente (y al revés: con más contractilidad baja la precarga) |
| 317 | Rigidez del ventrículo → Precarga | − | Moderada | Minutos | 28711447, 36994635, 2007704 | El ventrículo rígido se llena menos: con el esfuerzo sube la presión y no el volumen |
| 320 | Frecuencia cardíaca → Precarga | − | Moderada (umbral 0,3) | Minutos | 8235402, 29621054 | La taquicardia acorta la diástole y el ventrículo se llena menos |
| 341 | Frecuencia cardíaca → Presión de llenado | + | Moderada (umbral 0,3) | Minutos | 36837412, 29621054 | **Nueva (C3).** Con menos tiempo para llenarse, la sangre se queda en la aurícula y sube su presión, más cuanto peor es la función diastólica. Pareja de la 320 |
| 342 | Simpático → Precarga | + | Débil | Minutos | 35290092, 23504401 | **Nueva (C6).** Venoconstricción: el simpático pasa sangre del territorio esplácnico al tórax y sube el llenado sin que se gane líquido |
| 327 | Remodelado → Precarga | + | Moderada | Estable | 8370360, 41303447 | La dilatación primero compensa (devuelve el volumen sistólico) y después empeora |
| 319 | Precarga → Presión de llenado | + | Fuerte | Minutos | 16624328 (en perros), 12034145 | Más volumen, más presión; en el corazón que falla la curva es más empinada |
| 318 | Rigidez del ventrículo → Presión de llenado | + | Fuerte | Minutos | 10728407, 30917641, 2007704 | El mismo volumen necesita más presión: sube la presión de la aurícula y de los capilares pulmonares y aparece la congestión pulmonar |
| 54 | Frecuencia → Gasto cardíaco | + | Fuerte | Minutos | (los de la 54) | Reutilizada |
| 55 | Contractilidad → Gasto cardíaco | + | **Fuerte** | Minutos | (los de la 55) | Reutilizada. Fuerte de partida: con moderada, el corazón dañado no perdía gasto (C2) |
| 56\* | Precarga → Gasto cardíaco | + | Fuerte | Minutos | 18771592 (texto completo), 9822173, 22227365 | Frank-Starling. En la hipertensión sale de la volemia; aquí, de la precarga |
| 321 | Contractilidad ⊗ 56\* | modula (**+0,9**) | — | — | 128034, 8772688, 16624328 (en perros) | Con la contractilidad baja la curva de Frank-Starling es más baja y más plana: se agota la reserva de precarga y más volumen apenas da más gasto. El mecanismo en sí se conserva. Con la contractilidad alta (esfuerzo, inotrópicos) rinde más |
| 311 | PAM → Poscarga | + | Fuerte | Minutos | 9822173 | La poscarga es la tensión de la pared al expulsar; en la clínica se sigue con la presión arterial |
| 312 | Poscarga → Gasto cardíaco | − | Moderada | Minutos | 26124691, 128034 | El volumen sistólico depende de la carga arterial |
| 343 | Contractilidad ⊗ 312 | modula (−0,6) | — | — | 128034, 12034145 | **Nuevo (C7).** Desajuste de poscarga: con la contractilidad baja, la misma poscarga resta más gasto. Es el precio de la vasoconstricción y la base de los vasodilatadores (IC6) |
| 344 | Volumen extracelular ⊗ 318 | modula (+1,2) | — | — | 23172838, 2007704 | **Nuevo (IC3c, G2).** En el ventrículo rígido el volumen se convierte en presión: lo que se retiene pasa a la aurícula y al pulmón. Con la rigidez en 0 no hace nada |
| 314 | Contractilidad → FEVI | + | Fuerte | Minutos | 26124691, 33605000 | La FEVI es el índice clínico de la contractilidad; sus cortes separan FE reducida, ligeramente reducida y conservada |
| 313 | Poscarga → FEVI | − | Débil | Minutos | 128034, 36675622, 9822173 | La FEVI es un índice de la fase de eyección y depende de la carga: con una poscarga muy alta baja algo |
| 322 | Gasto cardíaco → Volumen circulante efectivo | + | Fuerte | Minutos | 2193561, 26239456 | Si cae el gasto, las arterias quedan poco llenas aunque sobre volumen |
| 340 | Resistencia vascular periférica → Volumen circulante efectivo | + | Débil | Minutos | 9834976, 2193561 | **Nueva (C1).** El llenado de las arterias depende de lo que entra (gasto) y de lo que la resistencia retiene en ellas: la vasoconstricción lo sostiene y la vasodilatación lo vacía |
| 323 | Presión de llenado → Presión venosa | + | Moderada | Minutos | 41136070, 36284079 | La presión alta de la aurícula izquierda pasa al pulmón (hipertensión pulmonar poscapilar) y sobrecarga el ventrículo derecho: hipertensión venosa sistémica y edemas |
| 324 | Volumen extracelular → Presión venosa | + | Moderada | Minutos | 30370277, 36284079 | La presión de llenado de las venas depende del volumen; el corazón derecho que falla no la mantiene baja |
| 325 | Presión venosa → TFG | − | Moderada | Días | 19215833 | La congestión venosa es lo que más empeora la función renal en la insuficiencia descompensada, más que el bajo gasto |

### Remodelado: compensa y después daña

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 329 | Angiotensina II → Remodelado | + | Moderada (solo por encima de 0,25, G6) | Estable | 8682074, 27708278, 20234356 | La angiotensina II y la aldosterona estimulan el colágeno del miocardio; mantenidas, dañan el corazón |
| 330 | Actividad mineralocorticoide → Remodelado | + | Moderada (solo por encima de 0,25, G6) | Estable | 17683282, 20234356 | El receptor mineralocorticoide activado da inflamación y fibrosis. Sale de la actividad, no de la aldosterona, para que la espironolactona (91) lo frene sin tocar nada |
| 331 | Simpático → Remodelado | + | Moderada (solo por encima de 0,25, G6) | Estable | 24623099 | La hiperactividad adrenérgica mantenida es tóxica para el miocardio y empeora el remodelado (por eso protege el betabloqueante, IC6) |
| 326 | Remodelado → Contractilidad | − | Moderada | Estable | 8829958, 41303447 | El ventrículo dilatado y con más tensión de la pared se contrae peor, también en el miocardio sano. Regla de calibración: el efecto neto del remodelado sobre el gasto es negativo (pesa más que 327 × 56\*, C11) |
| 328 | Remodelado → Rigidez del ventrículo | + | Débil | Estable | 8682074 | La fibrosis del intersticio vuelve el miocardio rígido |

### Péptidos natriuréticos

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué |
| --- | --- | --- | --- | --- | --- | --- |
| 332 | Presión de llenado → Péptidos natriuréticos | + | Fuerte | Minutos | 15385748, 31222929 | Se liberan por el estiramiento de la aurícula y del ventrículo: la presión y el volumen de llenado son sus estímulos principales |
| 333 | Péptidos → Reabsorción de Na | − | **Débil** | Minutos | 17440808, 15385748, 12925036 | Natriuresis. Débil: en la insuficiencia el riñón responde poco a los péptidos, y no pueden vaciar el sodio (C5). Si en IC3 no cabe, pasa a `modula` (−) de las 29 y 36 y se anota en la tabla de ajustes |
| 334 | Péptidos → Renina | − | Débil (0,15) | Minutos | 17440808, 29344085 | Frenan la renina y la aldosterona: el contrapeso de la retención |
| 335 | Péptidos → Resistencia vascular periférica | − | Débil | Minutos | 29344085, 15385748 | Vasodilatación |
| 336 | Péptidos → NT-proBNP | + | Fuerte | Minutos | 23470072, 31222929 | El NT-proBNP sale de la misma molécula que el BNP y sigue a la presión y el volumen de llenado |
| 337 | TFG → NT-proBNP | − | Moderada | Días | 15689309, 23470072 | El NT-proBNP se elimina sobre todo por el riñón: con la TFG baja, sube sin que haya más péptido activo |

### Reflejos, riñón y agua (reutilizadas)

| # | Relación | Signo | Intensidad | Tiempo | PMID | Por qué (en este tema) |
| --- | --- | --- | --- | --- | --- | --- |
| 77\* | Volumen circulante efectivo → Simpático | − | Moderada por debajo de 0 y débil por encima, sin umbral | **Minutos** | 27708278, 20427988, 11245778 | La primera respuesta a la caída del gasto: más frecuencia, más contractilidad y vasoconstricción (de arterias y de venas) para sostener la presión. En la natremia actúa en «días»; aquí en «minutos» |
| 69\* | Volumen circulante efectivo → Renina | − | Moderada | Días | 27708278, 3050523, 11245778 | El llenado arterial insuficiente activa la renina y retiene sodio y agua |
| 76\* | Volumen circulante efectivo → Perfusión renal | + | Solo por debajo de 0 | Días | 19215833 | Bajo gasto, menos flujo al riñón |
| 63\* | Volumen circulante efectivo → ADH | − | Débil (fuerte por debajo de 0) | Minutos | 26239456, 17346825, 11245778 | ADH no osmótica: con el gasto bajo, los barorreceptores la liberan aunque la natremia sea baja |
| 64\* | Volumen circulante efectivo → Sed | − | Moderada | Minutos | 14739394, 29206701, 23180606 | La sed nace también de la falta de volumen; es un síntoma frecuente de la insuficiencia cardíaca, aunque sus causas en ella no están bien establecidas (C17) |
| 224 | Volumen circulante efectivo → Reabsorción de Na | − | Moderada | Días | (los de la 224) | Natriuresis por volumen; en este tema funciona solo si el gasto llena las arterias |
| 13\*, 19\* | Sed → Agua; Diuresis → Agua | + / − | Fuerte | Días | (los de la natremia) | Igual que en la natremia, con su frase |
| 8, 235, 236, 9 | Osmolaridad → ADH y sed | | | | (los de la natremia) | Iguales |
| 11, 16, 232 | ADH → Reabsorción de agua → Diuresis | | | | | Iguales |
| 207, 208, 210 | Sodio y agua → Natremia → Osmolaridad | | | | | Iguales: la hiponatremia de la insuficiencia es dilucional (PMID 26239456, 20653716) |
| 205, 212, 213 | Reabsorción de Na → Sodio; Sodio y agua → Volumen extracelular | | | | | Iguales |
| 21, 22, 23, 26, 28, 73, 34, 29, 36 | Renina-angiotensina-aldosterona y reabsorción de Na | | | | | Iguales |
| 27, 12, 53 | Angiotensina II, ADH y simpático → RVP | | | | | Iguales: la vasoconstricción sube la poscarga (el «precio» de sostener la presión) |
| 30, 31 | Angiotensina II → ADH y sed | | | | | Iguales (la 31 casi anulada, como en la natremia) |
| 51, 52 | Simpático → Frecuencia y contractilidad | | | | | Iguales |
| 57–60 | Gasto y RVP → PAS y PAD | | | | | Iguales |
| 40, 42, 43, 45, 66, 74, 37, 81 | Riñón, creatinina y potasio | | | | | Iguales |
| 225, 230 | Sodio urinario | | | | | Iguales |

**Cuentas:** 45 nuevas (301–345: 42 de suma y los moduladores 321, 343 y 344; la 344 y la 345 entran en la IC3c, G2 y G4) y 56 reutilizadas (8, 9, 11, 12, 13\*, 16, 19\*, 21, 22, 23, 26, 27, 28, 29, 30, 31, 34, 36, 37, 40, 41, 42, 43, 45, 51, 52, 53, 54, 55, 56\*, 57, 58, 59, 60, 63\*, 64\*, 66, 69\*, 73, 74, 76\*, 77\*, 81, 204, 205, 207, 208, 210, 212, 213, 224, 225, 230, 232, 235, 236). De las 8 con asterisco, 7 ya están reasignadas así en la natremia (13, 19, 63, 64, 69, 76, 77: de la volemia al agua o al volumen circulante efectivo); la 56\* es nueva (de la volemia a la precarga).

### Relaciones que no pasan a este tema

| # | Relación | Por qué no |
| --- | --- | --- |
| 214 | Volumen extracelular → Volumen circulante efectivo | Regla «el volumen llena las arterias a través del corazón» (322). Ver P3 |
| 215, 216 | Insuficiencia cardíaca o cirrosis → volumen circulante efectivo | Eran la caja negra de la natremia; aquí la insuficiencia se calcula |
| 75, 75\* | Escape de la antidiuresis | En la insuficiencia cardíaca el riñón no escapa de la ADH (PMID 2193561, ya en la 216) |
| 65 | Barorreflejo (PAM → simpático) | Un solo sensor, el volumen circulante efectivo (77\*), que ve el gasto (322) y la resistencia (340): así la presión no queda sin control y no se cuenta dos veces la misma respuesta; en la insuficiencia el barorreflejo está embotado |
| 39, 70 | PAM → perfusión renal y natriuresis por presión | El riñón «ve» el gasto y la resistencia a través del volumen circulante efectivo (76\*, 224). Importar la 65 y la 70 es la alternativa a la 340 si en IC3 su bucle no converge (C1, C10) |
| 1–7, 10, 14, 15, 17, 18, 20, 24, 25, 32, 33, 35, 38, 44, 46–50, 61, 62, 67, 68, 71, 72, 78, 79 | Vasos, causas propias y osmolaridad de la hipertensión | No son de este tema |
| 201–203, 206, 209, 211, 217–223, 226–229, 231, 233, 234 | Causas propias, cerebro y sodio urinario de la natremia | No son de este tema |

## Respaldo débil (para Edu)

No hay supuestos sin frase. Tras la revisión de Fable 5.2 quedan dos relaciones con respaldo más flojo, como la 63 (Dunn 1973, en ratas):

| # | Respaldo | Qué se hace |
| --- | --- | --- |
| 316 | Contractilidad → Precarga (−): la frase es de un estudio en cerdos (estimular la contractilidad baja la precarga). La revisión no encontró una frase de resumen en humanos | Entra **débil** y marcada «en animales» (C14). Con la 342, la precarga del caso 1 no depende solo de ella. IC2 puede seguir buscando |
| 319 | Precarga → Presión de llenado: estudio en perros (curva presión-volumen tras cargar volumen) | Es fisiología estándar y tiene una segunda cita en humanos (12034145, insuficiencia aguda) |

Resueltas en la revisión:

| # | Antes | Ahora |
| --- | --- | --- |
| 321 | Solo en perros | Ross 1976 (128034) y Holubarsch 1996 (8772688, miocardio humano). Con un matiz: el mecanismo de Frank-Starling se conserva; se agota la reserva de precarga (C15) |
| 313 | Indirecta | Ross 1976 (128034): los índices de la fase de eyección «are sensitive to afterload»; Palazzuoli 2023 (36675622) (C13) |
| 64\* | Indirecta | La frase que ya valida la 64\* en la natremia (14739394); la ficha dice que en la insuficiencia las causas de la sed no están bien establecidas (23180606) (C17) |
| 341 | Nueva | Roh 2023 (36837412) es un estudio observacional con estimulación auricular: respaldo suficiente y mejorable; IC2 puede buscar una revisión (C26) |

## Frases de los artículos nuevos

Frases literales de los resúmenes de PubMed, cotejadas con un script contra E-utilities (27 nov 2026; normalización de `scripts/cotejo.ts`). Al construir (IC2) pasan a la bibliografía común con su cita Vancouver y su comprobación. Las de «Añadidas por la revisión de Fable 5.2» están cotejadas igual (27 nov 2026).

| PMID | Artículo | Frase | Relaciones |
| --- | --- | --- | --- |
| 22108726 | Jugdutt, Ischemia/Infarction (Heart Fail Clin 2012) | «Myocardial infarction (MI) accounts for most incidences of heart failure (HF) and low ejection fraction.» · «Evidence suggests that acute MI leads to early cardiac remodeling, with changes in ventricular geometry and structure that in turn lead to a vicious cycle of ventricular dilation, increased wall stress, hypertrophy and more ventricular dilation and dysfunction, and worsening of HF.» | 301, 302 |
| 37716772 | Heymans et al., Dilated cardiomyopathy (Lancet 2023) | «Dilated cardiomyopathy is conventionally defined as the presence of left ventricular or biventricular dilatation or systolic dysfunction in the absence of abnormal loading conditions (eg, primary valve disease) or significant coronary artery disease sufficient to cause ventricular remodelling.» | 301 |
| 15607629 | Schiffrin, Resistance arteries in essential hypertension (Am J Hypertens 2004) | «Essential hypertension is characterized by increased peripheral vascular resistance to blood flow.» | 303 |
| 1791878 | Draaijer et al., Microcirculation and essential hypertension (Neth J Med 1991) | «Essential hypertension is characterized by a progressive increase of the mean arterial pressure paralleled by a concomitant increase in the total peripheral resistance.» | 303 |
| 28711447 | Messerli et al., Transition from hypertension to heart failure (JACC Heart Fail 2017) | «Cardiac remodeling to a predominant pressure overload consists of diastolic dysfunction and concentric left ventricular (LV) hypertrophy.» · «When pressure overload is sustained, diastolic dysfunction progresses, filling of the concentric remodeled LV decreases, and HF with preserved ejection fraction ensues.» | 304, 317 |
| 30917641 | Smiseth et al., HFpEF (Tidsskr Nor Laegeforen 2019) | «Approximately one half of all patients with heart failure have normal ejection fraction in the left ventricle, and heart failure is attributed to stiffness of the cardiac muscle. The most common cause is hypertension with ventricular hypertrophy.» · «The main objective sign is increased left ventricular filling pressure estimated by echocardiography.» | 304, 318, error IC-E1 |
| 26926974 | Grimard et al., Aortic stenosis (Am Fam Physician 2016) | «During the asymptomatic latent period, left ventricular hypertrophy and atrial augmentation of preload compensate for the increase in afterload caused by aortic stenosis.» | 305 |
| 30603022 | Davies et al., LVH in aortic stenosis (Postepy Kardiol Interwencyjnej 2018) | «Left ventricular hypertrophy (LVH) is traditionally considered a physiological compensatory response to LV pressure overload, such as hypertension and aortic stenosis (AS), in an effort to maintain LV systolic function in the face of an increased afterload.» | 306 |
| 33588124 | Abecasis et al., LV remodeling in aortic stenosis (Curr Probl Cardiol 2021) | «Ultrastructural changes involving both diffuse and replacement fibrosis of the myocardium take part and might explain the transition of clinical phenotypes with distinct prognosis, from compensated hypertrophy to LV maladaptive dysfunction and heart failure.» | 306 |
| 39034866 | Fang et al., Systemic aging fuels heart failure (ESC Heart Fail 2025) | «These alterations include an increased incidence of left ventricular hypertrophy, a decline in left ventricular diastolic function, left atrial dilation, atrial fibrillation, myocardial fibrosis and cardiac amyloidosis, elevating susceptibility to chronic heart failure (HF) in the elderly.» | 307 |
| 29627355 | Bosch et al., Atrial fibrillation in the ICU (Chest 2018) | «The acute loss of atrial systole and onset of rapid ventricular rates that characterize new-onset AF often lead to decreased cardiac output and hemodynamic compromise.» | 308 |
| 36069129 | Stojadinović et al., Simulated AF and LV function (J Cardiovasc Electrophysiol 2022) | «This hemodynamic deterioration has been explained by several mechanisms such as the loss of atrial contraction, shortening of ventricular filling, or heart rhythm irregularity.» · «Simulated AF led to significant impairment of left ventricular systolic and diastolic function.» | 309, 339 |
| 8235402 | De Chillou et al., Atrial activity and its effects (Rev Prat 1993) | «Indeed, atrial depolarization leads to atrial contraction which can be responsible for up to 30% of cardiac output by way of ventricular filling.» · «At the onset of a supraventricular tachycardia, the loss of efficacious atrial contraction as well as the increased heart rate may abruptly decrease ventricular filling.» | 309, 320 |
| 39189473 | Park et al., Left atrial pressure in paroxysmal and persistent AF (J Am Heart Assoc 2024) | «Increased left atrial pressure (LAP) contributes to dyspnea and heart failure with preserved ejection fraction in patients with atrial fibrillation (AF).» | 339 |
| 31456374 | Kim et al., Tachycardia induced cardiomyopathy (Korean Circ J 2019) | «Tachycardia-mediated cardiomyopathy is a reversible left ventricular (LV) dysfunction, which can be induced by any tachyarrhythmia.» | 310 |
| 16919342 | Corell et al., AF and NT-proBNP in chronic HF (Int J Cardiol 2007) | «Brain natriuretic peptides are elevated in patients with systolic heart failure (HF) as well as in patients with atrial fibrillation (AF) and normal left ventricular ejection fraction (LVEF) and are strong predictors of death in HF patients.» | 338 |
| 9822173 | von Spiegel et al., Basics of myocardial pump function (Thorac Cardiovasc Surg 1998) | «Myocardial pump function and the performance of the entire cardiovascular system are determined by preload, afterload and contractility.» · «The best clinical measure of preload is the end-diastolic volume of the heart» · «Afterload is basically the wall tension during the ejection phase. For clinical purposes afterload can be reasonably monitored by arterial blood pressure.» · «the ejection fraction seems to be an appropriate parameter to evaluate, whether the prevailing contractility matches preload and afterload conditions.» | 56\*, 311, 313, 315, nodos M3 y M4 |
| 26124691 | Li et al., LV-arterial interaction in HF (Clin Med Insights Cardiol 2015) | «Ejection fraction (EF) has been viewed as an important index in assessing the contractile state of the left ventricle (LV).» · «Furthermore, stroke volume (SV) is dependent on the properties of the arterial system (AS).» | 312, 314 |
| 128034 | Ross, Afterload mismatch and preload reserve (Prog Cardiovasc Dis 1976) | «When the inotropic state is substantially reduced, however, a mismatch between afterload and contractility (a reduction in mean VCF) will become evident even in the basal state» · «An afterload mismatch (reduced velocity and extent of shortening) can be induced acutely in the normal heart under controlled conditions if the preload is not allowed to compensate for an increased afterload, or if the limit of preload (Frank-Starling) reserve has been reached.» · «the former may be more reliable because they are sensitive to afterload» · «When there is mild depression of myocardial inotropic state, with or without accompanying mechanical overload, enhanced preload may allow full compensation» | 312, 313, 321, 343, caso 4 |
| 33605000 | Bozkurt et al., Universal definition of HF (Eur J Heart Fail 2021) | «This includes HF with reduced ejection fraction (HFrEF): symptomatic HF with LVEF ≤40%; HF with mildly reduced ejection fraction (HFmrEF): symptomatic HF with LVEF 41-49%; HF with preserved ejection fraction (HFpEF): symptomatic HF with LVEF ≥50%» | 314, valores de la FEVI |
| 30370277 | Berger et al., Determinants of systemic venous return (Ann Transl Med 2018) | «Venous return, i.e., the blood flowing back to the heart, is driven by the pressure difference between mean systemic filling pressure and right atrial pressure (RAP). […] Mean systemic filling pressure is a function of the vascular volume.» | 315, 324 |
| 2668474 | Vengen, Interplay among cardiac chambers (J Oslo City Hosp 1989; en cerdos) | «Decreased left ventricular preload during left-sided inotropic stimulation reduces activation of the Frank-Starling mechanism and hence explains the rather small increase in stroke volume.» | 316 |
| 36994635 | Popovic et al., Ventricular stiffening in HF with higher EF (Eur J Heart Fail 2023) | «Most pathophysiologic differences in patients with HFpEF and higher EF are related to smaller heart size, increased LV diastolic stiffness, and leftward shift in the EDPVR.» | 317 |
| 10728407 | Mandinov et al., Diastolic heart failure (Cardiovasc Res 2000) | «These conditions result typically in an upward displacement of the diastolic pressure-volume relationship with increased end-diastolic, left atrial and pulmo-capillary wedge pressure leading to symptoms of pulmonary congestion.» | 318 |
| 16624328 | Gill et al., Exhaustion of the Frank-Starling mechanism (Life Sci 2006; en perros) | «Moreover, in response to acute volume loading, the change in the LV end-diastolic dimension-pressure (DeltaLVEDD-DeltaLVEDP) curve in the failing heart became steeper and shifted significantly to the left, while the increases in LV stroke work and cardiac work were blunted.» · «Thus, our results suggest that the Frank-Starling mechanism is exhausted in heart failure and unable to further respond to increasing volume while it plays an important compensatory role in adaptation to LV dysfunction in heart failure.» | 319, 321 |
| 12034145 | Cotter et al., Acute heart failure (Eur J Heart Fail 2002) | «The impaired cardiac power and extreme vasoconstriction induce a vicious cycle of afterload mismatch resulting in a dramatic reduction of CO and elevated left ventricular end diastolic pressure, which is transferred backwards to the pulmonary capillaries yielding pulmonary edema.» | 319, caso 1 |
| 18771592 | Vincent, Understanding cardiac output (Crit Care 2008; ya en la bibliografía, texto completo PMC2575587) | «Fluid administration takes advantage of the Frank–Starling relationship to increase stroke volume and cardiac output.» | 56\* |
| 2193561 | Schrier 1990 (ya en la bibliografía) | «With a decrease in effective arterial blood volume (EABV) initiated by either decreased cardiac output or peripheral arterial vasodilation» | 322 |
| 26239456 | Ishikawa, Hyponatremia associated with HF (J Clin Med 2015) | «Despite this increase, reduction of the "effective circulatory blood volume" in congestive heart failure is associated with decreased cardiac output, and can weaken the sensitivity of baroreceptors.» · «Thereafter, tonic inhibition of the baroreceptor-mediated afferent pathway of vagal nerves is removed, providing an increase in non-osmotic release of arginine vasopressin (AVP).» · «In the renal collecting duct, the aquaporin-2 (AQP2) water channel is regulated by sustained elevation of AVP release, and this leads to augmented hydroosmotic action of AVP, that results in exaggerated water retention and dilutional hyponatremia.» | 322, 63\*, natremia |
| 41136070 | Watson et al., PH in left heart disease (Med Clin North Am 2025) | «Pulmonary hypertension due to left heart disease (PH-LHD) is a common yet complex condition characterized by elevated left atrial pressure, leading to postcapillary pulmonary hypertension.» | 323 |
| 36284079 | Dini et al., RV failure in left heart disease (Heart Fail Rev 2023) | «Right heart failure (RHF) is a clinical syndrome in which symptoms and signs are caused by dysfunction and/or overload of the right heart structures, predominantly the right ventricle (RV), resulting in systemic venous hypertension, peripheral oedema and finally, the impaired ability of the right heart to provide tissue perfusion.» · «Pathogenesis of RHF includes the incompetence of the right heart to maintain systemic venous pressure sufficiently low to guarantee an optimal venous return and to preserve renal function.» | 323, 324 |
| 19215833 | Mullens et al., Venous congestion and WRF (J Am Coll Cardiol 2009) | «Venous congestion is the most important hemodynamic factor driving WRF in decompensated patients with advanced heart failure.» · «Reduced cardiac output is traditionally believed to be the main determinant of WRF in patients with ADHF.» | 325, 76\* |
| 8829958 | Bassand, LV remodelling after AMI (Eur Heart J 1995) | «Left ventricular remodelling after acute myocardial infarction, through long-term left ventricular chamber dilatation and increased wall stress can result in alteration of the contractile properties of the non-infarct zone, impairment of the systolic and diastolic performances of the left ventricle, and eventually congestive heart failure.» | 326 |
| 41303447 | Marcos-Garcés et al., LV remodeling after MI (Int J Mol Sci 2025) | «Adverse left ventricular remodeling (LVR), which refers to a progressive dilation of left ventricular (LV) end-diastolic and end-systolic volumes, usually accompanied by a deterioration in LV systolic function, occurs frequently and underlies most cases of HF development after AMI.» | 326, 327 |
| 8370360 | Ertl et al., Cardiac dysfunction and development of HF (Eur Heart J 1993) | «Dilatation may at first be compensatory, restoring stroke volume within 4 weeks of the infarct. However, as dilatation progresses, left ventricular ejection fraction and stroke volume deteriorate during exercise and at rest, and finally pulmonary capillary wedge pressure increases» | 327 |
| 8682074 | Brilla et al., RAAS and collagen matrix remodelling (Eur Heart J 1995) | «The effector hormones of the RAAS, angiotensin II (AngII) and aldosterone (Aldo), appear to be primarily involved in promoting the adverse structural remodelling of the myocardial collagen matrix.» · «this remodelling of the cardiac interstitium represents a major determinant of pathological hypertrophy in that it accounts for abnormal myocardial stiffness, leading to ventricular diastolic and systolic dysfunction and ultimately the progression of symptomatic heart failure.» | 328, 329 |
| 27708278 | Hartupee y Mann, Neurohormonal activation in HFrEF (Nat Rev Cardiol 2017) | «The most well-recognized of the compensatory homeostatic responses to a fall in cardiac output are activation of the sympathetic nervous system and the renin-angiotensin-aldosterone system (RAAS).» · «However, with chronic activation, these responses result in haemodynamic stress and exert deleterious effects on the heart and the circulation.» | 69\*, 77\*, 329, regla «compensa y después daña» |
| 20427988 | Palazzuoli et al., HF pathophysiology (Contrib Nephrol 2010) | «Both mechanisms provide inotropic support to the failing heart increasing stroke volume, and peripheral vasoconstriction to maintain mean arterial perfusion pressure.» · «However, they are deleterious to cardiocirculatory homeostasis in the late stage.» | 77\* |
| 3050523 | Schrier 1988 (ya en la bibliografía) | «either a fall in cardiac output or peripheral arterial vasodilatation may diminish arterial vascular filling and thereby initiate a series of hemodynamic and hormonal events that result in renal sodium and water retention» | 69\* |
| 17683282 | Marney y Brown, Aldosterone and end-organ damage (Clin Sci 2007) | «In addition to causing sodium retention and increased blood pressure, MR activation induces oxidative stress, endothelial dysfunction, inflammation and subsequent fibrosis.» | 330 |
| 24623099 | Baker, Adrenergic signaling in HF (Pflugers Arch 2014) | «Heart failure with reduced ejection fraction involves activation of the sympathetic nervous system and chronic hyperactivation of the sympatho-adrenergic receptors (ARs) β-ARs and α1-ARs, which are thought to be cardiotoxic and worsen pathological remodeling and function.» | 331 |
| 15385748 | Suttner y Boldt, Natriuretic peptide system (Curr Opin Crit Care 2004) | «Both ANP and BNP are released in response to atrial and ventricular stretch, respectively, and will cause balanced vasodilation, natriuresis, and inhibition of the sympathetic nervous system and the renin-angiotensin-aldosterone axis.» | 332, 333, 335 |
| 31222929 | Mueller et al., Practical guidance on natriuretic peptides (Eur J Heart Fail 2019) | «End-diastolic wall stress, intracardiac filling pressures, and intracardiac volumes seem to be the dominant triggers.» · «NPs are reasonable surrogates for intracardiac volumes and filling pressures.» | 332, 336, IC8 |
| 17440808 | Lee y Burnett, Natriuretic peptides (Heart Fail Rev 2007) | «Activation of NPR-A generates an increase in cyclic guanosine monophosphate, which mediates natriuresis, inhibition of renin and aldosterone, as well as vasorelaxant, anti-fibrotic, anti-hypertrophic, and lusitropic effects.» · «The NP system thus serves as an important compensatory mechanism against neurohumoral activation in heart failure.» | 333, 334 |
| 29344085 | Fu et al., Natriuretic peptides in HF (J Biol Eng 2018) | «NPs provide natriuresis, diuresis, vasodilation, antiproliferation, antihypertrophy, antifibrosis and other cardiometabolic protection.» · «NPs represent body's own antihypertensive system, and provide compensatory protection to counterbalance vasoconstrictor-mitogenic-sodium retaining hormones, released by renin-angiotensin-aldosterone system (RAAS) and sympathetic nervous system (SNS).» | 334, 335, regla del estado estable |
| 23470072 | Panagopoulou et al., NTproBNP (Curr Top Med Chem 2013) | «Ventricular NT-proBNP production is upregulated in cardiac failure and locally in the area surrounding a myocardial infarct.» · «NT-proBNP is cleared passively by organs with high rate of blood flow (muscle, liver, kidney).» | 336, 337 |
| 15689309 | Cauliez et al., Brain natriuretic peptide (Ann Biol Clin 2005) | «In renal insufficiency, the interpretation of the increase in these two peptide concentrations may be difficult, particularly with the NT-proBNP which is mainly excreted by the kidneys.» | 337 |
| 17346825 | LeJemtel y Serrano, Vasopressin dysregulation (Int J Cardiol 2007) | «The predominance of nonosmotic AVP secretion over osmotic AVP release plays a key role in the development of water imbalance and hyponatremia in CHF and other edematous disorders.» | 63\* |
| 20653716 | Rosner, Hyponatremia in HF (Congest Heart Fail 2010) | «Hyponatremia is due to the nonosmotic release of arginine vasopressin (AVP) along with neurohormonal activation of the renin-angiotensin-aldosterone and sympathetic nervous systems.» | Natremia, error IC-E8 |
| 29206701 | Allida et al., Thirst in HF (Curr Opin Support Palliat Care 2018) | «Recent research shows that the heart failure syndrome, medications, self-care practice such as fluid restriction and anxiety contributes greatly to increased thirst in patients with heart failure.» | 64\* |
| 17113398 | Gheorghiade et al., Congestion in acute HF (Am J Med 2006) | «However, elevated left ventricular (LV) filling pressures (hemodynamic congestion) may be present days or weeks before systemic and pulmonary congestion develop, resulting in hospital admission.» | S5, error IC-E9 |
| 12767667 | Nohria et al., Hemodynamic profiles (J Am Coll Cardiol 2003) | «profile A, patients with no evidence of congestion or hypoperfusion (dry-warm, n = 123); profile B, congestion with adequate perfusion (wet-warm, n = 222); profile C, congestion and hypoperfusion (wet-cold, n = 91); and profile L, hypoperfusion without congestion (dry-cold, n = 16).» | Indicador principal |
| 36917048 | Redfield y Borlaug, HFpEF: a review (JAMA 2023) | «These patients have elevated atrial pressures with exercise as measured with invasive hemodynamic stress testing or estimated with Doppler echocardiography stress testing.» | IC7, error IC-E11 |

### Añadidas por la revisión de Fable 5.2

| PMID | Artículo | Frase | Relaciones |
| --- | --- | --- | --- |
| 9834976 | Schrier, Pathogenesis of sodium and water retention in cardiac failure (Ren Fail 1998) | «Critical to this hypothesis is the maintenance of arterial circulatory integrity, which can be disturbed by either a reduction in cardiac output or a fall in systemic vascular resistance secondary to arterial vasodilatation, as seen in high output heart failure.» · «The filling of the arterial circulation is sensed by receptors in the left ventricle, carotid artery, aortic arch and renal afferent arteriole.» · «In advanced heart failure aldosterone escape does not occur because of diminished distal delivery of sodium which also contributes to the resistance to atrial natriuretic peptide seen in heart failure.» | 340, 322, 333 |
| 11245778 | Schrier et al., Sodium and water retention in cardiac failure and cirrhosis (Semin Nephrol 2001) | «Arterial underfilling, caused by decreased cardiac output or peripheral arterial vasodilation, leads to activation of the sympathetic nervous system, renin-angiotensin-aldosterone system, and nonosmotic vasopressin release.» | 77\*, 69\*, 63\*, 340 |
| 12925036 | Charloux et al., Renal hyporesponsiveness to ANP in HF (Eur J Clin Invest 2003) | «However, despite high ANP levels, natriuresis falls when CHF progresses from a compensated to a decompensated state, suggesting emergence of renal resistance to ANP.» | 333 |
| 25881664 | Egom et al., Renal hyporesponsiveness to BNP in HF (Can J Physiol Pharmacol 2015) | «Moreover, despite high BNP levels, natriuresis falls when HF progresses from a compensated to a decompensated state, suggesting the emergence of renal resistance to BNP.» | 333 (segunda cita) |
| 35290092 | Fudim et al., Targeting preload in HF (Circ Heart Fail 2022) | «Under normal conditions, sympathetic stimulation of these primary venous vessels promotes the shift of blood from the splanchnic to the thoracic compartment and elevates preload and cardiac output.» · «However, in heart failure, since filling pressures may be elevated at rest due to decreased venous capacitance, incremental recruitment of preload to enhance cardiac output may exacerbate congestion and limit exercise capacity.» | 342, IC7 |
| 23504401 | Burchell et al., Venous capacitance in acute decompensated HF (Curr Heart Fail Rep 2013) | «over half of patients with an acute admission for ADHF did not experience an increase in total body weight» | 342, error IC-E13 |
| 8772688 | Holubarsch et al., Frank-Starling mechanism in the failing human heart (Circulation 1996) | «The Frank-Starling mechanism is maintained in end-stage failing human hearts, whereas significant alterations of diastolic myocardial distensibility are evident in chronic heart failure.» | 321, error IC-E5 |
| 8156643 | Schwinger et al., The failing human heart is unable to use the Frank-Starling mechanism (Circ Res 1994) | «There is evidence that the failing human left ventricle in vivo subjected to additional preload is unable to use the Frank-Starling mechanism.» | 321 (la otra postura, para la nota) |
| 22227365 | Kemp y Conte, The pathophysiology of heart failure (Cardiovasc Pathol 2012) | «These include increasing cardiac output via the Frank-Starling mechanism, increasing ventricular volume and wall thickness through ventricular remodeling, and maintaining tissue perfusion with augmented mean arterial pressure through activation of neurohormonal systems.» · «Although initially beneficial in the early stages of heart failure, all of these compensatory mechanisms eventually lead to a vicious cycle of worsening heart failure.» | 56\*, regla «compensa y después daña», error IC-E14 |
| 2007704 | Kitzman et al., Failure of the Frank-Starling mechanism in HF with preserved systolic function (J Am Coll Cardiol 1991) | «Increases in left ventricular filling pressure during exercise were not accompanied by increases in end-diastolic volume, indicating a limitation to left ventricular filling.» | 317, 318, IC7 |
| 36675622 | Palazzuoli et al., EF in the HFpEF framework (J Clin Med 2023) | «it is prone to preload and afterload variability» | 313 |
| 36837412 | Roh et al., Atrial pacing-induced left atrial pressure response (Medicina 2023) | «The non-invasive echocardiographic marker E/e' reflected pacing-induced left atrial hypertension.» | 341 |
| 29621054 | Prasun y Albert, Heart rate in HFrEF (J Cardiovasc Nurs 2018) | «An elevated heart rate increases myocardial demand and decreases diastolic filling time.» | 320, 341 |
| 38560658 | Hesse et al., Target heart rate in HFrEF and AF (Am Heart J Plus 2022) | «Physiologically, a higher HR is needed to compensate for the lost 'atrial kick' that contributes to the cardiac output by coordinated atrial contractions in normal sinus rhythm.» | 309 |
| 12225726 | Redfield et al., BNP: impact of age and gender (J Am Coll Cardiol 2002) | «With both assays, BNP increased significantly with age and was significantly higher in women than men, leading to age-, gender-, and assay-specific reference ranges.» | Caso 15, IC8 |
| 23180606 | Waldréus et al., Thirst in HF: a systematic review (Eur J Heart Fail 2013) | «Thirst may be increased and experienced as distressing in patients with HF, but there is limited knowledge about the causative factors.» | 64\* (ficha) |
| 14739394 | McKinley y Johnson 2004 (ya en la bibliografía) | «Thirst is important for maintaining body fluid homeostasis and may arise from deficits in either intracellular or extracellular fluid volume.» | 64\* |

Los segundos autores de 22227365 y 29621054 se comprueban al escribir la cita Vancouver en IC2.

## Casos y resultados esperados (batería de tests)

En **estado estable** salvo que se indique. Flechas con los umbrales de siempre (= por debajo de 0,15 · ↑/↓ hasta 0,5 · ↑↑/↓↓ desde 0,5). «—»: no se comprueba en ese caso. Son flechas de partida: la calibración (IC3) dirá cuáles no caben y quedarán como `pendientes` con su motivo, como en la natremia.

| N.º | Caso | Ruedas | Escala |
| --- | --- | --- | --- |
| 1 | El corazón que falla de golpe | Daño del miocardio +1 | Minutos |
| 2 | La compensación | Daño del miocardio +1 | Días |
| 3 | El remodelado (insuficiencia con FE reducida, descompensada) | Daño del miocardio +1 | Estable (tope aceptado) |
| 4 | Insuficiencia con FE reducida leve, compensada | Daño del miocardio +0,4 | Estable |
| 5 | Hipertensión mantenida: FE conservada | Hipertensión +1 | Estable |
| 6 | FE conservada en el mayor | Edad +1, hipertensión +0,6 | Estable |
| 7 | Estenosis aórtica | Estenosis +1 | Estable |
| 8 | Fibrilación auricular rápida en un corazón sano | FA +1 | Minutos |
| 9 | Fibrilación auricular en un ventrículo rígido | FA +1, edad +1, hipertensión +0,6 | Estable |
| 10 | Taquimiocardiopatía | FA +1 | Estable |
| 11 | Descompensación por sal | Daño +0,4, sal +1 | Estable (tope aceptado si no equilibra) |
| 12 | Síndrome cardiorrenal | Daño +0,4, enfermedad renal +1 (G11; antes +0,6 con la 41 más fuerte: mismos valores) | Estable |
| 13 | Control: sal alta en un corazón sano | Sal +1 | Estable |
| 14 | Control: enfermedad renal sola | Enfermedad renal +1 (G11) | Estable |
| 15 | Control: edad sola | Edad +1 | Estable |

El caso 9 va en estado estable porque la rigidez de la edad y la hipertensión es de estado estable: en «minutos» no existiría. La fibrilación que acaba de empezar sobre un ventrículo rígido se verá en «Horas» (IC6), con la partida crónica.

### Bomba y congestión

| Caso | Contractilidad | Rigidez | Precarga | Presión de llenado | Presión venosa | Gasto cardíaco | PAM | FEVI | Remodelado | Vol. extracelular |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Falla de golpe · minutos | ↓↓ | = | ↑ | ↑ o ↑↑ | ↑ | ↓↓ | = o ↓ | ↓↓ | = | = |
| 2. Compensación · días | ↓↓ | = | ↑↑ | ↑↑ | **↑** (G14) | **↓ o ↓↓** (G17) | = o ↓ | ↓↓ | = | ↑ |
| 3. Remodelado · estable | ↓↓ | ↑ | ↑↑ | ↑↑ | ↑↑ | ↓↓ | = o ↓ | ↓↓ | ↑↑ | ↑↑ |
| 4. FE reducida compensada | ↓ | = | ↑ | ↑ | = o ↑ | = o ↓ | = | ↓ | ↑ | ↑ |
| 5. Hipertensión | = | ↑↑ | = o ↓ | **↑ o ↑↑** (G15) | = o ↑ | = o ↓ | ↑↑ | = o ↓ | = | = o ↑ |
| 6. FE conservada del mayor | = | ↑↑ | = o ↓ | ↑↑ | ↑ | = o ↓ | ↑ | = | = o ↑ | = o ↑ |
| 7. Estenosis aórtica | = o ↓ | ↑ o ↑↑ | = o ↑ | ↑↑ | ↑ | = o ↓ | **= o ↓** | = o ↓ | **= o ↑** (G16) | ↑ o ↑↑ |
| 8. FA en corazón sano · minutos | = | = | ↓ o ↓↓ | ↑ | = o ↑ | **=** (G18) | = o ↓ | = | = | = |
| 9. FA en ventrículo rígido | = o ↓ | ↑↑ | **= o ↓** (G20) | ↑↑ | ↑ | = o ↓ | = o ↑ | = o ↓ | = o ↑ | ↑ |
| 10. Taquimiocardiopatía | ↓ | = | — | ↑ | = o ↑ | = o ↓ | = o ↓ | ↓ | = o ↑ | = o ↑ |
| 11. Descompensación por sal | ↓ | = | ↑↑ | ↑↑ | ↑↑ | = o ↓ | = | ↓ | ↑ | ↑↑ |
| 12. Cardiorrenal | ↓ | = | ↑↑ | ↑↑ | ↑ | = o ↓ | = | ↓ | ↑ | ↑ o ↑↑ |
| 13. Control: sal | = | = | ↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | = | = | ↑ |
| 14. Control: renal | = | = | = o ↑ | = o ↑ | = o ↑ | = | = | = | = | = o ↑ |
| 15. Control: edad | = | ↑ | = | **=** (G19) | = | = | = | = | = | = |

### Neurohormonas y analítica

| Caso | Frecuencia | Simpático | Renina | Aldosterona | ADH | NT-proBNP | Natremia | Creatinina | Potasio | Diuresis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Falla de golpe · minutos | ↑ | ↑ o ↑↑ | ↑ | = | ↑ | ↑ o ↑↑ | = | = | = | — |
| 2. Compensación · días | ↑ | ↑ | ↑↑ | ↑↑ | ↑ | ↑↑ | = o ↓ | = o ↑ | = | ↓ |
| 3. Remodelado · estable | ↑ | ↑↑ | ↑↑ | ↑↑ | ↑ o ↑↑ | ↑↑ | ↓ | ↑ o ↑↑ | — | ↓ |
| 4. FE reducida compensada | = o ↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | ↑ | = | = | = | = |
| 5. Hipertensión | = | = | = o ↓ | = | = | **↑ o ↑↑** (G15) | = | = | = | = |
| 6. FE conservada del mayor | = | = o ↑ | = o ↑ | = o ↑ | = | ↑↑ | = | = | = | = |
| 7. Estenosis aórtica | = o ↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | ↑↑ | = | = o ↑ | = | = o ↓ |
| 8. FA en corazón sano · minutos | ↑↑ | = o ↑ | = | = | = | ↑ | = | = | = | — |
| 9. FA en ventrículo rígido | ↑↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | ↑↑ | = | = o ↑ | = | = o ↓ |
| 10. Taquimiocardiopatía | ↑↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | ↑ o ↑↑ | = | = | = | = |
| 11. Descompensación por sal | = o ↑ | = o ↑ | = o ↓ | = o ↓ | = o ↑ | ↑↑ | = o ↓ | = o ↑ | = | = o ↑ |
| 12. Cardiorrenal | = o ↑ | = o ↑ | = o ↑ | = o ↑ | = o ↑ | ↑↑ | = o ↓ | ↑↑ | ↑ | = o ↓ |
| 13. Control: sal | = | = | ↓ | ↓ | = | = o ↑ | = | = | = | = o ↑ |
| 14. Control: renal | = | = | = o ↑ | = | = | ↑ | = | ↑↑ | = o ↑ | = o ↓ |
| 15. Control: edad | = | = | = | = | = | = o ↑ | = | = | = | = |

**El caso 3 no llega al equilibrio.** Con el daño a tope, el corazón no recupera el gasto ni con toda la precarga y los péptidos no bastan: el sodio y el agua siguen subiendo. Se declara el tope del sodio y del agua, como en el caso 7 de la natremia. El caso 4 es el mismo daño, menor, y sí equilibra: esa es la lección. El caso 11 declara el tope del sodio.

**Los casos que equilibran tienen las neurohormonas casi en reposo** (regla del estado estable, C29): por eso el gasto va «= o ↓» y el simpático, la renina y la aldosterona, «= o ↑» en los casos 7, 9, 10 y 12. Si en IC3 el caso 7 o el 9 no equilibran, se declara su tope como en el caso 3 y valen las flechas firmes de la v0.1 (gasto ↓; simpático, renina y aldosterona ↑).

**La presión arterial se sostiene** (C30): la vasoconstricción la mantiene, y la hipotensión es tardía. Por eso la PAM va «= o ↓» en los casos 1, 3 y 7. El caso 9 es un hipertenso: «= o ↑».

**Celdas que no se comprueban («—»):** el potasio del caso 3 (la aldosterona lo baja y la TFG baja lo sube; se verá con los fármacos de IC6) y la precarga del caso 10 (el modelo no ve la dilatación de la taquimiocardiopatía: ver «Límites conocidos»). En el caso 15 el NT-proBNP puede subir algo: los péptidos suben con la edad en personas sanas (PMID 12225726).

### Perfil hemodinámico esperado

Con la definición del indicador (húmedo: presión de llenado ≥ 0,15; frío: gasto ≤ −0,15), el perfil entra en los tests (C41):

| Caso | Perfil |
| --- | --- |
| 1. Falla de golpe · minutos | Húmedo y frío |
| 3. Remodelado · estable | Húmedo y frío |
| 4. FE reducida compensada | Húmedo y caliente (congestión leve: compensada, no curada) |
| 11. Descompensación por sal | Húmedo y caliente |
| 8. FA en corazón sano · minutos | Húmedo y caliente (G18) |
| 13 y 14. Controles de sal y renal | Seco y caliente |
| 15. Control: edad | Seco y caliente (G19) |

En los demás no se comprueba. «Seco y frío» no tiene caso en la tabla: lo da la sal muy baja (falta de volumen) y, en la IC6, el diurético de más (G24).

**Las parejas que mejor enseñan a diferenciar:**

- **Minutos, días y estado estable** (1, 2 y 3): la misma rueda. En minutos cae el gasto y el simpático lo sostiene; en días se retiene líquido y sube la congestión; en estado estable el remodelado baja aún más la contractilidad. «Compensa y después daña».
- **Descompensada frente a compensada** (3 y 4): con poco daño, el corazón recupera casi todo el gasto con algo más de precarga; con mucho, la precarga ya no da gasto (reserva de precarga agotada) y solo da congestión.
- **FE reducida frente a conservada** (3 frente a 5 y 6): las dos con presión de llenado y NT-proBNP altos. La reducida tiene el ventrículo grande (precarga ↑↑) y la FEVI baja; la conservada, un ventrículo rígido que no es mayor de lo normal y la FEVI normal.
- **Hipertensión frente a estenosis aórtica** (5 y 7): las dos suben la poscarga y engrosan el ventrículo, pero la PAM no: alta en una, normal o baja en la otra, porque el obstáculo está antes de las arterias.
- **Fibrilación en un corazón sano y en uno rígido** (8 y 9): el ventrículo rígido depende de la contracción de la aurícula y de una diástole larga; al perderlas, el gasto cae y la congestión sube mucho más.
- **La misma sal en un corazón sano y en uno enfermo** (13 y 11): el sano la excreta porque su gasto sube (Frank-Starling); el enfermo la retiene y se congestiona. Con 4 y 11, la sal descompensa una insuficiencia que estaba compensada.
- **NT-proBNP sin insuficiencia** (14 frente a 12): el riñón enfermo sube el NT-proBNP aunque el corazón esté bien; con insuficiencia cardíaca, se suman.
- **Bajo gasto o congestión** (perfil del indicador): 1 húmedo y frío; 4 húmedo y caliente, con congestión leve; 11 húmedo y caliente; 3 húmedo y frío.
- **Congestión sin ganar líquido** (1 frente a 2): en minutos la presión de llenado sube sin que cambie el volumen (el ventrículo se vacía peor y el simpático cierra las venas); en días se suma el líquido retenido.

### Notas «La fisiología» (borrador para Fable 5.2)

| Caso | Nota |
| --- | --- |
| 1 | El ventrículo dañado expulsa menos sangre en cada latido: cae el gasto y lo que no sale se queda dentro y sube la presión de llenado. El simpático sube la frecuencia y cierra las arterias y las venas: sostiene la presión y manda más sangre al corazón. Todavía no ha cambiado el volumen |
| 2 | El riñón recibe menos sangre y «cree» que falta volumen: retiene sodio y agua. El volumen de más llena el ventrículo (precarga) y, por Frank-Starling, devuelve algo de gasto; con tanto daño, poco. El precio es la congestión |
| 3 | Las hormonas que sostenían el gasto, mantenidas, dañan el músculo: el ventrículo se dilata, se vuelve fibroso y se contrae aún peor. Es el círculo vicioso de la insuficiencia con FE reducida |
| 4 | Con poco daño, un poco más de volumen basta para que el corazón recupere el gasto. La presión de llenado y el NT-proBNP quedan algo altos: la insuficiencia está compensada, no curada |
| 5 | La presión alta mantenida engrosa la pared del ventrículo, que se vuelve rígida. Se contrae bien (FEVI normal), pero para llenarse necesita más presión: es la insuficiencia con FE conservada |
| 6 | La edad añade rigidez a la de la hipertensión. El ventrículo se contrae bien y no es mayor de lo normal, pero para llenarse necesita más presión: la FEVI es normal y aun así hay congestión. Es la forma más frecuente en mayores |
| 7 | La válvula estrecha obliga al ventrículo a apretar más para sacar la sangre. Se engrosa como en la hipertensión y se llena más para compensar, pero la presión de las arterias no sube: el obstáculo está antes de ellas |
| 8 | En la fibrilación la aurícula no se contrae y el ventrículo late deprisa e irregular: se llena menos. Un corazón sano lo tolera; el gasto apenas baja |
| 9 | Un ventrículo rígido necesita la contracción de la aurícula y tiempo para llenarse. La fibrilación le quita las dos cosas: el gasto cae y la presión de llenado se dispara. Una fibrilación puede descompensar a quien estaba estable |
| 10 | Una frecuencia rápida durante semanas debilita el ventrículo (taquimiocardiopatía). Al controlar la frecuencia o el ritmo, se recupera |
| 11 | Con el corazón enfermo, la sal de más no se excreta: se queda como volumen, sube la presión de llenado y aparece la congestión. Es una causa frecuente de ingreso |
| 12 | El riñón enfermo retiene más sodio y agua, y la congestión de las venas lo empeora a su vez. La creatinina sube por las dos cosas, y el NT-proBNP también por el riñón |
| 13 | En un corazón sano, la sal de más sube un poco el volumen y la precarga; el gasto sube, las arterias se llenan y el riñón la excreta. La presión de llenado apenas cambia |
| 14 | El NT-proBNP se elimina por el riñón: con la TFG baja sube aunque el corazón esté bien. Antes de leerlo, mira la creatinina |
| 15 | Con los años el ventrículo se vuelve algo más rígido, pero la edad sola no da insuficiencia cardíaca |

## Errores frecuentes y matices (IC-E1…E14)

Mismo criterio que en los otros temas: el motor sigue la fisiología estándar y la nota explica el matiz.

| # | Planteamiento simplificado | Fisiología estándar | En el simulador |
| --- | --- | --- | --- |
| IC-E1 | Insuficiencia cardíaca = corazón que no se contrae | Casi la mitad tiene la FEVI normal: el problema es que el ventrículo no se llena (30917641) | Casos 5 y 6 |
| IC-E2 | FEVI normal = corazón sano | La FEVI mide la contractilidad frente a la carga, no el llenado (9822173, 26124691) | FEVI separada de la presión de llenado |
| IC-E3 | Si sobra líquido, el riñón debería eliminarlo | Las arterias están poco llenas porque el gasto es bajo: el riñón retiene (2193561, 26239456) | Regla «el volumen llena las arterias a través del corazón» (322) |
| IC-E4 | La respuesta neurohormonal es el problema | Al principio compensa; mantenida, daña (27708278, 20427988) | Casos 1, 2 y 3 |
| IC-E5 | Más volumen, siempre más gasto | En el corazón que falla la curva de Frank-Starling es más baja y más plana, y el ventrículo ya trabaja lleno: se agota la reserva de precarga y más volumen da sobre todo congestión (128034, 16624328). El mecanismo en sí se conserva (8772688) | Relación 321; casos 3 y 4 |
| IC-E6 | La creatinina sube por el bajo gasto | En la descompensada pesa más la congestión venosa (19215833) | Relación 325; caso 12 |
| IC-E7 | NT-proBNP alto = insuficiencia cardíaca | Sube también con la enfermedad renal y la fibrilación auricular (15689309, 16919342) | Relaciones 337 y 338; casos 8 y 14 |
| IC-E8 | Hiponatremia en la insuficiencia = falta de sodio | Sobra sodio y sobra más agua: es dilucional, por ADH no osmótica (26239456, 20653716) | Caso 3 |
| IC-E9 | La congestión empieza con los síntomas | La presión de llenado sube días o semanas antes (17113398) | Presión de llenado como salida propia |
| IC-E10 | Hipertensión y estenosis aórtica hacen lo mismo | Las dos sobrecargan el ventrículo, pero la estenosis no sube la presión arterial (26926974) | Casos 5 y 7 |
| IC-E11 | La disnea de esfuerzo es falta de forma | En la FE conservada la presión de la aurícula sube con el esfuerzo (36917048) | Fase IC7 |
| IC-E12 | El betabloqueante empeora la insuficiencia | En minutos baja la contractilidad; mantenido, frena el remodelado (24623099) | Fase IC6 |
| IC-E13 | Si hay congestión, es que se ha ganado líquido | No siempre: el simpático cierra las venas y pasa sangre al tórax; más de la mitad de los ingresos llegan sin aumento de peso (23504401, 35290092) | Relación 342; caso 1 |
| IC-E14 | Bajo gasto = presión baja | La vasoconstricción sostiene la presión; la hipotensión es tardía (22227365) | Relaciones 53 y 340; casos 1 y 3 |

## Qué se reutiliza

| Qué | Cuánto | Cómo |
| --- | --- | --- |
| Causas | 3 de 7 (sal, edad, enfermedad renal) | Mismo id; la enfermedad renal con nombre y explicación del tema |
| Mecanismos | 16 de 21 | Mismo id y misma ficha «Qué es»; «La mueven» y «Mueve a» se calculan de las relaciones del tema |
| Salidas y analítica | 12 de 16 (agua, sodio, volumen extracelular, gasto, RVP, PAS, PAD, PAM, natremia, creatinina, potasio, sodio urinario) | Igual |
| Relaciones | 56 de 101 | Mismo número, signo y PMID; 8 con asterisco (7 como en la natremia y la 56\*) |
| Fármacos y ejercicio (IC6 e IC7) | 84, 85, 82, 83, 87, 88, 89, 91; 94–99, 107–111, 116 | Tal cual; bloqueos nuevos del remodelado en números propios |
| Motor | Todo: suma, acumuladores (dos), modula con origen mecanismo (como la 236; aquí la 321 y la 343), bloquea, fija, umbrales, asimetría, tres escalas (y «Horas» en IC6) | Sin cambios de cálculo |
| Interfaz | Registro de temas, mandos, fichas, analítica, casos, retos, avisos de tope declarados, letra grande, temas Retro y Clásico, PWA | Solo se añade lo de «Qué necesita el motor» |

## Qué necesita el motor y la interfaz

El motor es genérico desde la N2 y casi todo lo que pide este tema ya existe. Lo nuevo:

1. **Archivo nuevo de la biblioteca** `src/fisiologia/corazon.ts` con los nodos y las relaciones 301–343, y sus frases en `bibliografia.ts`. No se cambia ninguna relación existente. Las relaciones entran ya con PMID, cita y frase (`tests/biblioteca.test.ts` y `tests/fuentes.test.ts` recorren toda la biblioteca), y los artículos solo entran en la bibliografía cuando el tema los usa («no hay citas sin usar»): los candidatos de IC6–IC8 esperan a su fase (C40).
2. **Tema en construcción** (`src/temas/en-construccion.ts`) durante IC2 e IC3: tests de modelo, `calibrar`, `fuentes` y `cotejar` lo incluyen; la interfaz no.
3. **La 56\* reasignada** (volemia → precarga), con su frase en `Modelo.frases`, y las 7 reasignaciones que ya hace la natremia, con frase propia (las de este documento).
4. **Escala por tema**: la 77\* en «minutos» aquí y en «días» en la natremia. Ya se puede (la escala es de cada tema).
5. **Avisos de tope declarados** (`fueraDeRango.casos: 'declarados'`): caso 3 (agua y sodio) y caso 11 (sodio); los casos 7, 9 y 12 solo si IC3 demuestra que no equilibran.
6. **Vista central nueva** (`vista.central: 'corazon'`, fase IC4): el ventrículo (tamaño = precarga, grosor de la pared = rigidez, cuánto se vacía = FEVI), el pulmón con líquido (presión de llenado) y las venas y los tobillos (presión venosa y volumen extracelular). Tres precisiones para el encargo de IC4 (C43): el grosor de la pared vale para la rigidez de la hipertensión y la estenosis, pero la dilatación del remodelado se dibuja con la precarga y el remodelado, no con el grosor; el vaciado (FEVI) y el tamaño (precarga) tienen que leerse a la vez; y la aurícula izquierda lleva dibujo propio, porque ahí «vive» la presión de llenado y ahí se ve la fibrilación. Entregable: la tabla «valor del modelo → propiedad visual».
7. **Indicador principal nuevo** (`vista.indicador: 'perfil'`): el plano congestión × perfusión con los cuatro perfiles (P6). Es de interfaz: una función pura del tema (presión de llenado y gasto → cuadrante) con su test y con el perfil esperado de los casos (C41, C42). No toca el motor.
8. **Bloqueos nuevos en IC6**, en números propios (350–369): el ARA-II sobre la 329 y el betabloqueante sobre la 331. **No se amplían las listas de la 88 ni de la 89**: aunque `filtrarReferencias` las dejaría iguales en los otros temas, la instantánea de la hipertensión compara el modelo como datos.
9. **«Horas» en IC6** (`parametros.horizonteHoras`): descompensación aguda con diurético de asa intravenoso, partida aguda o crónica, como en la natremia. **Pendiente para IC6 (C44):** «Horas» pone encima de la partida solo los tratamientos y el ejercicio (`encimaDeHoras`); los desencadenantes de una descompensación (una fibrilación rápida que empieza, una transgresión de sal) son ruedas de causa y hoy irían en la partida. Se decide entonces si un nodo de causa puede marcarse como desencadenante o si lleva un mando propio, como los del día de la prueba de la natremia. Sin cambios de motor en IC1–IC5.
10. **La hipertensión y la natremia, idénticas.** Las dos instantáneas se pasan en cada fase sin regenerarlas; `tests/temas.test.ts` vigila el tema nuevo como a los otros. En cada fase, además, `npm run fuentes` y `npm run fuentes -- natremia` no deben cambiar sus documentos, y no se tocan las frases comunes de las 56, 63, 64, 69, 76 y 77 (las de este tema van en `Modelo.frases`).
11. **Parámetros del motor propios** (C10): se parte de los de la natremia (paso 0,005, horizonte de «días» 0,45). Con la 77\* en minutos y la 340, los bucles del simpático y los dos acumuladores oscilan: si un caso no converge, se baja el paso, y el test de casos exige `convergido` en todos.

**Combinar temas** no se hace: un paciente con hipertensión e insuficiencia a la vez se representa con la rueda «Hipertensión mantenida» de este tema.

## Plan de fases

| Fase | Contenido | Modelo recomendado |
| --- | --- | --- |
| IC1 · Modelo (este documento) | Propuesta con relaciones, frases cotejadas, casos y preguntas | Opus 5.5 (hecho) |
| IC1b · Revisión | Revisión fisiológica de la propuesta (`docs/insuficiencia-cardiaca/revision-ic1-fable.md`, C1–C44) y v0.2 de este documento | Fable 5.2 en una sesión aparte (hecho) |
| IC2 · Modelo como datos | `corazon.ts` (301–343), frases en la bibliografía, tema en construcción, 15 casos como tests (con `convergido` y el perfil), cotejo con `npm run cotejar` | Opus 5.5 |
| IC3 · Calibración | Intensidades hasta que pasen los casos; tabla de ajustes (relación, antes, después, motivo) y celdas pendientes para Edu | Opus 5.5; revisión de la calibración con Fable 5.2 |
| IC4 · Diseño de la vista | Encargo redactado (`docs/insuficiencia-cardiaca/encargo-ic4-diseno.md`, 27 nov 2026, con los valores de la IC3c): corazón, aurícula, pulmón, venas y el indicador «perfil», para un artefacto de diseño con el sistema de diseño «Radiostasis» | **Modo diseño de claude.ai** (encargo redactado con Opus 5.5) |
| IC5 · Pantalla y fichas | Registro del tema, vista, indicador, fichas y «Qué mirar»; textos provisionales | Opus 5.5; textos con Fable 5.2; retoques pequeños de interfaz con Sonnet 5.5 |
| IC6 · Tratamientos | IECA, ARA-II, ARNI, betabloqueante, antagonista de mineralocorticoides, iSGLT2, asa (y tiazida); «Horas» para la descompensación; abandono del tratamiento | Opus 5.5; borrador revisado por Fable 5.2 |
| IC7 · Ejercicio | Sesión aeróbica en la insuficiencia, rehabilitación cardíaca, capacidad funcional, disnea de esfuerzo | Opus 5.5; búsqueda de fuentes en una sesión aparte; revisión con Fable 5.2 |
| IC8 · Uso docente | Retos, notas de interacción, valores orientativos (NT-proBNP, FEVI, natremia, creatinina, potasio) | Opus 5.5; textos con Fable 5.2 |

## Preguntas para Edu

| # | Pregunta | Opción recomendada | Alternativas |
| --- | --- | --- | --- |
| P1 | ¿Las 7 causas? (daño del miocardio juntando infarto y miocardiopatía dilatada; hipertensión mantenida; estenosis aórtica; fibrilación auricular rápida; sal; edad; enfermedad renal) | **Sí**, con infarto y miocardiopatía en una rueda, como en la natremia la insuficiencia cardíaca y la cirrosis | Separarlas (dos ruedas que hacen lo mismo); añadir insuficiencia mitral o miocardiopatía hipertrófica o amiloidosis (más nodos) |
| P2 | ¿El volumen como en la natremia (agua, sodio, extracelular, volumen circulante efectivo) y no como en la hipertensión (volemia)? | **Sí**: deja ver a la vez edemas e hiponatremia dilucional, y reutiliza el riñón de la natremia | Volemia: más simple, pero sin natremia propia ni edemas |
| P3 | ¿El volumen llena las arterias solo a través del corazón (sin la 214)? | **Sí**: es la lección de Schrier dicha como camino | Importar la 214 con intensidad baja |
| P4 | ¿Precarga (volumen) y presión de llenado separadas? | **Sí**: sin ellas no se distingue el ventrículo dilatado del rígido | Un solo nodo «precarga» (se pierde la FE conservada) |
| P5 | ¿Remodelado como mecanismo de estado estable, que mueven la angiotensina II, la actividad mineralocorticoide y el simpático? | **Sí**: enseña «compensa y después daña» y prepara IC6 (IECA y espironolactona lo frenan sin cambios) | Sin remodelado: el estado estable sería igual que «días» |
| P6 | ¿Indicador principal? | **Perfil hemodinámico** (congestión × perfusión, cuatro perfiles) | Presión arterial (como la hipertensión) o FEVI |
| P7 | ¿El abandono del tratamiento? | **En IC6**, como comparación «con y sin tratamientos» y como reto («Horas» no quita fármacos) | Una rueda de causa «adherencia» que modula los fármacos (cambio de motor) |
| P8 | ¿«Horas» para la descompensación aguda y el diurético intravenoso en IC6? | **Sí**, como en la natremia | Sin «Horas»: el diurético solo en «días» y estado estable |
| P9 | ¿Aceptar las fuentes en animales (316, 319, 321) y el respaldo indirecto (313, 64\*)? | **Sí**, buscando en IC2 artículos en humanos para la 316 y la 321 | Quitar la 313 (FEVI solo de la contractilidad) |
| P10 | Id del tema en la dirección | **`#tema=insuficiencia-cardiaca`**, nombre corto «Insuficiencia cardíaca» | `#tema=ic` (más corto, menos claro) |
| P11 | ¿Topes aceptados en el caso 3 (y en el 11 si no equilibra)? | **Sí**, declarados | Bajar el daño del caso 3 para que equilibre (se pierde la descompensación) |
| P12 | Numeración de las fases siguientes | **301–339** modelo, **340–359** tratamientos, **360–379** ejercicio, **380–399** reserva (cambiada en la v0.2: ver «Decisiones de Edu») | — |
| P13 | ¿Tensión arterial en este tema? | **Sí**, PAS, PAD y PAM como salidas (la PAM es la poscarga y la hipotensión es signo de bajo gasto) | Quitarla y dejar la poscarga sola |

## Decisiones de Edu

Edu pidió el 27 nov 2026 completar el tema siguiendo las recomendaciones, sin consultarle cada paso. Quedan aprobadas las opciones recomendadas de la propuesta y las opciones principales de la revisión de Fable 5.2.

### Propuesta (27 nov 2026)

| # | Pregunta | Decisión |
| --- | --- | --- |
| P1 | Las 7 causas | Aprobada. La FE conservada de la obesidad y la diabetes queda fuera y se dice en «Límites» (C36) |
| P2 | El volumen como en la natremia | Aprobada |
| P3 | El volumen llena las arterias solo a través del corazón (sin la 214) | Aprobada, con la 340: la resistencia también cuenta en el llenado arterial (C1) |
| P4 | Precarga y presión de llenado separadas | Aprobada, con la regla del obstáculo al llenado y la 341 (C3) |
| P5 | Remodelado de estado estable | Aprobada; solo por encima de 0 (C4) |
| P6 | Indicador principal | Perfil hemodinámico, definido como función de la presión de llenado y el gasto (C42) |
| P7 | Abandono del tratamiento | En IC6 |
| P8 | «Horas» en IC6 | Aprobada, con la nota de los desencadenantes (C44) |
| P9 | Fuentes en animales y respaldo indirecto | Aprobada. La 313 y la 64\* dejan de ser indirectas y la 321 gana fuentes en humanos; la 316 entra débil con respaldo solo en animales, como la 63 |
| P10 | Id del tema | `#tema=insuficiencia-cardiaca`, nombre corto «Insuficiencia cardíaca» |
| P11 | Topes aceptados | Caso 3 (agua y sodio) y caso 11 (sodio); los casos 7, 9 y 12 solo si IC3 demuestra que no equilibran |
| P12 | Numeración | **Cambiada**: 301–349 modelo, 350–369 tratamientos, 370–389 ejercicio, 390–399 reserva |
| P13 | Tensión arterial como salida | Aprobada, con la PAM «= o ↓» en los casos 1, 3 y 7 (C30) |

### Revisión de Fable 5.2 (aprobadas el 27 nov 2026)

| # | Decisión | Dónde |
| --- | --- | --- |
| 1 | Relación nueva 340: la resistencia cuenta en el llenado arterial | C1, relación 340 |
| 2 | Regla del obstáculo al llenado, relación nueva 341 y 339 fuerte | C3 |
| 3 | Relación nueva 342: venoconstricción | C6 |
| 4 | Modulador nuevo 343: desajuste de poscarga | C7 |
| 5 | Remodelado y rigidez solo por encima de 0 | C4, relaciones 329–331 |
| 6 | Péptidos débiles de partida; si no cabe en IC3, la 333 pasa a modulador de las 29 y 36 | C5 |
| 7 | 303 y 305 en minutos | C8 |
| 8 | Intensidades de partida: 55 fuerte, 316 débil, 321 a 0,9; riñón y agua, las calibradas de la natremia; 77\* sin umbral | C2, C12, C23 |
| 9 | Regla del estado estable y flechas de los casos 7, 9, 10 y 12 | C9, C29 |
| 10 | PAM «= o ↓» en los casos 1, 3 y 7; «= o ↑» en el 9 | C30 |
| 11 | Precarga de los casos 6, 7, 8, 9 y 10 y demás celdas | C31, C32 |
| 12 | Fuentes nuevas y texto de Frank-Starling | C13–C22, C26–C28, C34 |
| 13 | 316 solo con respaldo en animales, débil | C14 |
| 14 | Errores frecuentes IC-E13 e IC-E14; notas de los casos 1, 6 y 7 | C33, C35, C39 |
| 15 | Perfil hemodinámico como función de dos valores, en los tests | C41, C42 |
| 16 | Precisiones del dibujo, parámetros propios, comprobaciones de «idénticas» y nota de los desencadenantes | C10, C40, C43, C44 |

Lo que queda abierto para IC3, sin volver a preguntar: si la 333 pasa a modulador (C5), si la 340 se cambia por la 65 y la 70 porque su bucle no converge (C1, C10) y qué casos declaran tope (P11). Cada cosa se anota en la tabla de ajustes de la calibración.

## Límites conocidos

- El modelo no está calibrado: las intensidades son de partida y se ajustan con los 15 casos en IC3. Las flechas de los casos son una expectativa razonada; la revisión de Fable 5.2 las contrastó con un prototipo sin calibrar (v0.2), no con una calibración.
- **Precarga y presión de llenado** son una simplificación de la curva presión-volumen: no hay relajación activa ni interdependencia de los ventrículos. La presión de llenado es la de la izquierda; la derecha se ve solo como presión venosa.
- **El ventrículo derecho** no es un nodo: la insuficiencia derecha primaria (pulmonar) queda fuera.
- **La FEVI** sale de la contractilidad y algo de la poscarga; no se calcula como volumen sistólico entre volumen telediastólico, y la «FE ligeramente reducida» y la «FE mejorada» no tienen casos propios.
- **La fibrilación auricular** es una rueda de frecuencia y llenado: el modelo no ve la irregularidad del ritmo ni el riesgo de embolia.
- **Los péptidos natriuréticos** no tienen una resistencia a su acción que cambie con la gravedad (en la insuficiencia descompensada el riñón responde menos, PMID 12925036): la 333 es débil siempre. Tampoco dependen de la obesidad, que los baja.
- **La FE conservada del simulador** es la del ventrículo rígido por presión y por edad; la de la obesidad y la diabetes queda fuera.
- **La taquimiocardiopatía** baja la contractilidad, pero el modelo no ve su dilatación: la precarga del caso 10 no se comprueba.
- **El perfil «seco y frío»** no tiene caso en la tabla: lo da la sal muy baja (falta de volumen) y, en la IC6, el diurético de más (G24).
- **El volumen circulante efectivo** junta en un nodo lo que ven los barorreceptores y el riñón (gasto y resistencia); no hay barorreflejo aparte ni natriuresis por presión.
- **Precarga** es a la vez el tamaño del ventrículo y el estiramiento que da gasto: la dilatación del remodelado entra por ella.
- **Isquemia aguda y shock cardiogénico** no se modelan como tales: el caso 1 es un daño súbito, no un infarto con su evolución.
- **Síndrome cardiorrenal** simplificado: bajo gasto (76\*) y congestión venosa (325); sin inflamación ni neurohormonas renales propias.
- La natremia sale de una suma (sodio menos agua), como en su tema: vale para las flechas, no para mmol/L. Lo mismo el NT-proBNP: la flecha no es una cifra en pg/mL (los valores orientativos llegan en IC8).
- El potasio no ve el paso entre células y plasma ni los fármacos (hasta IC6).
- Las frases son del resumen (salvo la de la 56\*). Los artículos con texto completo en PubMed Central se leerán enteros al construir; las cifras de las notas (el 30 % del llenado por la aurícula, el 3 % de estenosis aórtica por encima de los 65 años, los cortes de la FEVI) tienen frase cotejada; ninguna otra cifra entra en las fichas sin ella.
