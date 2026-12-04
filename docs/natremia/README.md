# Documentación de la natremia

Índice de `docs/natremia/`. El detalle de la natremia en el código está en `src/temas/natremia/CLAUDE.md`. Documentos comunes: [`../README.md`](../README.md).

| Archivo | Qué contiene |
| --- | --- |
| `docs/natremia/propuesta-modelo.md` | Tema de natremia: modelo v0.2 aprobado (fase N1), con «Qué necesita el motor para que dos temas compartan mecanismos» y el plan de fases N1–N7 |
| `docs/natremia/calibracion.md` | Calibración del tema de natremia (fases N3, N6 y N7): ajustes con valor de partida, nuevo y motivo, cambios de parámetros y resultados pendientes de decisión de Edu |
| `docs/natremia/fuentes.md` | Fuentes de las 72 relaciones de la natremia. Se genera con `npm run fuentes -- natremia`; no se edita a mano |
| `docs/natremia/revision-n3-fable.md` | Revisión de Fable 5.2 de la calibración de la N3: decisiones D1–D14, aprobadas y aplicadas el 24 nov 2026 |
| `docs/natremia/revision-d9-fable.md` | Revisión de Fable 5.2 de la recalibración D9: decisiones E1–E13, aprobadas y aplicadas el 24 nov 2026; reglas de redacción para las fichas de la N5 |
| `docs/natremia/encargo-n4-diseno.md` | Encargo para el modo diseño de claude.ai de la fase N4 (vista de la natremia): sistema visual, distribución, estados del modelo y entregables |
| `docs/natremia/revision-fichas.md` | Textos de la natremia (fichas, «Qué mirar», textos de la vista y animación) para revisarlos con Fable 5.2. Se genera con `npm run revision-fichas -- natremia`; no se edita a mano |
| `docs/natremia/prototipo/*.dc.html` | Copia del lienzo de diseño de la N4 (cinco pantallas). Referencia visual, como `docs/prototipo/` |
| `docs/natremia/vista-n7.md` | Diseño de la salida «sudor» de la natremia (fase N7c, programado el 27 nov 2026): enlace al artefacto de diseño, decisiones, filas nuevas de la tabla «valor del modelo → propiedad visual», reglas para programarlo sin chocar con los rótulos del móvil, textos provisionales y dudas. Copia del lienzo en `docs/natremia/prototipo/NatremiaSudor*.dc.html` |
| `docs/natremia/vista-n4.md` | Diseño de la vista de la natremia (fase N4): enlaces al lienzo y al sistema de diseño, tabla «valor del modelo → propiedad visual» y correcciones para programarla en la N5 |
| `docs/natremia/revision-cerebro-fable.md` | Revisión de Fable 5.2 de la célula del cerebro en «Días» (B1–B8); aplicada el 25 nov 2026 (227 por debajo de 0 en 1,35; 229 en 1) |
| `docs/natremia/propuesta-n6.md` | Fase N6 (tratamientos): borrador de la escala «Horas», los 8 tratamientos, las relaciones 237–250, el aviso de corrección rápida y los casos 15–33 |
| `docs/natremia/revision-n6-fable.md` | Revisión de Fable 5.2 de la N6: decisiones R1–R20, aprobadas por Edu el 25 nov 2026 (mandan sobre el borrador); casos 15–36. Aplicada en la N6b (`docs/natremia/calibracion.md`, sección N6) |
| `docs/natremia/revision-horas-fable.md` | Revisión de Fable 5.2 de la calibración de «Horas» (N6b): decisiones H1–H12, aprobadas por Edu el 25 nov 2026 y aplicadas en la N6c |
| `docs/natremia/propuesta-n7.md` | Fase N7 (ejercicio): borrador de las ruedas de ejercicio, el sudor, las relaciones 251–258, los casos y el aviso de hiponatremia del ejercicio |
| `docs/natremia/revision-n7-fable.md` | Revisión de Fable 5.2 de la N7: decisiones S1–S24, aprobadas por Edu el 26 nov 2026 (mandan sobre el borrador); relaciones 259 y 260, casos 37–48. Aplicada en la N7b (`docs/natremia/calibracion.md`, sección N7b) |
| `docs/natremia/revision-n7b-fable.md` | Revisión de Fable 5.2 de la calibración del ejercicio (N7b): decisiones K1–K11; aprobadas por Edu el 26 nov 2026 con la opción principal (también K6, el umbral 0,3 de la 258) y aplicadas en la N7b' (`calibracion.md`) |
| `docs/natremia/encargo-n7-diseno.md` | Encargo para el modo diseño de claude.ai (N7c): colocar la salida «sudor» en la vista de agua y sodio, con los conflictos de coordenadas, los casos 38, 40, 41, 46 y 47 y los entregables. Corregido con E1–E6 de la revisión de la N7c: listo para llevarlo a claude.ai |
| `docs/natremia/revision-n7c-fable.md` | Revisión de Fable 5.2 de los textos del ejercicio (N7c): V1–V22, W1–W8, F1–F11 y D1–D8, aprobadas por Edu el 26 nov 2026 con la recomendación de Fable y aplicadas en la N7d |
| `docs/natremia/capturas-n7c/` | Capturas de la N7c (móvil 412×915, escritorio 1366×768 y escritorio con letra grande a 1366, 1920 y 1280): casos 38, 39, 40, 46 y 47 en «Horas», pestaña «Ejercicio», ruedas fuera de «Horas», aviso y la hipertensión sin cambios; en `antes/`, las de antes de los retoques de letra grande (`node scripts/capturas-n7c.mjs`) |
| `docs/natremia/capturas-n7f/` | Capturas de la salida «sudor» (móvil 412×915, escritorio 1366×768 y escritorio con letra grande; página entera y `-dibujo`): casos 38, 39, 40, 41, 46, 47, calor sin prueba, 6 con maratón, el 38 en estado estable y la hipertensión; en `antes/`, las de antes del sudor (hipertensión, 6 con maratón y 38) (`node scripts/capturas-n7-sudor.mjs`) |
| `docs/natremia/capturas-n6c/` | Capturas de la N6c (móvil 412×915 y escritorio): SIADH con hipertónico en «Horas», dosis baja, partida aguda, precaución, pestaña «Tratamientos», suero fuera de «Horas» y la hipertensión sin cambios (`node scripts/capturas-n6c.mjs`) |
| `docs/natremia/propuesta-n8.md` | Fase N8 (uso docente de la natremia): borrador de los retos, las notas de interacción, las interacciones de los tratamientos y las preguntas P1–P9 |
| `docs/natremia/valores-orientativos.md` | Valores orientativos de la natremia: anclas, bandas, comprobación caso a caso, fuentes y preguntas V1–V10 |
| `docs/natremia/revision-n8-fable.md` | Revisión de Fable 5.2 de la N8: T1–T22 (retos, notas, interacciones) y U1–U12 (valores, y el aviso de corrección rápida), aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada en la N8b |
| `docs/natremia/revision-n8c-fable.md` | Revisión de Fable 5.2 de los textos de la N8b tal como quedan en la interfaz: Y1–Y19 (retos y modo reto), Z1–Z12 (notas, avisos y valores) y D1–D4, aprobada por Edu el 27 nov 2026 con las opciones principales y aplicada en la N8d |
| `docs/natremia/retos.md` | Los 13 retos de la natremia (N8b), con su escala, su partida y el valor de cada clave. Se genera con `npm run revision-retos -- natremia` desde `src/temas/natremia/retos.ts`; no se edita a mano |
| `docs/natremia/notas-interaccion.md` | Notas entre causas (9) e interacciones de los tratamientos (5) de la natremia (N8b): qué muestra el modelo y PMID |
| `docs/natremia/capturas-n8/` | Capturas de la N8b (móvil 412×915 y escritorio 1366×768): retos de la natremia sin corregir y corregidos (extremo de la rueda, «Horas», otra escala, bebida oculta), reto del profesor con «Horas» aguda, valores orientativos, una nota, una interacción y la hipertensión; desde la N8d, valores con la analítica a la vista, retos 12 y 13 con la bebida neutralizada, aviso «precaución» y la nota de Ajustes (`node scripts/capturas-n8.mjs`) |
| `docs/natremia/revision-n1-fable.md` | Revisión fisiológica de la N1 por Fable 5.2; su sección 7 (M1–M10) es la base del motor compartido (N2) |
| `docs/natremia/revision-n5-fable.md` | Revisión de Fable 5.2 de los textos de la fase N5 (fichas, «Qué mirar», textos de la vista y animación) |
| `docs/natremia/revision-n6c-fable.md` | Revisión de Fable 5.2 de los textos de la N6c (tratamientos) |
| `docs/natremia/revision-sudor-fable.md` | Revisión de Fable 5.2 de los textos de la salida «sudor» |
| `docs/natremia/capturas-n5c/` | Capturas de la fase N5 (`antes/` y `despues/`) |
| `docs/natremia/capturas-n5d/` | Capturas de la fase N5d (`antes/` y `despues/`) |
