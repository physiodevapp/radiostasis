# Glucemia — estado y traspaso (28 nov 2026; G6e, G7c, G7e y G8d, 3 dic 2026)

**El tema de glucemia está completo** (G1–G8d). Queda solo la fusión en `main`, cuando Edu la pida.

Traspaso de la sesión coordinadora de la rama `glucemia` (fases G1–G6c hechas con subagentes en un mismo contenedor). Lo que sigue es para la sesión o sesiones que continúen el tema. Mandan `CLAUDE.md` y `src/temas/glucemia/CLAUDE.md`; el detalle de cada fase está en los documentos enlazados.

## La rama ya está en GitHub

En la sesión coordinadora del 28 nov el push daba 403 y los commits de las primeras fases eran locales (los hashes de la tabla son los de entonces). Desde la G6d la rama `glucemia` está en GitHub (los commits se rehicieron sobre ella, con otros hashes) y la G6e se subió por bloques. Previsualización: https://glucemia-radiostasis.edu-gamboa-rodriguez.workers.dev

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
| G6e | Revisión G6d aplicada: 468 a 0,75 (K4), sulfonilurea del 42a al 85 % (K5), basal del 44b al 50 % (K6), caso 34 como límite (K7), W1–W40, D1–D3, cuatro artículos nuevos; instantánea `glucemia-tratamientos.json` regenerada (solo 21a, 21b, 42a y 44b); capturas G5 y G6 rehechas y aligeradas | ba069a5, 8f0fcc9 y los de documentación y capturas | `calibracion.md` (G6e), `cambios-contenido.md` (G6e) |
| G7d | Revisión de Fable de la calibración y los textos del ejercicio (K1–K14, W1–W34, D1–D6) | 983c942 | `revision-g7b-fable.md` |
| G7e | Revisión G7d aplicada: K7 (notas calladas con «no empezar» o cetoacidosis de reposo), K8 (nota de precaución en dos tramos, S-g), K9 (W22), tests de K5–K8, W1–W34, D1 (`repone glucógeno`), D3 (leyenda del mapa), D6; sin pesos ni instantáneas | a97d426 y los de documentación y capturas | `calibracion.md` (G7e), `cambios-contenido.md` (G7e) |
| G7c | Ejercicio: motor M1 (`sesion.encima`, `sinSesion`), relaciones 470–474 (`ejercicio-glucosa.ts`; 471 en 3,3, 472 en 0,8, 473 en 0,68), avisos de «no empezar» y notas (X12–X16), casos 45–60 sin pendientes, fichas de la sesión y del entrenamiento con «En la consulta», pestaña «Ejercicio», rejilla de la sesión (4320), instantánea nueva `glucemia-ejercicio.json`, capturas | 0d012e2, y los de interfaz y documentación | `calibracion.md` (G7c), `cambios-contenido.md` (G7c), `capturas-g7/` |
| G8a | Propuesta del uso docente (13 retos, 5 notas, 7 interacciones) y valores orientativos | 98c2fbd | `propuesta-g8.md`, `valores-orientativos.md` |
| G8a' | Revisión de Fable de la G8 (T1–T28, U1–U15) | 2f5e2c7 | `revision-g8-fable.md` |
| G8b | Uso docente programado: motor `ValorOrientativo.puntos` y `.segunda`; el dibujo de un reto sin corregir sin las causas (T1); 13 retos con la regla del tipo de diabetes (T2); 5 notas y 7 interacciones con `escalas`; valores orientativos (U1–U15); 27 artículos nuevos; capturas | 038d5ad, 65fabbd, 4277c8c y el de documentación | `cambios-contenido.md` (G8b), `retos.md`, `notas-interaccion.md`, `capturas-g8/` |
| G8c | Revisión de Fable de los textos del uso docente en la interfaz (Y1–Y15, Z1–Z12, D1–D5) | 3266116 | `revision-g8c-fable.md` |
| G8d | Revisión G8c aplicada con las opciones principales: retos Y2–Y13 (el 2 con resistencia 0,9, mismas flechas), regla del panel solo en los retos 7, 8, 11 y 12 (Y1), leyenda (Y15), notas Z7–Z10, valores Z1–Z5 (dos aclaraciones de la glucemia, 23413806 nuevo, 33651569 fuera), aclaración en párrafo propio en los cuatro temas (D1); capturas de `capturas-g8/` sustituidas | f27c27b y los de capturas y documentación | `cambios-contenido.md` (G8d) |

Todas las revisiones aplicadas llevan «Aprobada por Edu con las opciones principales» (autorización general de Edu para este tema, también en lo [MODELO]).

## Qué queda

1. ~~G6e~~ **hecha** (3 dic 2026): ver `calibracion.md`, sección «G6e», y `cambios-contenido.md`, apartado «G6e». Desviaciones de la revisión: la comparación de la HbA1c del caso 34 a 0,065 (con 0,07 el margen era 0,013 < 0,015) y el rótulo «pocas células β · inyección» («· se inyecta» no cabe en la banda del móvil). D4 era real: en el escritorio a 1366 la nota de «Horas» tocaba los botones de compartir y ajustes cuando la cabecera parte en dos filas; arreglado con un margen bajo `.grupo-escala` cuando la nota se ve (`estilos.css`, afecta a «Horas» de todos los temas). D6 no es de la app: en la captura de página entera del móvil la barra fija del aviso sale a media página y tapa la leyenda (como B1 de la IC9); en `-dibujo` la leyenda se ve entera. **Vigilar en la G7:** el sano con metformina + iSGLT2 + GLP-1 sigue a 0,002 del test (si se rompe, ajustar la 464).
2. ~~G7c~~ **hecha** (3 dic 2026): ver `calibracion.md`, sección «G7c», y `cambios-contenido.md`, apartado «G7c». Desviación de la revisión: X20 (2) con el límite en −0,26 (el extremo de la rejilla llega a −0,253). Todas las instantáneas anteriores sin cambiar; nueva `glucemia-ejercicio.json`.
   - ~~G7d~~ **hecha** (3 dic 2026): `revision-g7b-fable.md`.
   - ~~G7e~~ **hecha** (3 dic 2026): ver `calibracion.md`, sección «G7e», y `cambios-contenido.md`, apartado «G7e». Sin desviaciones de la revisión. Ningún peso ni ninguna instantánea cambia (las siete pasan sin tocar). D6 corrige además el rótulo del ejercicio en `docs/insuficiencia-cardiaca/revision-fichas.md` («fase IC7c», antes «N7c»). Capturas de `capturas-g7/` rehechas solo para los casos 48–59, la pestaña y la ficha.
   - **Sigue la G8** (uso docente).
3. **G8 — uso docente**: ~~G8a~~, ~~revisión de Fable~~ y ~~G8b~~ **hechas** (3 dic 2026): ver `cambios-contenido.md`, apartado «G8b» (con las decisiones de escala para validar y las observaciones del modelo T12, T24, U5, U9 y T27, sin cambio). Ningún peso, aviso ni instantánea cambia. ~~G8c~~ (revisión de Fable 5.2 de los textos, `revision-g8c-fable.md`) y ~~G8d~~ **hechas** (3 dic 2026): ver `cambios-contenido.md`, apartado «G8d» (un supuesto nuevo, el glucagón en la tipo 1 de años, y dos límites que ahora se dicen). Sin desviaciones de la revisión; D2 y D4 quedan anotados. **El tema está completo.**
4. Fusión en `main`: solo cuando Edu lo pida con «fusiona» en la sesión que coordine (la autorización que llegó por mensaje de otra sesión no se tomó como tal).

## Cambios de contenido para Edu

Lista completa y viva en `docs/glucemia/cambios-contenido.md`. Resumen de lo que debe validar:

- **Supuesto que no entra:** S1 de la G6 (sin célula β, el GLP-1 no frena el glucagón). El caso 34 se cerró como límite en la G6e (K7): ya no hay tests omitidos.
- **Supuesto nuevo de la G6e:** S7 (el suplemento de insulina rápida de los días de enfermedad, caso 44c, sin frase en un resumen de PubMed) y las frases de S5 que siguen sin artículo (lista en `cambios-contenido.md`, «G6e»).
- **Supuestos usados, para validar:** S2–S6 de la G6 (freno del iSGLT2 en 5, 0,5 de glucosa oral ≈ 15 g, 250 mg/dL ≈ +0,5, consejos de «En la consulta» sin artículo, estrés 0,7 = infección con fiebre); S-a–S-f de la G7 y S-g de la G7e (+0,06 ≈ 100 mg/dL; con el consejo sin frase de W9) (0,15 de cetonas ≈ 1,5 mmol/L con guía pediátrica, +0,15 ≈ 126 mg/dL, la 471 en el músculo marcada por las cetonas, no dejar solo tras una hipoglucemia, glucosa alta sin cetonas no suspende en la tipo 2, anclas de la comida y la corrección); C40 entró con frase (20811038).
- **Decisiones de escala sin artículo:** cetonas que no bajan de lo normal; tramo de abajo de la 406 y la 408.
- **Observaciones del modelo (sin cambio):** O1 (casos 6 y 7 con las mismas flechas de glucosa y HbA1c), O2 (el estrés agudo sube la HbA1c en estado estable).
- **Límites principales:** glucemia sin inercia; cetonas sin inercia (bajan a la vez que la glucosa al tratar); reparto hígado–músculo tras comer; sin agua ni sodio (sin estado hiperosmolar); la sesión no mueve las cetonas; la hipoglucemia nocturna fuera del modelo (nota); el GLP-1 con insulina o sulfonilurea sigue bajando el glucagón en la hipoglucemia.

## Verificación (tras la G8d)

```
npm run typecheck
npx vitest run            # 53 ficheros, 1464 pasan, ninguno omitido; las rejillas de convergencia tardan ~70 s cada una
npm run build
git diff origin/main --stat -- tests/instantaneas/   # solo glucemia.*, glucemia-tratamientos.* y glucemia-ejercicio.*
NODE_USE_ENV_PROXY=1 npm run cotejar                 # hipertensión 156/156
NODE_USE_ENV_PROXY=1 npm run cotejar -- natremia     # 313/313
NODE_USE_ENV_PROXY=1 npm run cotejar -- insuficiencia-cardiaca   # 459/459
NODE_USE_ENV_PROXY=1 npm run cotejar -- glucemia     # 518/518 (desde la G8b lee también los capítulos de libro)
node scripts/capturas-g5.mjs ; node scripts/capturas-g6.mjs ; node scripts/capturas-g7.mjs ; node scripts/capturas-g8.mjs   # capturas, con comprobación de rótulos y recortes
```

## Trampas encontradas

- **Varias sesiones en el mismo árbol:** commit siempre con rutas explícitas (nunca `git add -A` ni `.`), o una sesión se lleva los archivos de otra.
- **Las revisiones de Fable miden sobre prototipos fuera del repo** (scripts en `/tmp/claude-0/…`, que se pierden con el contenedor): la sesión que aplica debe repetir la calibración en el repo, no copiar pesos a ciegas. La poda devolvió varios pesos a su partida (ver «G3c» en `calibracion.md`).
- **J1 cambió el sentido de algunos casos de la revisión** (44b y 44c): con los tratamientos de base en la partida, «subir la basal en Horas» cambia al paciente. Revisar cualquier caso nuevo de la G7 con eso en mente.
- **La 414 (umbral de la adrenalina)** controla la convergencia en la zona de hipoglucemia: está en 0,55; con 0,6 o más quedan simulaciones sin converger. `tests/glucemia-convergencia.test.ts` lo vigila.
- **El umbral de cetoacidosis del mapa está atado a la 442** (`CETONAS_ACIDOSIS` = 0,35, con test) y el de euglucémica es único (0,5).
- **Tamaño:** las capturas no se guardan todas. En la G6e se rehicieron en una carpeta temporal y en el repo quedan solo las del móvil (412×915) y el escritorio (1366×768) que hacen falta, más dos o tres de letra grande de muestra, aligeradas a la mitad de resolución; `docs/glucemia/` queda por debajo de 20 MB.
- **Los nombres de zona del mapa** viven en `src/temas/glucemia/mapa.ts` (G23); el plano de la glucosa va de −0,7 a 1.
- **M1 y «Antes» (G7c):** con algo encima (comida, rápida, glucosa oral) y la sesión puesta, «Antes» en estado estable enseña `sinSesion`, no `simular(…, 'estable')` (en estado estable la comida no hace nada). La interfaz lo hace en `calcular` (`antesConEncima`); los tests, con `sinSesionDe`. Los avisos de «no empezar» miran ese estado y las cetonas del reposo (`base`).
- **Tamaño (G7c):** `docs/glucemia/` queda en ≈ 23 MB con `capturas-g7/` (≈ 7 MB, 48 imágenes a media resolución y 256 colores). Por encima de 25 MB no: la próxima fase con capturas tiene que quitar antes.
- **Tamaño (G8b):** con `capturas-g8/` (≈ 4,6 MB, 57 imágenes hechas con `deviceScaleFactor` 1 y pasadas a 256 colores con Pillow) `docs/glucemia/` queda en ≈ 29 MB (límite de la G8b, 30). La G8d las sustituyó (78 imágenes, ≈ 5,6 MB; `docs/glucemia/` en ≈ 29 MB).
- **Retos en «Antes» con algo encima (G8b):** las claves de un reto «Antes» con comida o rápida y la sesión puesta son las de `sinSesion` (como `antesConEncima` de `main.ts`); `tests/retos-glucemia.test.ts` lo hace con `situacion`. `scripts/revision-retos.ts` no: ningún reto de ahora está en ese caso.
- **`npm run cotejar` y los libros (G8b):** los capítulos de StatPearls y de *Diabetes in America* llegan de E-utilities como `PubmedBookArticle`; el script ya los lee.
- **La aclaración de un valor orientativo (G8d, D1):** en la ficha va en su propio párrafo (`ficha-orientativo-aclaracion`) y en el `title` de la celda tras un punto, en los cuatro temas; `comoFrase` pone la mayúscula (no a una letra griega: «β-hidroxibutirato») y el punto. Un valor puede tener otra aclaración fuera del estado estable (`aclaracionMomento`; hoy, solo la glucemia).
- **La regla del panel del reto (G8d, Y1)** es una función del enunciado (`TextosTema.reglaReto`): sin texto, no sale.
