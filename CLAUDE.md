# Radiostasis — instrucciones para Claude Code

Radiostasis es un simulador web docente para entender las causas de la hipertensión arterial girando «ruedas» de causa y viendo cómo responden los mecanismos, los vasos, la presión y la analítica. Es el primer tema de un motor genérico que después tendrá más temas (natremia, insuficiencia cardíaca…), fármacos, ejercicio y modos docentes.

Autor: Edu (fisioterapeuta y desarrollador web autodidacta, GitHub `physiodevapp`). Idioma del proyecto y de la interfaz: español de España.

## Reglas de trabajo con Edu

- **Avísale siempre que convenga cambiar de modelo, abrir una sesión nueva, volver a claude.ai (modo conversación o modo diseño) o pasar una revisión a otro modelo.** Es una pauta suya para todo el proyecto, incluidas las ampliaciones. Ejemplos: la redacción de textos docentes se revisa con Fable 5.2 en una sesión aparte; los retoques pequeños de interfaz pueden ir con Sonnet 5.5.
- Edu trabaja solo desde el móvil (Pixel 8) con pantalla externa y teclado. No tiene entorno local: todo debe poder probarse en el navegador y desplegarse sin pasos manuales en un ordenador.
- Antes de cambiar el modelo fisiológico (signos, intensidades, relaciones), díselo y explica el motivo: es contenido docente y él lo valida.

## Memoria de Kinema y coordinación con Codex

Instrucción permanente de Edu (23 dic 2026). Radiostasis se llama Kinostasis en Kinema, el conjunto del que forma parte, y su memoria común está en el repositorio privado `physiodevapp/kinema-workspace`.

- **Antes de empezar**, lee en su rama `main` `AGENTS.md`, `ESTADO.md`, `COORDINACION.md` y `educacion/kinostasis.md`. Si el repositorio no está en la sesión, añádelo con `add_repo` y permiso de escritura, o léelo con `gh api "repos/physiodevapp/kinema-workspace/contents/<archivo>?ref=main"`. Si no tienes acceso, díselo a Edu antes de seguir.
- **Al completar** una auditoría, investigación, revisión técnica, fase o decisión arquitectónica relevante, regístrala allí aunque la fase siga abierta, según «Registro y coordinación con Codex» de su `AGENTS.md`. Codex la consulta en GitHub.
- Esa memoria manda en prioridades, reparto y coordinación. Para el código de este repositorio mandan estas instrucciones.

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

## Proyecto hermano: biokinema (animaciones celulares)

`physiodevapp/biokinema` (https://biokinema.edu-gamboa-rodriguez.workers.dev) es el nivel **celular y molecular**: procesos paso a paso con vista realista y esquema, supuestos, clínica y fuentes. Radiostasis es el **organismo**. Lo molecular se explica allí y aquí se incrusta; no se duplica.

- Plan acordado con Edu (17 dic 2026): las animaciones celulares de `src/app/animaciones.ts` pasan a biokinema una a una y la ficha las enseña con su **modo visor** (iframe). La curva de Frank-Starling se queda aquí.
- Migradas: `src/app/biokinema.ts` (`migradas`: id de la animación → proceso y paso de biokinema, título y resumen). `crearAnimacion` las desvía a `src/app/visor-biokinema.ts`; las fichas siguen diciendo `animacion: 'adh'`. Al migrar otra: añádela a `migradas` y borra su `Definicion`.
- Ya migradas: `adh` → `adh-acuaporina-2`; `aldosterona` → `aldosterona-enac`; `renina` → `renina-yuxtaglomerular`; `regaliz` → `regaliz-11bhsd2`; `placa` → `placa-ateroma`; `osmolitos` → `osmolitos-cerebro`.
- Bases celulares: una animación que se queda aquí puede enlazar el proceso de biokinema que la explica a nivel celular (`basesCelulares` en `src/app/biokinema.ts`). Frank-Starling enlaza «Contracción del sarcómero» en su paso 6 (`#contraccion-sarcomero/6`).
- El visor ajusta su altura con `postMessage` (comprobando el origen) y, sin conexión o si no responde en 12 s, esconde el marco y enseña el resumen, un aviso con «Reintentar» y el enlace; al volver la red lo intenta solo. Cuenta como respuesta la altura o el paso: con el marco fuera de la pantalla la altura no llega. Contrato (direcciones y mensajes): `docs/visor.md` de biokinema; no se cambia sin avisar en los dos repos.
- Si un dato aparece en los dos proyectos, debe coincidir.

## Documentación (léela antes de empezar)

La tabla de documentos está repartida en el `README.md` de cada carpeta de `docs/` (ver el mapa más abajo): [`docs/README.md`](docs/README.md) (comunes y hipertensión), [`docs/natremia/README.md`](docs/natremia/README.md), [`docs/insuficiencia-cardiaca/README.md`](docs/insuficiencia-cardiaca/README.md), [`docs/glucemia/README.md`](docs/glucemia/README.md) y [`docs/rediseno/README.md`](docs/rediseno/README.md).

## Mapa: si vas a trabajar en X, lee Y

El `CLAUDE.md` de una carpeta solo se carga si la sesión lee archivos de ella: **ábrelo expresamente** antes de tocar la zona (no se usan importaciones con `@`).

| Si vas a trabajar en… | Lee además |
| --- | --- |
| Hipertensión (modelo, casos, retos, vista de los vasos) | `src/temas/hipertension/CLAUDE.md` y `docs/README.md` |
| Natremia (modelo, «Horas», tratamientos, ejercicio, uso docente) | `src/temas/natremia/CLAUDE.md` y `docs/natremia/README.md` |
| Vista de agua y sodio (sudor) | `src/app/natremia/CLAUDE.md` |
| Insuficiencia cardíaca (modelo, tratamientos, ejercicio, uso docente) | `src/temas/insuficiencia-cardiaca/CLAUDE.md` y `docs/insuficiencia-cardiaca/README.md` |
| Vista «corazón», perfil, fondo anatómico, latido y cámaras | `src/app/corazon/CLAUDE.md` y `docs/rediseno/README.md` |
| Glucemia (modelo, tratamientos, ejercicio, uso docente) | `src/temas/glucemia/CLAUDE.md` y `docs/glucemia/README.md` |
| Vista «el combustible» y el mapa glucosa–cetonas | `src/app/glucemia/CLAUDE.md` |
| Cualquier documento de `docs/` | el `README.md` de su carpeta (índice con qué contiene cada archivo) |

**Fases nuevas:** una fase nueva escribe su detalle en el `CLAUDE.md` de su zona y su documento en el `README.md` de su carpeta. Este archivo solo cambia si cambia algo común a todos los temas. Un test (`tests/indices-docs.test.ts`) comprueba que cada documento y cada carpeta de capturas de `docs/` aparece en algún índice.

**Instantáneas** (`tests/instantaneas/*.json`: `hipertension`, `natremia`, `insuficiencia-cardiaca`, `insuficiencia-cardiaca-tratamientos`, `glucemia`, `glucemia-tratamientos`, `glucemia-ejercicio`): ninguna se regenera con `npm run instantanea -- <nombre>` sin el visto bueno de Edu; el detalle de cada una está en el `CLAUDE.md` de su tema.

## Principios del motor

- El modelo de cada tema es **datos** (JSON o TS tipado), separado del motor y de la vista. Corregir un signo no debe tocar código de interfaz.
- Las fuentes son solo de PubMed (Edu no tiene los manuales): cada relación del tema, también las de fármacos y ejercicio, cita en `pmid` los artículos que la respaldan, comprobados en PubMed y con su cita en la bibliografía común (`src/fisiologia/bibliografia.ts`), y `fuente` vale «PubMed» (un test lo vigila). Cada relación guarda además en `frases` la frase literal que la respalda, cotejada con un script contra el resumen o el texto completo de PubMed Central (E-utilities de NCBI); el test también lo vigila. Una relación nueva sin artículo no entra en el modelo sin que Edu la valide como supuesto. Los textos docentes son propios: no resumen material docente de terceros.
- **Varios temas, un motor (fase N2).** Los nodos y las relaciones viven una sola vez en la biblioteca común (`src/fisiologia/`), con su número, sus PMID y su frase (`bibliografia.ts`). Cada tema los importa (`src/fisiologia/importar.ts`): se comparte el nodo (qué es) y sus entradas son de cada tema. Común: signo, PMID y frase. De cada tema: nombre, etiquetas, frecuencia, explicación y código del nodo; intensidad, `intensidadNegativa`, umbral, escala y variante de la relación (con `cambios` al importar o con `aplicarAjustes` y su tabla de motivos); y el origen o el destino reasignado (relación con asterisco, `reasignada`), que exige explicación y frase propias del tema (`Modelo.frases`). Las listas de `modula` y `bloquea` se filtran a las relaciones del tema (`filtrarReferencias`). `tests/temas.test.ts` vigila todo esto en cada tema del registro. Si se corrige un signo, cambia en todos los temas.
- **Registro de temas** (`src/temas/registro.ts`): un objeto `Tema` (modelo, fichas, vista, analítica, valores, retos, términos y orden de los mandos) por tema; la interfaz no importa ningún tema por su nombre. La dirección lo elige con `#tema=<tema>` (`t=` es la escala); sin `tema=`, la hipertensión, cuyos enlaces no cambian. Lo que se guarda en el dispositivo y depende del tema usa `claveDelTema` (la hipertensión conserva sus claves).
- **Scripts por tema**: `npm run fuentes|revision-fichas|revision-retos|calibrar|cotejar -- <tema>`; sin tema, la hipertensión. Rutas y modelo sin calibrar de cada tema en `scripts/temas.ts`. `npm run cotejar` comprueba con E-utilities que cada frase está literalmente en PubMed (necesita red; en la nube, con `NODE_USE_ENV_PROXY=1`).
- **Temas en construcción** (`src/temas/en-construccion.ts`): temas con modelo pero sin vista ni fichas; los tests de modelo y los scripts `calibrar`, `fuentes` y `cotejar` los incluyen y la interfaz no. La natremia pasó al registro de la interfaz en la N5, la insuficiencia cardíaca en la IC5 y la glucemia en la G5; ahora no hay ninguno.
- **Vista e indicador por tema (fase N5)**: el tema dice qué dibujo central (`vista.central`: `vasos` o `agua-sodio`) y qué indicador principal (`vista.indicador`: `presion` o `natremia`) usa, y sus textos de interfaz (`vista.textos`). Los dibujos están en `src/app/` (`vasos.ts`, `natremia/`) y se eligen en `src/app/vistas.ts`. Lo que el tema no tiene (fármacos, ejercicio, retos, valores orientativos) no sale. En Ajustes, «Simulador» cambia de tema (`#tema=…`).
- **Letra grande del navegador** (`src/app/letra.ts`): con el escalado de texto (Chrome en Android, que Edu usa también en su pantalla externa) los SVG no crecen. Se mide el factor y, solo desde 1,1, `data-letra-grande` agranda los medidores y las columnas laterales (estilos al final de `estilos.css`). Con la letra normal no cambia nada.

- **Avisos de tope**: umbral por tema y por nodo (`fueraDeRango.umbralNodo`). Con `fueraDeRango.casos: 'declarados'`, cada caso declara en `topes` los topes que son parte de la lección; un tope no declarado es un defecto de calibración (`topesNoDeclarados`, en los tests) y el aviso solo sale en los declarados. La hipertensión tiene los topes libres.

- El modelo no está calibrado: ajusta intensidades hasta que pasen los 12 casos e informa a Edu de cada ajuste en una tabla (relación, antes, después, motivo).
