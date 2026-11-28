# Glucemia — estado y traspaso (28 nov 2026)

Traspaso de la sesión coordinadora de la rama `glucemia` (fases G1–G6c hechas con subagentes en un mismo contenedor). Lo que sigue es para la sesión o sesiones que continúen el tema. Manda `CLAUDE.md`; el detalle de cada fase está en los documentos enlazados.

## Aviso importante: la rama no está en GitHub

Desde el primer minuto, `git push -u origin glucemia` da **403**: el proxy de git dice que `physiodevapp/radiostasis` no está en el conjunto de repositorios autorizados de esta sesión. Leer el repo sí funciona. Esta sesión no tiene `add_repo` ni `send_message`. Edu está avisado (dos notificaciones). Todos los commits de abajo son **locales**: si el contenedor se recicla antes de que alguien con acceso haga push, se pierden. No hay previsualización todavía.

## Fases hechas (commits locales sobre `origin/main` 2be207b)

| Fase | Qué | Commits | Documento |
| --- | --- | --- | --- |
| G1 | Propuesta del modelo v0.1 | c4ef6c4 | `propuesta-modelo.md` |
| G1b | Revisión de Fable (C1–C48) y v0.2 aplicada | 043bd41, 3dcc166 | `revision-g1-fable.md` |
| G2–G3 | Biblioteca 401–449, 492–496 (`src/fisiologia/glucosa.ts`), tema, casos como tests, calibración | ad9c1ad, c92f645, b7147bf, 35eff08 | `calibracion.md` |
| G4 | Diseño de la vista y prototipo | 4a31517, 6f3e7a1, a708063 | `vista-g4.md`, `prototipo/` |
| G3b–G3c | Revisión de Fable de la calibración (G1–G26), aplicada; 499; instantánea de la glucemia regenerada una vez | c0c8505, d1ce8d6, 3ef98d7, 5d35e3c, 491ad1a | `revision-g3-fable.md` |
| G5 | Vista «el combustible», mapa glucosa–cetonas, fichas; `#tema=glucemia` en el registro | d810ade, 1b239af, 2cb6c8b | `revision-fichas.md`, `capturas-g5/` |
| G5b–G5c | Revisión de textos de Fable (F, V, T, M, D), aplicada | 69a2f0f, ee30a5e, 4d5ed25, f053bb6 | `revision-g5-fable.md` |
| G6a | Propuesta de tratamientos v0.1 y v0.2 | 4879e66, fa5caa7, e885457 | `propuesta-g6.md` |
| G6b | Revisión de Fable (J1–J29, S1–S6) | 75ab191, c7114c2, 726ff22, 83e3505 | `revision-g6-fable.md` |
| G6c | Motor J1 (`horas.tratamientosEnPartida`), 9 tratamientos (450–469, 497, 498), avisos, casos 16–44, calibración, interfaz, capturas; instantánea nueva `glucemia-tratamientos.json` | 422490a, 46cc8f0, daedd4b, badcebe, 826a1f1, 4e99b4e | `calibracion.md` (G6c), `capturas-g6/` |
| G7a | Propuesta de ejercicio v0.1 | 63f3d94, 9c74cc4 | `propuesta-g7.md` |
| G7b | Revisión de Fable de la propuesta de ejercicio (X1–X30) | 4a0b91f | `revision-g7-fable.md` |
| G6d | Revisión de Fable de la calibración y los textos de los tratamientos (K1–K13, W1–W40, D1–D7) | c6b5c5e, 42a2d35 | `revision-g6b-fable.md` |

Todas las revisiones aplicadas llevan «Aprobada por Edu con las opciones principales» (autorización general de Edu para este tema, también en lo [MODELO]).

## Qué queda

1. **G6e — aplicar la revisión G6d** (`revision-g6b-fable.md`, hecha; aplicarla ANTES de calibrar la G7, porque K4 y K6 cambian casos que el ejercicio usa de referencia): K4 (468 de 0,6 a 0,75, caso 21a), K5 (sulfonilurea del 42a al 85 %), K6 (basal del 44b al 50 %), caso 34 cerrado como límite (sin pendientes); 6 errores de texto (GLP-1 «en ayunas», casos 25, 30 y 44, «consultar» → urgencia en la basal, dosis en % como la rueda), W23 (qué rueda girar en las «segundas situaciones»), D1 jeringa más grande, D2 «· se inyecta», D3 regenerar `revision-fichas.md`; cuatro artículos nuevos (27987248, 26177483, 36262089, 11149158; comprobar autores). Regenerar SOLO `glucemia-tratamientos.json` (deben cambiar solo 21a, 21b, 42a y 44b). Rehacer `capturas-g6/` y mirar D4 y D6. Nuevo supuesto S7 (suplemento de rápida en días de enfermedad, sin resumen en PubMed) y frases nuevas de S5 sin artículo, para Edu. El sano con metformina + iSGLT2 + GLP-1 queda a 0,002 del test: vigilarlo en la G7 (ajustar la 464).
2. **G7c — programar el ejercicio** según `propuesta-g7.md` con `revision-g7-fable.md` (manda X1–X30): opción A (sesión «Antes · Durante · Al terminar») con el cambio de motor M1 (`Modelo.sesion.encima`, con las tres precisiones de X2), relaciones 470–474 (471 con fuentes en personas, 472 ≈ 0,8, 473 ≈ 0,65), avisos de «no empezar» (cetosis de reposo con diabetes, glucosa baja en dos grados; X12–X14), nota de hipoglucemia tardía, casos 45–60 con los cambios X17–X22, «En la consulta de fisioterapia», instantánea nueva de los casos de ejercicio. Las instantáneas existentes (también `glucemia.json` y `glucemia-tratamientos.json`) no cambian. Después: revisión de Fable de calibración y textos (G7d) y aplicarla.
3. **G8 — uso docente**: retos, notas de interacción, valores orientativos en mg/dL y mmol/L (anclas de C15: 0 ≈ 90 mg/dL, +0,3 ≈ 140, +0,4 ≈ 180, −0,15 ≈ 70; S4 y S-a/S-b de las revisiones), HbA1c; revisión de Fable; programar; revisión de textos en la interfaz (como la IC8c); aplicar.
4. Fusión en `main`: solo cuando Edu lo pida con «fusiona» en la sesión que coordine (la autorización que llegó por mensaje de otra sesión no se tomó como tal).

## Cambios de contenido para Edu

Lista completa y viva en `docs/glucemia/cambios-contenido.md`. Resumen de lo que debe validar:

- **Supuesto que no entra:** S1 de la G6 (sin célula β, el GLP-1 no frena el glucagón). Por eso el caso 34 tiene **2 celdas pendientes** (los únicos tests omitidos).
- **Supuestos usados, para validar:** S2–S6 de la G6 (freno del iSGLT2 en 5, 0,5 de glucosa oral ≈ 15 g, 250 mg/dL ≈ +0,5, consejos de «En la consulta» sin artículo, estrés 0,7 = infección con fiebre); S-a–S-f de la G7 (0,15 de cetonas ≈ 1,5 mmol/L con guía pediátrica, +0,15 ≈ 126 mg/dL, la 471 en el músculo marcada por las cetonas, no dejar solo tras una hipoglucemia, glucosa alta sin cetonas no suspende en la tipo 2, anclas de la comida y la corrección); C40 entró con frase (20811038).
- **Decisiones de escala sin artículo:** cetonas que no bajan de lo normal; tramo de abajo de la 406 y la 408.
- **Observaciones del modelo (sin cambio):** O1 (casos 6 y 7 con las mismas flechas de glucosa y HbA1c), O2 (el estrés agudo sube la HbA1c en estado estable).
- **Límites principales:** glucemia sin inercia; cetonas sin inercia (bajan a la vez que la glucosa al tratar); reparto hígado–músculo tras comer; sin agua ni sodio (sin estado hiperosmolar); la sesión no mueve las cetonas; la hipoglucemia nocturna fuera del modelo (nota); el GLP-1 con insulina o sulfonilurea sigue bajando el glucagón en la hipoglucemia.

## Verificación (estado al escribir esto, tras la G6c)

```
npm run typecheck
npx vitest run            # 48 ficheros, 1238 pasan y 2 omitidos (caso 34); la rejilla de convergencia tarda ~70 s
npm run build
git diff origin/main --stat -- tests/instantaneas/   # solo glucemia.* y glucemia-tratamientos.*
NODE_USE_ENV_PROXY=1 npm run cotejar                 # hipertensión 156/156
NODE_USE_ENV_PROXY=1 npm run cotejar -- natremia     # 313/313
NODE_USE_ENV_PROXY=1 npm run cotejar -- insuficiencia-cardiaca   # 459/459
NODE_USE_ENV_PROXY=1 npm run cotejar -- glucemia     # 335/335
node scripts/capturas-g5.mjs ; node scripts/capturas-g6.mjs      # capturas, con comprobación de rótulos y recortes
```

## Trampas encontradas

- **Varias sesiones en el mismo árbol:** commit siempre con rutas explícitas (nunca `git add -A` ni `.`), o una sesión se lleva los archivos de otra.
- **Las revisiones de Fable miden sobre prototipos fuera del repo** (scripts en `/tmp/claude-0/…`, que se pierden con el contenedor): la sesión que aplica debe repetir la calibración en el repo, no copiar pesos a ciegas. La poda devolvió varios pesos a su partida (ver «G3c» en `calibracion.md`).
- **J1 cambió el sentido de algunos casos de la revisión** (44b y 44c): con los tratamientos de base en la partida, «subir la basal en Horas» cambia al paciente. Revisar cualquier caso nuevo de la G7 con eso en mente.
- **La 414 (umbral de la adrenalina)** controla la convergencia en la zona de hipoglucemia: está en 0,55; con 0,6 o más quedan simulaciones sin converger. `tests/glucemia-convergencia.test.ts` lo vigila.
- **El umbral de cetoacidosis del mapa está atado a la 442** (`CETONAS_ACIDOSIS` = 0,35, con test) y el de euglucémica es único (0,5).
- **Tamaño:** `docs/glucemia/` ocupa ~257 MB, casi todo capturas (G6: 143 MB). Conviene decidir si se guardan todas antes de fusionar.
- **Los nombres de zona del mapa** viven en `src/temas/glucemia/mapa.ts` (G23); el plano de la glucosa va de −0,7 a 1.
