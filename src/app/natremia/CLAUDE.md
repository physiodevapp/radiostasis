# Vista de la natremia (agua y sodio)

Detalle de la zona; las reglas comunes están en el `CLAUDE.md` raíz y el modelo del tema en `src/temas/natremia/CLAUDE.md`. Documentos: [`docs/natremia/README.md`](../../../docs/natremia/README.md).

- **Sudor en el dibujo de la natremia (N7c, `docs/natremia/vista-n7.md`)**: solo en «Horas» con sudor > 0,01 (`Dibujo.sudor`, `porosSudor`, `periodoSudor`, `conductoSudor`); sale de la pared del plasma por una glándula y la piel. La fila «Gotas del sudor» de «Qué muestra la vista» usa `deVista: 'sudor'` y se oculta cuando `valorLista` devuelve `oculta`. Las gotas de las pérdidas digestivas llevan cuatro puntos de sodio; las del sudor, uno.
