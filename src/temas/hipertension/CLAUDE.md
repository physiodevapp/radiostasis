# Hipertensión (tema)

Detalle de la zona; las reglas comunes están en el `CLAUDE.md` raíz. Documentos de la hipertensión: [`docs/README.md`](../../../docs/README.md).

- La tabla de casos de `docs/modelo-v2.1.md` es la **batería de tests**: cada caso es un test que compara flechas con los umbrales definidos (= por debajo de 0,15 · ↑/↓ hasta 0,5 · ↑↑/↓↓ desde 0,5).

- **La hipertensión, idéntica**: `tests/instantanea.test.ts` compara los valores numéricos de sus casos, retos y sesiones de ejercicio (tres escalas) y el modelo como datos con `tests/instantaneas/hipertension.json` (tolerancia 1e-12). Si falla, algo ha cambiado el modelo de hipertensión: no se regenera (`npm run instantanea`) sin el visto bueno de Edu.
