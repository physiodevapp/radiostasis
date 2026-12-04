# Documentación de Radiostasis

Documentos comunes y de la hipertensión. Los de cada tema están en el `README.md` de su carpeta: [`natremia/`](natremia/README.md), [`insuficiencia-cardiaca/`](insuficiencia-cardiaca/README.md), [`glucemia/`](glucemia/README.md) y [`rediseno/`](rediseno/README.md). Una fase nueva añade su documento a la tabla del `README.md` de su carpeta.

| Archivo | Qué contiene |
| --- | --- |
| `docs/modelo-v2.1.md` | Modelo fisiológico revisado: 12 causas, 17 mecanismos, 6 salidas, analítica, 73 relaciones, tabla de 12 casos con resultados esperados, errores frecuentes y matices (D1–D6), avisos de realismo |
| `docs/diseno.md` | Diseño cerrado: distribución, componentes, dos temas, animaciones y accesibilidad |
| `docs/plan.md` | Alcance de la v1, hitos de construcción y lo que queda fuera |
| `docs/revision-fichas-3d.md` | Todos los textos de las fichas, capas y animaciones para revisarlos con Fable 5.2. Se genera con `npm run revision-fichas` desde `src/temas/hipertension/fichas.ts`; no se edita a mano |
| `docs/notas-interaccion.md` | Notas de interacción entre causas (fase 6): qué muestra el modelo en cada pareja y fuentes con PMID |
| `docs/retos.md` | Los 10 retos del modo reto (fase 6). Se genera con `npm run revision-retos` desde `src/temas/hipertension/retos.ts`; no se edita a mano |
| `docs/prototipo/*.dc.html` | Prototipo del lienzo de diseño (4 pantallas). Referencia visual: el marcado y los estilos se pueden portar, pero el formato `.dc.html` no funciona fuera del lienzo |
| `docs/fuentes.md` | Fuentes de cada relación (PMID, cómo se comprobó y la frase literal que la respalda) y bibliografía. Se genera con `npm run fuentes` desde la bibliografía común (`src/fisiologia/bibliografia.ts`) y las relaciones del tema; no se edita a mano |
| `docs/calibracion.md` | Calibración del modelo de hipertensión (hito 3a): ajustes con valor de partida, nuevo y motivo |
| `docs/revision-fisiologica-3a.md` | Revisión fisiológica del hito 3a (modelo calibrado, 158/158) |
| `docs/revision-p5-48.md` | Revisión de los dos puntos a medias del hito 3a: P5 (relación 77) y relación 48 |
| `docs/revision-avisos-3e.md` | Textos del hito 3e (avisos de realismo y ajustes) para revisarlos con Fable 5.2 |
| `docs/revision-avisos-3e-fable.md` | Revisión de Fable 5.2 de los textos del hito 3e |
| `docs/revision-hipotiroidismo-3e.md` | Revisión de la sistólica del hipotiroidismo y la frecuencia de las hormonas tiroideas (hito 3e) |
| `docs/revision-fichas-3d-fable.md` | Revisión docente de las fichas del hito 3d |
| `docs/revision-fase-4-fable.md` | Revisión docente de la fase 4 (fármacos) |
| `docs/propuesta-fase-5.md` | Fase 5, ejercicio agudo y crónico: propuesta aprobada por Edu el 16 nov 2026 |
| `docs/revision-fase-5-fable.md` | Revisión docente de la fase 5 (ejercicio) |
| `docs/revision-fase-6-fable.md` | Revisión docente de la fase 6 (uso docente) |
| `docs/revision-retos-enlace-fable.md` | Revisión de Fable 5.2 de los textos de «Retos por enlace» |
| `docs/valores-orientativos.md` | Valores orientativos de analítica y presión de la hipertensión (fase 6): fuentes y propuesta |
| `docs/revision-valores-fable.md` | Revisión docente de los valores orientativos de la hipertensión (fase 6) |
| `docs/revision-fase-7.md` | Textos de la fase 7 (lateralidad de la estenosis) para revisarlos con Fable 5.2. Se genera con `npm run revision-fase-7`; no se edita a mano |
| `docs/revision-fase-7-fable.md` | Revisión docente de la fase 7 (lateralidad de la estenosis) |
| `docs/revision-edad-fable.md` | Revisión de Fable 5.2 de los textos de la relación 121 (la edad refuerza la falta de agua) |
| `docs/revision-fuentes-fable.md` | Revisión de Fable 5.2 de los textos y las fuentes propias (19 nov 2026) |
| `docs/revision-final-fable.md` | Revisión final de Fable 5.2 de la rama `ccr-a4218603-i46ppz` antes de fusionar (19 nov 2026) |
| `docs/hub-physiq.md` | Enlace desde el hub PhysiQ: convención `?sat=` + fragmento + aviso (17 nov 2026) |
| `docs/propuesta-claude-md.md` | Propuesta (4 dic 2026) de dividir el `CLAUDE.md` en uno raíz corto y uno por zona, con el índice de documentos repartido en `README.md` por carpeta |
