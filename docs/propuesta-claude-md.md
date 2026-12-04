# Propuesta: dividir el CLAUDE.md

4 dic 2026 · Para Edu. No se ha cambiado nada todavía.

## El problema

`CLAUDE.md` ocupa **77 KB, unos 22 000 tokens**. Cada sesión lo lee entero al empezar y lo vuelve a recibir cada vez que se recarga, aunque solo vaya a tocar un tema.

| Apartado | Tamaño |
| --- | --- |
| Reglas con Edu, PhysiQ y despliegue | 3,5 KB |
| Tabla de documentación (99 filas) | 34 KB |
| «Principios del motor» | 39 KB |

De «Principios del motor», unos 30 KB son detalles de un solo tema: glucemia, insuficiencia cardíaca, natremia y el fondo del corazón.

Una sesión que solo retoca la vista del corazón paga también toda la glucemia y la natremia.

## La idea: un CLAUDE.md corto y uno por zona

Claude Code carga el `CLAUDE.md` de la raíz al empezar. Los `CLAUDE.md` que están en subcarpetas solo se cargan **cuando la sesión lee archivos de esa carpeta**. Así, cada sesión lee lo que le toca y nada más.

No se usarán las importaciones con `@archivo`, porque esas sí se cargan siempre y no ahorrarían nada.

### Qué va en cada archivo

| Archivo | Contenido | Tamaño aproximado |
| --- | --- | --- |
| `CLAUDE.md` (raíz) | Reglas de trabajo con Edu, despliegue y principios comunes: el modelo como datos; fuentes solo de PubMed con frase cotejada; varios temas y un motor; registro de temas; scripts por tema; letra grande; avisos de tope; instantáneas que no se regeneran sin Edu, con la lista. Además, un **mapa**: «si vas a trabajar en X, lee Y» | 6–8 KB |
| `src/temas/hipertension/CLAUDE.md` | Lo propio de la hipertensión y su índice de documentos | ~2 KB |
| `src/temas/natremia/CLAUDE.md` | Natremia, «Horas», sudor, ejercicio, uso docente | ~5 KB |
| `src/temas/insuficiencia-cardiaca/CLAUDE.md` | Insuficiencia cardíaca, tratamientos, ejercicio, uso docente y perfil | ~9 KB |
| `src/temas/glucemia/CLAUDE.md` | Glucemia, tratamientos, ejercicio, uso docente y mapa | ~15 KB |
| `src/app/corazon/CLAUDE.md` | Vista «corazón», fondo anatómico, latido y cámaras | ~5 KB |
| `src/app/glucemia/CLAUDE.md` y `src/app/natremia/CLAUDE.md` | Lo propio de esas vistas | ~2 KB cada uno |
| `docs/<tema>/README.md` | La tabla de documentos de cada tema (las filas de hoy, sin cambiar) | — |
| `docs/rediseno/README.md` | Documentos del rediseño | — |

**No se pierde nada.** Cada frase de hoy acaba en un solo sitio. Se comprobará con un script que la unión de los archivos nuevos contiene todas las líneas del actual.

### Cómo se mantiene ordenado

- **Un test comprueba que cada documento de `docs/` aparece en algún índice.** Hoy eso depende de acordarse.
- **Regla en la raíz:** una fase nueva escribe su detalle en el `CLAUDE.md` de su zona y su documento en el `README.md` de su carpeta. La raíz solo cambia si cambia algo común a todos los temas.
- **Cuando lance una sesión hija,** le diré qué archivo de zona leer. Por ejemplo: «lee `CLAUDE.md` y `src/temas/glucemia/CLAUDE.md`».

## Lo que se ahorra

| Tipo de sesión | Hoy | Con la división |
| --- | --- | --- |
| Retoque de la vista del corazón | ~22 000 tokens | ~4 000 (raíz + corazón) |
| Fase de la glucemia | ~22 000 tokens | ~6 000 (raíz + glucemia) |
| Coordinadora (esta sesión) | ~22 000 tokens por recarga | ~2 500 |

Es una reducción de entre el 70 % y el 85 % en lo que se carga siempre. Donde más se nota es en las sesiones cortas y en la coordinadora, que recibe el archivo muchas veces al día.

## Riesgos

- **Una sesión podría no leer el archivo de su zona si no abre ningún archivo de esa carpeta.** Por eso el mapa de la raíz lo dice expresamente y yo lo pondré en cada encargo.
- **Los enlaces de documentos antiguos que apuntan a «la tabla de CLAUDE.md»** pasan a apuntar al `README.md` de cada carpeta. Se buscan y se corrigen todos.

## Cómo se haría

1. **Mover el contenido**, con una sesión corta con Sonnet 5.5, porque es trabajo mecánico:
   - es solo mover texto, sin reescribirlo;
   - un script comprueba que no se pierde ninguna línea;
   - `npm test` debe seguir en verde.
2. **Revisión:** yo reviso que la raíz se entiende sola y que el mapa es correcto.
3. **Fusión en `main`:** solo cuando tú lo apruebes.

## Cómo quedó

Aplicada el 4 dic 2026 en la rama `claude-md`. Se movió el texto sin reescribirlo; solo se añadieron frases de enlace, el mapa, la regla de fases nuevas y las filas de los documentos que no estaban en la tabla (para que el test de índices pase). `node scripts/comprobar-claude-md.mjs` comprueba que cada línea no vacía del `CLAUDE.md` de `origin/main` está en los archivos nuevos.

| Archivo | Bytes |
| --- | --- |
| `CLAUDE.md` | 10688 |
| `src/temas/hipertension/CLAUDE.md` | 748 |
| `src/temas/natremia/CLAUDE.md` | 5062 |
| `src/temas/insuficiencia-cardiaca/CLAUDE.md` | 9012 |
| `src/temas/glucemia/CLAUDE.md` | 12795 |
| `src/app/corazon/CLAUDE.md` | 5953 |
| `src/app/glucemia/CLAUDE.md` | 3002 |
| `src/app/natremia/CLAUDE.md` | 694 |
| `docs/README.md` | 4239 |
| `docs/natremia/README.md` | 7795 |
| `docs/insuficiencia-cardiaca/README.md` | 10195 |
| `docs/glucemia/README.md` | 12552 |
| `docs/rediseno/README.md` | 4488 |

La raíz queda en unos 10,7 KB, por encima de los 6–8 KB previstos: las reglas con Edu, PhysiQ y el despliegue (≈4 KB) y los principios comunes (≈4 KB) son texto que se pidió mantener entero; para bajar más habría que recortar o reescribir.
