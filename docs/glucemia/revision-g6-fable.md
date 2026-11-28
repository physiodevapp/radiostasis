# Glucemia, diabetes y ejercicio — Revisión de Fable 5.2 de la propuesta de la fase G6 (tratamientos)

28 nov 2026 · revisión fisiológica, farmacológica, docente y de fuentes de `docs/glucemia/propuesta-g6.md` (v0.2, sesión G6a' de Opus 5.5), sobre la base calibrada de la fase G3c. No se ha tocado código, datos ni tests: solo este documento. **Lo marcado [MODELO] cambia contenido docente (relaciones, pesos, casos, avisos); [MOTOR], un cambio pequeño de `src/motor/motor.ts`; [TEXTO], solo redacción.** Las decisiones van numeradas J1–J29, con opción principal y alternativa, y al final están mis respuestas a P1–P20, los supuestos para Edu y «Qué cambia lo esperable».

## Cómo lo he comprobado

- **Prototipo.** Copia del prototipo de la propuesta (`/tmp/claude-0/g6b/`) fuera del repositorio, con el motor real (`simular` de `src/motor/motor.ts`) y el modelo de la rama (`glucemia`, base de la fase G3c), los pesos de la v0.2 (458 en 0,25; 460 en 0,2; 461 en 0,5; 466 en 8; 443 en 2; 414 en 0,6) y los tratamientos de base emulados como en la propuesta (tipo `causa`). **Reproduce la tabla de la propuesta** (casos 16–44, con dos decimales) y los casos 1–15 dan diferencia 0.
- **Variantes.** Encima, una función que cambia relaciones, listas y pesos, para probar cada alternativa de este documento. Los números entre paréntesis son valores del modelo (−1 a +1). **No son una calibración**: dicen qué sale solo y qué no.
- **Convergencia.** Una rejilla que la propuesta no tenía: 8 pacientes (sano, tipo 2, tipo 1, resistencia 0,5, déficit 0,5, enfermedad renal, ayuno y estrés) × las 31 combinaciones de los cinco tratamientos de base × dos dosis × «Días» y estado estable × amortiguación 0,1, 0,15 y 0,2 (**2976 simulaciones**), y 1200 al azar con tres semillas, la mitad en «Horas».
- **Fuentes.** Las 60 frases de la propuesta, vueltas a cotejar con `/tmp/claude-0/g1s/cotejar-g1.mts` (E-utilities, `NODE_USE_ENV_PROXY=1`): **60 de 60 en el resumen de PubMed** (cuento 38 artículos distintos, no 35). Y **20 frases nuevas de 15 artículos, 20 de 20** (apartado 10).

