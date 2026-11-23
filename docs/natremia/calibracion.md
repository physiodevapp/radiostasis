# Calibración del tema de natremia (fase N3)

23 nov 2026 · modelo v0.2 de `docs/natremia/propuesta-modelo.md` como datos (`src/temas/natremia/`) · 14 casos como tests (`tests/natremia.test.ts`) · **pendiente de revisión por Edu**

## Resumen

<!-- RESUMEN -->

Este documento recoge:

1. **Cambios de parámetros y de estructura** que no son intensidades: el paso de integración, el horizonte de «días», un umbral en la 63, el peso de las relaciones que modulan y una asimetría en la 225. Se explican uno a uno.
2. **Ajustes de intensidad**, en `src/temas/natremia/calibracion.ts`, con su valor de partida (el de la propuesta), el nuevo y el motivo. Un test exige que cada ajuste parta del valor de la propuesta.
3. **Celdas de la tabla que no caben con ninguna intensidad** porque contradicen a otras celdas. Quedan como `pendientes` en `src/temas/natremia/casos.ts`: su test se omite con el motivo y se lista aquí, con una propuesta para que Edu decida.

La biblioteca común no cambia para la hipertensión: `tests/instantanea.test.ts` sigue exigiendo sus mismos valores numéricos y pasa.

## Cambios de parámetros y de estructura

| Qué | Antes | Después | Motivo |
| --- | --- | --- | --- |
| Paso de los acumuladores (`parametros.paso`) | 0,02 (el de la hipertensión) | 0,005 | El bucle del agua (natremia → osmolaridad → sed y ADH → agua) tiene mucha ganancia. Con el paso de la hipertensión los nodos rápidos van por detrás de los acumuladores y los casos 6, 8, 12 y 13 oscilaban sin llegar al estado estable. Con 0,005 convergen todos, y el resultado ya no depende del paso. |
| Horizonte de «días» (`parametros.horizonteDias`) | 1 | 0,4 | Regla del estado estable: en «días» la falta de agua (casos 10 y 11) tiene que haber vaciado el agua sin que el riñón haya recuperado todavía el sodio (sodio «=», volumen extracelular y circulante «↓»). Con 1, el sodio ya había subido. |
| Umbral de la 63\* (volumen circulante efectivo → ADH) | sin umbral | −0,2 | La ADH no osmótica no es significativa hasta perder un 8 % del volumen (PMID 4750450, ya citado en la relación y en la propuesta). Sin umbral, la pequeña bajada de volumen de la dieta baja en sal liberaba ADH y daba hiponatremia (caso 13). |
| La 216 (insuficiencia cardíaca o cirrosis ⊗ 214 y 75) | −0,7 | −1 | El escape (75) tiene que fallar del todo en la insuficiencia cardíaca y la cirrosis (frase de PMID 2193561, «impairing normal escape»): con −0,7 el agua retenida seguía bajando la reabsorción de agua y la orina no bajaba (caso 7). |
| Pesos de las relaciones que modulan | no se podían calibrar | se pueden ajustar con `aplicarAjustes` y `npm run calibrar -- natremia --modula` | La 221 (solutos), la 216 y la 121 deciden casos enteros. `src/motor/ajustes.ts` acepta ahora la intensidad de una relación `modula` (un bloqueo sigue sin poder ajustarse). |
| Convención isotónica | 202 = 206 | 202 = 206 (fijadas juntas en la calibración) | Se mantiene: perder un líquido igual al plasma no cambia la natremia. |

## Ajustes de intensidad

<!-- TABLA -->

## Celdas pendientes de decisión de Edu

<!-- PENDIENTES -->

## Cómo se ha calibrado

`npm run calibrar -- natremia` parte del modelo sin calibrar (`natremiaSinCalibrar`) y busca intensidades que acerquen cada valor a su flecha. Para la natremia se usó la estrategia evolutiva (`--metodo es`) con `--modula`, `--negativas 8,9,64,227,225` (permite un peso distinto por debajo de 0), `--congeladas 202:intensidad,206:intensidad,205:intensidad,204:intensidad` (la convención isotónica y la velocidad del sodio se fijaron a mano) y `--max-iteraciones 80000`. Antes se razonó a mano el balance de agua, que es lo que decide casi todos los casos en estado estable:

- Sin flujo de sodio mantenido, en estado estable el riñón recupera el sodio hasta que el volumen circulante efectivo vuelve a 0 (regla del estado estable). Entonces el sodio corporal sigue al agua (sodio ≈ −(213/212) × agua) y la natremia se mueve algo más que el agua.
- Lo que se bebe iguala lo que se orina más lo que se pierde. Eso ata la sed a la diuresis: con 13 y 19 iguales, en la diabetes insípida la sed es la diuresis, y en la polidipsia la diuresis es la bebida más la sed.
- La sed baja menos de lo que sube (asimetría de la 9): en el SIADH y en la dieta pobre en solutos la osmolaridad baja mucho y la sed solo «↓», y en la diabetes insípida la sed sube «↑↑» con la osmolaridad «= o ↑».

El script de diagnóstico que se usó no se versiona; `tests/natremia.test.ts` lista cada caso con lo obtenido y lo esperado.
