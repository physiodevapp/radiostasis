# Radiostasis — instrucciones para Claude Code

Radiostasis es un simulador web docente para entender las causas de la hipertensión arterial girando «ruedas» de causa y viendo cómo responden los mecanismos, los vasos, la presión y la analítica. Es el primer tema de un motor genérico que después tendrá más temas (natremia, insuficiencia cardíaca…), fármacos, ejercicio y modos docentes.

Autor: Edu (fisioterapeuta y desarrollador web autodidacta, GitHub `physiodevapp`). Idioma del proyecto y de la interfaz: español de España.

## Reglas de trabajo con Edu

- **Avísale siempre que convenga cambiar de modelo, abrir una sesión nueva, volver a claude.ai (modo conversación o modo diseño) o pasar una revisión a otro modelo.** Es una pauta suya para todo el proyecto, incluidas las ampliaciones. Ejemplos: la redacción de textos docentes se revisa con Fable 5.2 en una sesión aparte; los retoques pequeños de interfaz pueden ir con Sonnet 5.5.
- Edu trabaja solo desde el móvil (Pixel 8) con pantalla externa y teclado. No tiene entorno local: todo debe poder probarse en el navegador y desplegarse sin pasos manuales en un ordenador.
- Antes de cambiar el modelo fisiológico (signos, intensidades, relaciones), díselo y explica el motivo: es contenido docente y él lo valida.

## Primera tarea: alinear con PhysiQ

Este simulador puede acabar siendo un satélite del ecosistema PhysiQ (hub PWA en el repo `physiodevapp/physiq`, satélites en repos propios). Antes de elegir tecnología, revisa ese repo (pide acceso si no lo tienes) y sigue sus convenciones de stack, estructura y despliegue. Si no hay acceso o no hay convención clara, propón a Edu:

- Vite + TypeScript, interfaz con SVG.
- Motor en TypeScript puro, sin dependencias de interfaz, con tests en Vitest.
- PWA desplegada en Cloudflare Workers (ver «Despliegue»).

## Despliegue (Cloudflare)

Como en `physiodevapp/dualkinema` y `physiodevapp/orbicula`.

**Estado:** el Worker `radiostasis` está conectado al repo con Workers Builds desde el 14 nov 2026, con Production y Preview activados en *Domains → Worker URL*. Una rama solo tiene previsualización tras su primer push posterior a la conexión.

**Repo nuevo (20 nov 2026):** `physiodevapp/radiostasis` empezó de cero con un único commit (v0.7.0), sin la historia anterior, que queda archivada en el repo privado `physiodevapp/radiostasis-archivo` (no se toca ni se publica). El Worker se reconectó al repo nuevo ese día; tras reconectar, hace falta un push para que construya.

- Configuración en `wrangler.jsonc` (nombre `radiostasis`, `assets.directory: ./dist`, bloque `previews: {}`, que `wrangler preview` exige aunque vaya vacío). En Workers Builds: build `npm run build`; despliegue `npx wrangler deploy`; previsualización `npx wrangler preview`; *Enable Preview Builds* activado; direcciones públicas activadas en *Domains → Worker URL* (Production y Preview).
- Producción (`main`): https://radiostasis.edu-gamboa-rodriguez.workers.dev
- Previsualización de cada rama: `https://<rama>-radiostasis.edu-gamboa-rodriguez.workers.dev` (rama en minúsculas, lo que no sea letra o número cambiado por `-`). **Indica siempre esta URL a Edu al terminar una fase.**
- El pie muestra versión, rama y commit (`WORKERS_CI_BRANCH`, `WORKERS_CI_COMMIT_SHA`, ver `vite.config.ts`) para comprobar que la previsualización abierta es la última.
- `base: './'`: la misma build sirve en la raíz y en un subdirectorio (p. ej. dentro de PhysiQ).
- GitHub Actions (`.github/workflows/ci.yml`) pasa tipos, tests y build en cada push y PR; no despliega.
- Desde el entorno en la nube de Claude Code, `*.workers.dev` puede no ser accesible: la comprobación en el móvil la hace Edu.
- Si las ramas no construyen (la previsualización dice «There is nothing here yet» o no aparece ningún build en *Deployments*), mira si el Worker dice «disconnected from your Git account» en *Settings → Build* y da acceso a la app de Cloudflare al repo con *Manage* en GitHub. Después hace falta un push nuevo a la rama.
- No se fusiona en `main` sin que Edu lo pida.

## Documentación (léela antes de empezar)

| Archivo | Qué contiene |
| --- | --- |
| `docs/modelo-v2.1.md` | Modelo fisiológico revisado: 12 causas, 17 mecanismos, 6 salidas, analítica, 73 relaciones, tabla de 12 casos con resultados esperados, errores frecuentes y matices (D1–D6), avisos de realismo |
| `docs/diseno.md` | Diseño cerrado: distribución, componentes, dos temas, animaciones y accesibilidad |
| `docs/plan.md` | Alcance de la v1, hitos de construcción y lo que queda fuera |
| `docs/revision-fichas-3d.md` | Todos los textos de las fichas, capas y animaciones para revisarlos con Fable 5.2. Se genera con `npm run revision-fichas` desde `src/temas/hipertension/fichas.ts`; no se edita a mano |
| `docs/notas-interaccion.md` | Notas de interacción entre causas (fase 6): qué muestra el modelo en cada pareja y fuentes con PMID |
| `docs/retos.md` | Los 10 retos del modo reto (fase 6). Se genera con `npm run revision-retos` desde `src/temas/hipertension/retos.ts`; no se edita a mano |
| `docs/natremia/propuesta-modelo.md` | Tema de natremia: modelo v0.2 aprobado (fase N1), con «Qué necesita el motor para que dos temas compartan mecanismos» y el plan de fases N1–N7 |
| `docs/natremia/calibracion.md` | Calibración del tema de natremia (fases N3, N6 y N7): ajustes con valor de partida, nuevo y motivo, cambios de parámetros y resultados pendientes de decisión de Edu |
| `docs/natremia/fuentes.md` | Fuentes de las 72 relaciones de la natremia. Se genera con `npm run fuentes -- natremia`; no se edita a mano |
| `docs/natremia/revision-n3-fable.md` | Revisión de Fable 5.2 de la calibración de la N3: decisiones D1–D14, aprobadas y aplicadas el 24 nov 2026 |
| `docs/natremia/revision-d9-fable.md` | Revisión de Fable 5.2 de la recalibración D9: decisiones E1–E13, aprobadas y aplicadas el 24 nov 2026; reglas de redacción para las fichas de la N5 |
| `docs/natremia/encargo-n4-diseno.md` | Encargo para el modo diseño de claude.ai de la fase N4 (vista de la natremia): sistema visual, distribución, estados del modelo y entregables |
| `docs/natremia/revision-fichas.md` | Textos de la natremia (fichas, «Qué mirar», textos de la vista y animación) para revisarlos con Fable 5.2. Se genera con `npm run revision-fichas -- natremia`; no se edita a mano |
| `docs/natremia/prototipo/*.dc.html` | Copia del lienzo de diseño de la N4 (cinco pantallas). Referencia visual, como `docs/prototipo/` |
| `docs/natremia/vista-n4.md` | Diseño de la vista de la natremia (fase N4): enlaces al lienzo y al sistema de diseño, tabla «valor del modelo → propiedad visual» y correcciones para programarla en la N5 |
| `docs/natremia/revision-cerebro-fable.md` | Revisión de Fable 5.2 de la célula del cerebro en «Días» (B1–B8); aplicada el 25 nov 2026 (227 por debajo de 0 en 1,35; 229 en 1) |
| `docs/natremia/propuesta-n6.md` | Fase N6 (tratamientos): borrador de la escala «Horas», los 8 tratamientos, las relaciones 237–250, el aviso de corrección rápida y los casos 15–33 |
| `docs/natremia/revision-n6-fable.md` | Revisión de Fable 5.2 de la N6: decisiones R1–R20, aprobadas por Edu el 25 nov 2026 (mandan sobre el borrador); casos 15–36. Aplicada en la N6b (`docs/natremia/calibracion.md`, sección N6) |
| `docs/natremia/revision-horas-fable.md` | Revisión de Fable 5.2 de la calibración de «Horas» (N6b): decisiones H1–H12, aprobadas por Edu el 25 nov 2026 y aplicadas en la N6c |
| `docs/natremia/propuesta-n7.md` | Fase N7 (ejercicio): borrador de las ruedas de ejercicio, el sudor, las relaciones 251–258, los casos y el aviso de hiponatremia del ejercicio |
| `docs/natremia/revision-n7-fable.md` | Revisión de Fable 5.2 de la N7: decisiones S1–S24, aprobadas por Edu el 26 nov 2026 (mandan sobre el borrador); relaciones 259 y 260, casos 37–48. Aplicada en la N7b (`docs/natremia/calibracion.md`, sección N7b) |
| `docs/natremia/revision-n7b-fable.md` | Revisión de Fable 5.2 de la calibración del ejercicio (N7b): decisiones K1–K11; aprobadas por Edu el 26 nov 2026 con la opción principal (también K6, el umbral 0,3 de la 258) y aplicadas en la N7b' (`calibracion.md`) |
| `docs/natremia/encargo-n7-diseno.md` | Encargo para el modo diseño de claude.ai (N7c): colocar la salida «sudor» en la vista de agua y sodio, con los conflictos de coordenadas, los casos 38, 40, 46 y 47 y los entregables |
| `docs/natremia/capturas-n7c/` | Capturas de la N7c (móvil 412×915, escritorio 1366×768 y escritorio con letra grande a 1366, 1920 y 1280): casos 38, 39, 40, 46 y 47 en «Horas», pestaña «Ejercicio», ruedas fuera de «Horas», aviso y la hipertensión sin cambios; en `antes/`, las de antes de los retoques de letra grande (`node scripts/capturas-n7c.mjs`) |
| `docs/natremia/capturas-n6c/` | Capturas de la N6c (móvil 412×915 y escritorio): SIADH con hipertónico en «Horas», dosis baja, partida aguda, precaución, pestaña «Tratamientos», suero fuera de «Horas» y la hipertensión sin cambios (`node scripts/capturas-n6c.mjs`) |
| `docs/natremia/revision-n1-fable.md` | Revisión fisiológica de la N1 por Fable 5.2; su sección 7 (M1–M10) es la base del motor compartido (N2) |
| `docs/prototipo/*.dc.html` | Prototipo del lienzo de diseño (4 pantallas). Referencia visual: el marcado y los estilos se pueden portar, pero el formato `.dc.html` no funciona fuera del lienzo |
| `docs/fuentes.md` | Fuentes de cada relación (PMID, cómo se comprobó y la frase literal que la respalda) y bibliografía. Se genera con `npm run fuentes` desde la bibliografía común (`src/fisiologia/bibliografia.ts`) y las relaciones del tema; no se edita a mano |

## Principios del motor

- El modelo de cada tema es **datos** (JSON o TS tipado), separado del motor y de la vista. Corregir un signo no debe tocar código de interfaz.
- La tabla de casos de `docs/modelo-v2.1.md` es la **batería de tests**: cada caso es un test que compara flechas con los umbrales definidos (= por debajo de 0,15 · ↑/↓ hasta 0,5 · ↑↑/↓↓ desde 0,5).
- Las fuentes son solo de PubMed (Edu no tiene los manuales): cada relación del tema, también las de fármacos y ejercicio, cita en `pmid` los artículos que la respaldan, comprobados en PubMed y con su cita en la bibliografía común (`src/fisiologia/bibliografia.ts`), y `fuente` vale «PubMed» (un test lo vigila). Cada relación guarda además en `frases` la frase literal que la respalda, cotejada con un script contra el resumen o el texto completo de PubMed Central (E-utilities de NCBI); el test también lo vigila. Una relación nueva sin artículo no entra en el modelo sin que Edu la valide como supuesto. Los textos docentes son propios: no resumen material docente de terceros.
- **Varios temas, un motor (fase N2).** Los nodos y las relaciones viven una sola vez en la biblioteca común (`src/fisiologia/`), con su número, sus PMID y su frase (`bibliografia.ts`). Cada tema los importa (`src/fisiologia/importar.ts`): se comparte el nodo (qué es) y sus entradas son de cada tema. Común: signo, PMID y frase. De cada tema: nombre, etiquetas, frecuencia, explicación y código del nodo; intensidad, `intensidadNegativa`, umbral, escala y variante de la relación (con `cambios` al importar o con `aplicarAjustes` y su tabla de motivos); y el origen o el destino reasignado (relación con asterisco, `reasignada`), que exige explicación y frase propias del tema (`Modelo.frases`). Las listas de `modula` y `bloquea` se filtran a las relaciones del tema (`filtrarReferencias`). `tests/temas.test.ts` vigila todo esto en cada tema del registro. Si se corrige un signo, cambia en todos los temas.
- **Registro de temas** (`src/temas/registro.ts`): un objeto `Tema` (modelo, fichas, vista, analítica, valores, retos, términos y orden de los mandos) por tema; la interfaz no importa ningún tema por su nombre. La dirección lo elige con `#tema=<tema>` (`t=` es la escala); sin `tema=`, la hipertensión, cuyos enlaces no cambian. Lo que se guarda en el dispositivo y depende del tema usa `claveDelTema` (la hipertensión conserva sus claves).
- **Scripts por tema**: `npm run fuentes|revision-fichas|revision-retos|calibrar|cotejar -- <tema>`; sin tema, la hipertensión. Rutas y modelo sin calibrar de cada tema en `scripts/temas.ts`. `npm run cotejar` comprueba con E-utilities que cada frase está literalmente en PubMed (necesita red; en la nube, con `NODE_USE_ENV_PROXY=1`).
- **Temas en construcción** (`src/temas/en-construccion.ts`): temas con modelo pero sin vista ni fichas; los tests de modelo y los scripts `calibrar`, `fuentes` y `cotejar` los incluyen y la interfaz no. Ahora no hay ninguno: la natremia pasó al registro de la interfaz en la N5.
- **Vista e indicador por tema (fase N5)**: el tema dice qué dibujo central (`vista.central`: `vasos` o `agua-sodio`) y qué indicador principal (`vista.indicador`: `presion` o `natremia`) usa, y sus textos de interfaz (`vista.textos`). Los dibujos están en `src/app/` (`vasos.ts`, `natremia/`) y se eligen en `src/app/vistas.ts`. Lo que el tema no tiene (fármacos, ejercicio, retos, valores orientativos) no sale. En Ajustes, «Simulador» cambia de tema (`#tema=…`).
- **Escala «Horas» y tratamientos (fase N6b)**: `'horas'` solo existe en los temas con `parametros.horizonteHoras` (la natremia; la hipertensión no pasa nunca por ella). `simular(modelo, causas, 'horas', { partida: 'aguda' | 'cronica' })`: partida = causas sin tratamientos (nodos `farmaco`) en «Días» o en estado estable; encima, los tratamientos durante el horizonte; las relaciones de estado estable, congeladas en la crónica y apagadas en la aguda. Una relación con `tiempo` y `hasta` en «horas» solo actúa ahí (los sueros). Aviso de corrección rápida en `avisos.correccionRapida` (`avisoCorreccionRapida`). Los tratamientos de la natremia están en `src/fisiologia/tratamientos.ts` (237–250) y sus casos en `src/temas/natremia/casos-tratamiento.ts` (15–36). Desde la N6c la interfaz usa el modelo completo: pestaña «Tratamientos» (`vista.textos.farmacos`), «Horas» en el selector de escala solo si el tema la tiene, con el interruptor de la partida (por defecto crónica) y su nota (`vista.textos.horas`); `t=horas` y `pa=aguda` en los enlaces (`MandosEnlace.escalas`); aviso de corrección rápida junto a la célula del cerebro (`VistaCentral.ponerAviso`) y en «Qué mirar»; los tratamientos cuyas relaciones acaban todas en «horas» (los sueros) se marcan «solo en Horas» y girarlos pasa a «Horas». Revisión de «Horas» de Fable (H1–H12) en `docs/natremia/revision-horas-fable.md`. Las frases de los casos (`Caso.fuentes`) y del aviso se cotejan como las de las relaciones.
- **Ejercicio de la natremia (fase N7c)**: las ruedas del día de la prueba van en `mandos.prueba` del tema (pestaña «Ejercicio», sin selector de momento) y solo actúan en «Horas», como los sueros; con ellas, «Horas» es el día de la prueba y la partida es siempre la crónica. La interfaz usa el modelo completo (`natremia`); `sinEjercicio` queda para el test de invariancia.
- **Letra grande del navegador** (`src/app/letra.ts`): con el escalado de texto (Chrome en Android, que Edu usa también en su pantalla externa) los SVG no crecen. Se mide el factor y, solo desde 1,1, `data-letra-grande` agranda los medidores y las columnas laterales (estilos al final de `estilos.css`). Con la letra normal no cambia nada.
- **Natremia** (`src/temas/natremia/`): nodos y relaciones nuevos en `src/fisiologia/agua-sodio.ts` (relaciones 201–236; la 232 es la «16b» de la propuesta, y la 235, la «8b» de la revisión de la N3, modulada por la 236). Paso de integración 0,005 (el bucle del agua oscila con el de la hipertensión) y horizonte de «días» 0,45 (recalibración D9). Las celdas de la tabla que no caben con ninguna intensidad van como `pendientes` con su motivo, hasta que Edu decida.
- **Ejercicio de la natremia (fase N7b)**: ruedas E6–E8 (prueba de resistencia, bebida durante la prueba de −1 a 1, calor) y el mecanismo «sudor» en `src/fisiologia/ejercicio-agua.ts` (relaciones 251–260; 259, supuesto validado por Edu). Opción A de la propuesta: «Horas» pone encima los tratamientos y el ejercicio (`encimaDeHoras`) y la partida no los lleva; en un tema con «Horas», las ruedas de ejercicio solo actúan ahí. `modula` admite `soloNegativo` (252). Aviso de hiponatremia del ejercicio en `avisos.hiponatremiaEjercicio` (`avisoHiponatremiaEjercicio`; un nivel, natremia de partida «=»; `Expectativa.avisoEjercicio`). Casos 37–48 en `src/temas/natremia/casos-ejercicio.ts`, con las ruedas en `Caso.ejercicio`. Decisiones S1–S24 en `docs/natremia/revision-n7-fable.md`. Hasta la N7c la interfaz usa `natremiaInterfaz` (sin el ejercicio); los tests y los scripts, el modelo completo (`modelosAmpliados`).
- **Natremia, casos 1–36 idénticos**: `tests/instantanea-natremia.test.ts` compara sus valores numéricos (expectativas y las cuatro escalas, «Horas» con las dos partidas) con `tests/instantaneas/natremia.json`, guardado antes del ejercicio (tolerancia 1e-12). No se regenera (`npm run instantanea -- natremia`) sin el visto bueno de Edu.
- **La hipertensión, idéntica**: `tests/instantanea.test.ts` compara los valores numéricos de sus casos, retos y sesiones de ejercicio (tres escalas) y el modelo como datos con `tests/instantaneas/hipertension.json` (tolerancia 1e-12). Si falla, algo ha cambiado el modelo de hipertensión: no se regenera (`npm run instantanea`) sin el visto bueno de Edu.
- **Avisos de tope**: umbral por tema y por nodo (`fueraDeRango.umbralNodo`). Con `fueraDeRango.casos: 'declarados'`, cada caso declara en `topes` los topes que son parte de la lección; un tope no declarado es un defecto de calibración (`topesNoDeclarados`, en los tests) y el aviso solo sale en los declarados. La hipertensión tiene los topes libres.
- El modelo no está calibrado: ajusta intensidades hasta que pasen los 12 casos e informa a Edu de cada ajuste en una tabla (relación, antes, después, motivo).
