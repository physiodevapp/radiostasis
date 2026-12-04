/*
 * Rediseño de la vista «el combustible» (glucemia) sobre el fondo anatómico.
 * Ronda de diseño del 4 dic 2026 (docs/rediseno/vista-combustible.md).
 *
 * Es la tabla «valor del modelo → propiedad visual» sobre el fondo, hecha
 * código y sin DOM. Las fórmulas NO están aquí: los casos traen el
 * `DibujoGlucemia` que calcula src/app/glucemia/calculo.ts (calcularDibujo)
 * con los valores del motor (simular). Este archivo solo decide la forma y la
 * colocación de cada propiedad sobre `combustible-movil.webp` (824 × 1188).
 *
 *   RSG.calcular(dibujo, { disposicion: 'movil' | 'escritorio' })
 *     → { viewBox, capas: [{ d, fill, stroke, sw, dash, op, tr, anim, dur }], rotulos, aria }
 *   RSG.svg(r, { fondo, animar }) → el SVG en texto (página autónoma).
 *
 * Coordenadas: píxeles del fondo del móvil. El escritorio usa el mismo fondo
 * con un viewBox más ancho y los rótulos en los márgenes.
 */
(function (raiz) {
  'use strict';
  var CASOS = /*CASOS*/{"c1":{"nombre":"Caso 1 · Control: sano","causas":{},"escala":"estable","reto":false,"dibujo":{"escala":"estable","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.16,"fracCetonas":0,"glucados":0,"relojHematies":false},"higado":{"llenado":0.55,"granulos":11,"reloj":false,"wGlucogenolisis":3.3,"tGlucogenolisis":2400,"wGluconeogenesis":3.3,"tGluconeogenesis":2400,"giro":6000,"wCetonas":3.3,"tCetonas":2400,"rombos":0,"wAG":3.3,"tAG":2400,"insulina":2,"glucagon":2,"resistencia":0},"pancreas":{"betaVivas":8,"betaNeutras":false,"insulina":2,"glucagon":2,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":15,"acidos":3,"wAG":3.3,"tAG":2400,"insulina":2,"resistencia":0},"musculo":{"abiertas":3,"wEntrada":3.3,"tEntrada":2400,"insulina":2,"resistencia":0},"rinon":{"nivel":0.5,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":3,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa = · cetonas =","higado":["Hígado","sale glucosa =","glucógeno ="],"pancreas":["Páncreas (islote)","insulina = · glucagón =",""],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos =","insulina ="],"musculo":["Músculo","capta glucosa =",""],"rinon":["Riñón y suprarrenal","glucosa en orina =",""]},"resumen":"glucosa = · cetonas = · insulina ="},"mapa":{"nombre":"Glucosa normal, sin cetosis","zona":"normal","cetoacidosis":false}},"c3":{"nombre":"Caso 3 · Ayuno (cetosis fisiológica) · Días","causas":{"ayuno":1},"escala":"dias","reto":false,"dibujo":{"escala":"dias","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.15682331009168976,"fracCetonas":0.07208687478343885,"glucados":0,"relojHematies":true},"higado":{"llenado":0.053366359125937325,"granulos":1,"reloj":false,"wGlucogenolisis":1.5,"tGlucogenolisis":4754,"wGluconeogenesis":3.8,"tGluconeogenesis":2124,"giro":5311,"wCetonas":3.9,"tCetonas":2049,"rombos":1,"wAG":4.1,"tAG":1973,"insulina":2,"glucagon":2,"resistencia":0},"pancreas":{"betaVivas":8,"betaNeutras":false,"insulina":2,"glucagon":2,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":true,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":13.6,"acidos":4,"wAG":4.1,"tAG":1973,"insulina":2,"resistencia":0},"musculo":{"abiertas":3,"wEntrada":3,"tEntrada":2608,"insulina":2,"resistencia":0},"rinon":{"nivel":0.49097531276048223,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":4,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa = · cetonas ↑","higado":["Hígado","sale glucosa =","glucógeno ↓↓ · cetonas ↑"],"pancreas":["Páncreas (islote)","insulina = · glucagón =",""],"intestino":["Intestino","en ayuno: no entra nada",""],"grasa":["Grasa","ácidos grasos ↑","insulina ↓"],"musculo":["Músculo","capta glucosa =",""],"rinon":["Riñón y suprarrenal","glucosa en orina =",""]},"resumen":"glucosa = · cetonas ↑ · insulina ↓"},"mapa":{"nombre":"Cetosis con glucosa normal","zona":"cetosis","cetoacidosis":false}},"c4":{"nombre":"Caso 4 · Tipo 1 sin insulina · Días","causas":{"deficitInsulina":1},"escala":"dias","reto":false,"dibujo":{"escala":"dias","sangre":{"relleno":"#3d204b","acida":true,"fracGlucosa":0.27164171854673114,"fracCetonas":0.18947120325602906,"glucados":0,"relojHematies":true},"higado":{"llenado":0.2798085667577799,"granulos":6,"reloj":false,"wGlucogenolisis":3.3,"tGlucogenolisis":2382,"wGluconeogenesis":5,"tGluconeogenesis":1614,"giro":4036,"wCetonas":5.2,"tCetonas":1578,"rombos":3,"wAG":5.1,"tAG":1606,"insulina":0,"glucagon":3,"resistencia":0},"pancreas":{"betaVivas":0,"betaNeutras":false,"insulina":0,"glucagon":3,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":11.8,"acidos":5,"wAG":5.1,"tAG":1606,"insulina":0,"resistencia":0},"musculo":{"abiertas":2,"wEntrada":2.4,"tEntrada":3209,"insulina":0,"resistencia":0},"rinon":{"nivel":0.8171639731441225,"rebosa":true,"wRebose":2.1,"tRebose":3228,"gotas":3,"glucosaEnOrina":true,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":5,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida","higado":["Hígado","sale glucosa ↑","glucógeno ↓ · cetonas ↑↑"],"pancreas":["Páncreas (islote)","insulina ↓↓ · glucagón ↑","sin células β"],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos ↑↑","insulina ↓↓"],"musculo":["Músculo","capta glucosa ↓",""],"rinon":["Riñón y suprarrenal","glucosa en orina ↑",""]},"resumen":"glucosa ↑↑ · cetonas ↑↑ · insulina ↓↓"},"mapa":{"nombre":"Cetoacidosis","zona":"hiperglucemia-cetosis","cetoacidosis":true}},"c9":{"nombre":"Caso 9 · Estrés agudo en una persona sana · Minutos","causas":{"estresAgudo":1},"escala":"minutos","reto":false,"dibujo":{"escala":"minutos","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.2041064472894135,"fracCetonas":0,"glucados":0,"relojHematies":true},"higado":{"llenado":0.55,"granulos":11,"reloj":true,"wGlucogenolisis":4.1,"tGlucogenolisis":1981,"wGluconeogenesis":3.7,"tGluconeogenesis":2159,"giro":5398,"wCetonas":4,"tCetonas":1998,"rombos":1,"wAG":4.4,"tAG":1847,"insulina":2,"glucagon":2,"resistencia":0},"pancreas":{"betaVivas":8,"betaNeutras":false,"insulina":2,"glucagon":2,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":13.1,"acidos":4,"wAG":4.4,"tAG":1847,"insulina":2,"resistencia":0},"musculo":{"abiertas":3,"wEntrada":3.3,"tEntrada":2432,"insulina":2,"resistencia":0},"rinon":{"nivel":0.6253024070721974,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":3,"cortisol":0,"relojCortisol":true},"carriles":{"acidos":4,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑ · cetonas =","higado":["Hígado","sale glucosa ↑","glucógeno = · cetonas ↑"],"pancreas":["Páncreas (islote)","insulina = · glucagón =",""],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos ↑","insulina ="],"musculo":["Músculo","capta glucosa =","lactato ↑"],"rinon":["Riñón y suprarrenal","glucosa en orina =","adrenalina ↑↑ · cortisol ="]},"resumen":"glucosa ↑ · cetonas = · insulina ="},"mapa":{"nombre":"Hiperglucemia sin cetosis","zona":"hiperglucemia","cetoacidosis":false}},"c13":{"nombre":"Caso 13 · Diabetes esteroidea","causas":{"corticoides":1,"resistenciaInsulina":1},"escala":"estable","reto":false,"dibujo":{"escala":"estable","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.25401349007876023,"fracCetonas":4.215921342651545e-51,"glucados":2,"relojHematies":false},"higado":{"llenado":0.6251841445185015,"granulos":13,"reloj":false,"wGlucogenolisis":3.4,"tGlucogenolisis":2340,"wGluconeogenesis":4.2,"tGluconeogenesis":1933,"giro":4832,"wCetonas":1.8,"tCetonas":4081,"rombos":0,"wAG":3.3,"tAG":2400,"insulina":3,"glucagon":1,"resistencia":0.9},"pancreas":{"betaVivas":8,"betaNeutras":false,"insulina":3,"glucagon":1,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":15,"acidos":3,"wAG":3.3,"tAG":2400,"insulina":3,"resistencia":0.9},"musculo":{"abiertas":2,"wEntrada":2.1,"tEntrada":3655,"insulina":3,"resistencia":0.9},"rinon":{"nivel":0.7670837786328415,"rebosa":true,"wRebose":1.5,"tRebose":4286,"gotas":3,"glucosaEnOrina":true,"apagados":0,"rayos":0,"cortisol":5,"relojCortisol":false},"carriles":{"acidos":3,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑↑ · cetonas =","higado":["Hígado","sale glucosa ↑","glucógeno ↑"],"pancreas":["Páncreas (islote)","insulina ↑ · glucagón ↓",""],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos =","resiste · insulina ↑"],"musculo":["Músculo","capta glucosa ↓","resiste a la insulina"],"rinon":["Riñón y suprarrenal","glucosa en orina ↑","adrenalina = · cortisol ↑↑"]},"resumen":"glucosa ↑↑ · cetonas = · insulina ↑"},"mapa":{"nombre":"Hiperglucemia sin cetosis","zona":"hiperglucemia","cetoacidosis":false}},"cad":{"nombre":"Tipo 1 con cetoacidosis · estado estable","causas":{"deficitInsulina":1},"escala":"estable","reto":false,"dibujo":{"escala":"estable","sangre":{"relleno":"#3d204b","acida":true,"fracGlucosa":0.2692609790992727,"fracCetonas":0.18947121167272987,"glucados":2,"relojHematies":false},"higado":{"llenado":0.24469744849175748,"granulos":5,"reloj":false,"wGlucogenolisis":3.1,"tGlucogenolisis":2528,"wGluconeogenesis":5,"tGluconeogenesis":1614,"giro":4036,"wCetonas":5.2,"tCetonas":1578,"rombos":3,"wAG":5.1,"tAG":1606,"insulina":0,"glucagon":3,"resistencia":0},"pancreas":{"betaVivas":0,"betaNeutras":false,"insulina":0,"glucagon":3,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":11.8,"acidos":5,"wAG":5.1,"tAG":1606,"insulina":0,"resistencia":0},"musculo":{"abiertas":2,"wEntrada":2.4,"tEntrada":3220,"insulina":0,"resistencia":0},"rinon":{"nivel":0.810400508804752,"rebosa":true,"wRebose":2,"tRebose":3336,"gotas":3,"glucosaEnOrina":true,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":5,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida","higado":["Hígado","sale glucosa ↑","glucógeno ↓↓ · cetonas ↑↑"],"pancreas":["Páncreas (islote)","insulina ↓↓ · glucagón ↑","sin células β"],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos ↑↑","insulina ↓↓"],"musculo":["Músculo","capta glucosa ↓",""],"rinon":["Riñón y suprarrenal","glucosa en orina ↑",""]},"resumen":"glucosa ↑↑ · cetonas ↑↑ · insulina ↓↓"},"mapa":{"nombre":"Cetoacidosis","zona":"hiperglucemia-cetosis","cetoacidosis":true}},"c11":{"nombre":"Caso 11 · Tipo 1 con una infección · Días","causas":{"deficitInsulina":0.8,"estresAgudo":1},"escala":"dias","reto":false,"dibujo":{"escala":"dias","sangre":{"relleno":"#3c204e","acida":true,"fracGlucosa":0.289903790532012,"fracCetonas":0.19409943575089125,"glucados":0,"relojHematies":true},"higado":{"llenado":0.24447423785869243,"granulos":5,"reloj":false,"wGlucogenolisis":3.3,"tGlucogenolisis":2406,"wGluconeogenesis":5.4,"tGluconeogenesis":1523,"giro":3808,"wCetonas":5.2,"tCetonas":1559,"rombos":3,"wAG":5.4,"tAG":1513,"insulina":0,"glucagon":3,"resistencia":0},"pancreas":{"betaVivas":2,"betaNeutras":false,"insulina":1,"glucagon":3,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":11.2,"acidos":6,"wAG":5.4,"tAG":1513,"insulina":0,"resistencia":0},"musculo":{"abiertas":1,"wEntrada":1.9,"tEntrada":3892,"insulina":0,"resistencia":0},"rinon":{"nivel":0.8690448594659431,"rebosa":true,"wRebose":2.6,"tRebose":2617,"gotas":4,"glucosaEnOrina":true,"apagados":0,"rayos":3,"cortisol":3,"relojCortisol":false},"carriles":{"acidos":6,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑↑ · cetonas ↑↑ · ácida","higado":["Hígado","sale glucosa ↑↑","glucógeno ↓↓ · cetonas ↑↑"],"pancreas":["Páncreas (islote)","insulina ↓↓ · glucagón ↑","faltan células β"],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos ↑↑","insulina ↓↓"],"musculo":["Músculo","capta glucosa ↓↓","lactato ↑"],"rinon":["Riñón y suprarrenal","glucosa en orina ↑","adrenalina ↑↑ · cortisol ↑↑"]},"resumen":"glucosa ↑↑ · cetonas ↑↑ · insulina ↓↓"},"mapa":{"nombre":"Cetoacidosis","zona":"hiperglucemia-cetosis","cetoacidosis":true}},"c2":{"nombre":"Caso 2 · Tras una comida · Minutos","causas":{"comida":1},"escala":"minutos","reto":false,"dibujo":{"escala":"minutos","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.1950350705766442,"fracCetonas":0,"glucados":0,"relojHematies":true},"higado":{"llenado":0.55,"granulos":11,"reloj":true,"wGlucogenolisis":2.1,"tGlucogenolisis":3642,"wGluconeogenesis":1.9,"tGluconeogenesis":3942,"giro":9855,"wCetonas":1.6,"tCetonas":4564,"rombos":0,"wAG":2.6,"tAG":3001,"insulina":3,"glucagon":1,"resistencia":0},"pancreas":{"betaVivas":8,"betaNeutras":false,"insulina":3,"glucagon":1,"incretinas":1},"intestino":{"comidaActiva":1,"comidaFantasma":false,"ayunoActivo":false,"bocados":10,"wSalida":5.8,"tSalida":1412,"wIncretinas":3.5},"grasa":{"rGota":15,"acidos":2,"wAG":2.6,"tAG":3001,"insulina":3,"resistencia":0},"musculo":{"abiertas":4,"wEntrada":4.2,"tEntrada":1920,"insulina":3,"resistencia":0},"rinon":{"nivel":0.5995314505018301,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":true},"carriles":{"acidos":2,"incretinas":5},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑ · cetonas =","higado":["Hígado","sale glucosa ↓↓","glucógeno ="],"pancreas":["Páncreas (islote)","insulina ↑↑ · glucagón ↓",""],"intestino":["Intestino","entra glucosa ↑↑","incretinas al páncreas"],"grasa":["Grasa","ácidos grasos ↓","insulina ↑"],"musculo":["Músculo","capta glucosa ↑",""],"rinon":["Riñón y suprarrenal","glucosa en orina =",""]},"resumen":"glucosa ↑ · cetonas = · insulina ↑"},"mapa":{"nombre":"Hiperglucemia sin cetosis","zona":"hiperglucemia","cetoacidosis":false}},"basal":{"nombre":"Tipo 1 con insulina basal","causas":{"deficitInsulina":1,"insulinaBasal":0.7},"escala":"estable","reto":false,"dibujo":{"escala":"estable","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.16992279958482884,"fracCetonas":0.01173619532728755,"glucados":0,"relojHematies":false},"higado":{"llenado":0.5124305943161113,"granulos":10,"reloj":false,"wGlucogenolisis":3.3,"tGlucogenolisis":2401,"wGluconeogenesis":3.5,"tGluconeogenesis":2275,"giro":5688,"wCetonas":3.4,"tCetonas":2336,"rombos":0,"wAG":3.3,"tAG":2400,"insulina":2,"glucagon":2,"resistencia":0},"pancreas":{"betaVivas":0,"betaNeutras":false,"insulina":0,"glucagon":2,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":15,"acidos":3,"wAG":3.3,"tAG":2400,"insulina":2,"resistencia":0},"musculo":{"abiertas":3,"wEntrada":3.3,"tEntrada":2379,"insulina":2,"resistencia":0},"rinon":{"nivel":0.5281897715478092,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":3,"incretinas":0},"inyeccion":{"visible":true,"contenido":["insulina"]},"rotulos":{"cabecera":"Sangre · glucosa = · cetonas =","higado":["Hígado","sale glucosa =","glucógeno ="],"pancreas":["Páncreas (islote)","insulina ↓↓ · glucagón =","sin células β · se inyecta"],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos =","insulina ="],"musculo":["Músculo","capta glucosa =",""],"rinon":["Riñón y suprarrenal","glucosa en orina =",""]},"resumen":"glucosa = · cetonas = · insulina ="},"mapa":{"nombre":"Glucosa normal, sin cetosis","zona":"normal","cetoacidosis":false}},"reto":{"nombre":"Reto sin corregir (caso 7)","causas":{"resistenciaInsulina":1,"deficitInsulina":0.3},"escala":"estable","reto":true,"dibujo":{"escala":"estable","sangre":{"relleno":"#4a1416","acida":false,"fracGlucosa":0.22225855595018723,"fracCetonas":5.145683174485961e-49,"glucados":1,"relojHematies":false},"higado":{"llenado":0.4522967838157565,"granulos":9,"reloj":false,"wGlucogenolisis":3.3,"tGlucogenolisis":2385,"wGluconeogenesis":3.9,"tGluconeogenesis":2047,"giro":5117,"wCetonas":3,"tCetonas":2631,"rombos":0,"wAG":3.3,"tAG":2400,"insulina":2,"glucagon":2,"resistencia":0},"pancreas":{"betaVivas":8,"betaNeutras":true,"insulina":2,"glucagon":2,"incretinas":0},"intestino":{"comidaActiva":0,"comidaFantasma":false,"ayunoActivo":false,"bocados":0,"wSalida":0,"tSalida":8000,"wIncretinas":0},"grasa":{"rGota":15,"acidos":3,"wAG":3.3,"tAG":2400,"insulina":2,"resistencia":0},"musculo":{"abiertas":2,"wEntrada":2.7,"tEntrada":2848,"insulina":2,"resistencia":0},"rinon":{"nivel":0.6768708975857591,"rebosa":false,"wRebose":0.8,"tRebose":8000,"gotas":2,"glucosaEnOrina":false,"apagados":0,"rayos":0,"cortisol":0,"relojCortisol":false},"carriles":{"acidos":3,"incretinas":0},"inyeccion":{"visible":false,"contenido":[]},"rotulos":{"cabecera":"Sangre · glucosa ↑ · cetonas =","higado":["Hígado","sale glucosa ↑","glucógeno ↓"],"pancreas":["Páncreas (islote)","insulina = · glucagón =",""],"intestino":["Intestino","entre comidas",""],"grasa":["Grasa","ácidos grasos =","insulina ="],"musculo":["Músculo","capta glucosa ↓",""],"rinon":["Riñón y suprarrenal","glucosa en orina =",""]},"resumen":"glucosa ↑ · cetonas = · insulina ="},"mapa":{"nombre":"Hiperglucemia sin cetosis","zona":"hiperglucemia","cetoacidosis":false}}}/*FIN*/;

  var C = {
    fondo: '#1C1916', texto: '#EDE6D6', texto2: '#CFC6B6', tenue: '#A89F91', acento: '#F2B544',
    glucosa: '#F3E7C6', cetona: '#B58BD9', insulina: '#7FC8A9', glucagon: '#E38A6B', grasa: '#E3C26A', incretina: '#9FC9E0', glucogeno: '#E3B95C',
    rinon: '#7A3A36', rinonBorde: '#C98C80', corteza: '#D9B45A', orina: '#D9C76A',
    pared: '#C98C80', hematie: '#B3362F', hematieBorde: '#D04A42', vacio: '#8A7464', membrana: '#E8DCC4',
    musculo: '#8E3A34', estria: '#A8574D', adipocito: '#D9CBB0', lupa: '#211A17', lupaBorde: '#CFC6B6',
  };

  // ---------- Formas ----------
  function n(x) { return Math.round(x * 10) / 10; }
  function circulo(x, y, r) { return 'M' + n(x - r) + ' ' + n(y) + 'a' + n(r) + ' ' + n(r) + ' 0 1 0 ' + n(2 * r) + ' 0a' + n(r) + ' ' + n(r) + ' 0 1 0 ' + n(-2 * r) + ' 0Z'; }
  function elipse(x, y, rx, ry) { return 'M' + n(x - rx) + ' ' + n(y) + 'a' + n(rx) + ' ' + n(ry) + ' 0 1 0 ' + n(2 * rx) + ' 0a' + n(rx) + ' ' + n(ry) + ' 0 1 0 ' + n(-2 * rx) + ' 0Z'; }
  function rect(x, y, w, h, r) { r = r || 0; return 'M' + n(x + r) + ' ' + n(y) + 'H' + n(x + w - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'V' + n(y + h - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + r + 'H' + n(x + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + (-r) + 'V' + n(y + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + (-r) + 'Z'; }
  function hex(x, y, r) { var d = ''; for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i; d += (i ? 'L' : 'M') + n(x + r * Math.cos(a)) + ' ' + n(y + r * Math.sin(a)); } return d + 'Z'; }
  function tri(x, y, r) { return 'M' + n(x) + ' ' + n(y - r) + 'L' + n(x + r * 0.95) + ' ' + n(y + r * 0.7) + 'L' + n(x - r * 0.95) + ' ' + n(y + r * 0.7) + 'Z'; }
  function rombo(x, y, r) { return 'M' + n(x) + ' ' + n(y - r) + 'L' + n(x + r * 0.8) + ' ' + n(y) + 'L' + n(x) + ' ' + n(y + r) + 'L' + n(x - r * 0.8) + ' ' + n(y) + 'Z'; }
  function cruz(x, y, r) { return 'M' + n(x - r) + ' ' + n(y) + 'H' + n(x + r) + 'M' + n(x) + ' ' + n(y - r) + 'V' + n(y + r); }
  function equis(x, y, r) { return 'M' + n(x - r) + ' ' + n(y - r) + 'l' + n(2 * r) + ' ' + n(2 * r) + 'm0 ' + n(-2 * r) + 'l' + n(-2 * r) + ' ' + n(2 * r); }
  function gota(x, y, k) { return 'M' + x + ' ' + y + 'c' + (-4 * k) + ' ' + (6 * k) + ' ' + (-5 * k) + ' ' + (8 * k) + ' ' + (-5 * k) + ' ' + (10 * k) + 'a' + (5 * k) + ' ' + (5 * k) + ' 0 0 0 ' + (10 * k) + ' 0c0 ' + (-2 * k) + ' ' + (-1 * k) + ' ' + (-4 * k) + ' ' + (-5 * k) + ' ' + (-10 * k) + 'z'; }
  /** Puntos repartidos a lo largo de una cúbica (de piezas.ts: aLoLargo, aquí sobre una curva). */
  function sobreCurva(m, p0, p1, p2, p3) {
    var r = [];
    for (var i = 0; i < m; i++) {
      var t = (i + 0.5) / m, u = 1 - t;
      r.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
    return r;
  }
  function curva(p0, p1, p2, p3) { return 'M' + p0.join(' ') + 'C' + p1.join(' ') + ' ' + p2.join(' ') + ' ' + p3.join(' '); }
  /** Riñón esquemático (judía), centrado en 0, el hilio hacia −x. No sale del render: se dibuja. */
  function judia(rx, ry) {
    var a = rx, b = ry;
    return 'M0 ' + (-b) + 'C' + n(0.77 * a) + ' ' + (-b) + ' ' + a + ' ' + n(-0.53 * b) + ' ' + a + ' 0C' + a + ' ' + n(0.53 * b) + ' ' + n(0.77 * a) + ' ' + b + ' 0 ' + b +
      'C' + n(-0.7 * a) + ' ' + b + ' ' + n(-a) + ' ' + n(0.6 * b) + ' ' + n(-0.95 * a) + ' ' + n(0.3 * b) + 'C' + n(-0.9 * a) + ' ' + n(0.15 * b) + ' ' + n(-0.45 * a) + ' ' + n(0.14 * b) + ' ' + n(-0.45 * a) + ' 0' +
      'C' + n(-0.45 * a) + ' ' + n(-0.14 * b) + ' ' + n(-0.9 * a) + ' ' + n(-0.15 * b) + ' ' + n(-0.95 * a) + ' ' + n(-0.3 * b) + 'C' + n(-a) + ' ' + n(-0.6 * b) + ' ' + n(-0.7 * a) + ' ' + (-b) + ' 0 ' + (-b) + 'Z';
  }
  function girar(px, py, cx, cy, grados) {
    var a = grados * Math.PI / 180, x = px, y = py;
    return [n(cx + x * Math.cos(a) - y * Math.sin(a)), n(cy + x * Math.sin(a) + y * Math.cos(a))];
  }

  // ---------- Sitios sobre el fondo (píxeles de combustible-movil.webp) ----------
  // Riñones: los del JSON del fondo (lugares.rinon_*). Lo demás, en huecos del render, sin calcar contornos.
  var RINON = { cx: 560.5, cy: 652.2, rx: 65.3, ry: 130.7, giro: -15, hilio: [489.2, 628.4] };
  var RINON_D = { cx: 264.6, cy: 670.0, rx: 65.3, ry: 130.7, giro: 15 };
  var SANGRE = { x: 380, y: 612, w: 66, h: 388 };                 // ventana sobre la aorta y la cava
  var HIGADO = { deposito: { x: 196, y: 384, w: 90, h: 150 }, engranaje: [340, 470], frasco: [298, 572], llaves: [216, 234, 252, 270], triangulos: [296, 314, 332, 350], yDock: 352 };
  var ISLOTE = { cx: 690, cy: 300, R: 72, cola: [575, 540], llaves: [550, 568, 586, 604], yDock: 262 };      // lupa del páncreas, con su asa hasta la cola
  var MUSCULO = { cx: 172, cy: 905, R: 76, asa: [318, 985] };       // lupa sobre el psoas
  var GRASA = { cx: 684, cy: 935, R: 70, asa: [782, 880] };         // lupa sobre la grasa del flanco
  var INTESTINO = { cx: 530, cy: 848 };                            // asas del intestino delgado (translúcidas en el render)
  var TUBO = { x: 652, y: 548, w: 36, h: 152 };                     // rebosadero, a la derecha del riñón
  var SUPRARRENAL = [522, 510];
  var JERINGA = { x: 378, y: 704, k: 2.4 };                        // la punta entra en la sangre por la izquierda

  var DISPOSICION = {
    movil: {
      viewBox: [40, 200, 744, 960], tam: [29, 23.5], salto: [26, 24.5],
      rotulos: {
        cabecera: { x: 412, y: 1118, ancla: 'middle' },
        higado: { x: 54, y: 250, ancla: 'start' },
        pancreas: { x: 774, y: 440, ancla: 'end' },
        rinon: { x: 774, y: 760, ancla: 'end' },
        intestino: { x: 54, y: 766, ancla: 'start' },
        musculo: { x: 54, y: 1018, ancla: 'start' },
        grasa: { x: 774, y: 1036, ancla: 'end' },
      },
    },
    escritorio: {
      viewBox: [-330, 210, 1484, 900], tam: [28, 23], salto: [27, 25],
      rotulos: {
        cabecera: { x: 412, y: 1088, ancla: 'middle' },
        higado: { x: -310, y: 400, ancla: 'start', hacia: [196, 420] },
        intestino: { x: -310, y: 700, ancla: 'start', hacia: [470, 850] },
        musculo: { x: -310, y: 900, ancla: 'start', hacia: [96, 905] },
        pancreas: { x: 1134, y: 300, ancla: 'end', hacia: [762, 300] },
        rinon: { x: 1134, y: 640, ancla: 'end', hacia: [690, 640] },
        grasa: { x: 1134, y: 935, ancla: 'end', hacia: [784, 935] },
      },
    },
  };

  var FL = /↑↑|↓↓|↑|↓|=/;
  var PALABRA = { '↑↑': 'sube mucho', '↑': 'sube', '↓↓': 'baja mucho', '↓': 'baja', '=': 'normal' };

  // ---------- De un DibujoGlucemia a capas ----------
  function calcular(d, op) {
    op = op || {};
    var dis = op.disposicion === 'escritorio' ? 'escritorio' : 'movil';
    var D = DISPOSICION[dis];
    var capas = [];
    function p(d_, o) { o = o || {}; capas.push({ d: d_, fill: o.fill || 'none', stroke: o.stroke || 'none', sw: o.sw == null ? 0 : o.sw, dash: o.dash || 'none', op: o.op == null ? 1 : o.op, tr: o.tr || '', anim: o.anim || '', dur: o.dur || 0, id: o.id || '' }); }
    function caudal(path, color, w, t, id) {
      if (!(w > 0)) return;
      p(path, { stroke: color, sw: w, op: 0.4, id: id });
      p(path, { stroke: color, sw: w, dash: '6 5', anim: 'flujo', dur: t, id: id });
    }
    function reloj(x, y, r) {
      p(circulo(x, y, r), { fill: C.fondo, stroke: C.tenue, sw: 2 });
      p('M' + x + ' ' + y + 'V' + n(y - r * 0.65) + 'M' + x + ' ' + y + 'H' + n(x + r * 0.5), { stroke: C.tenue, sw: 2 });
    }
    function ranura(path, color, llena) { p(path, llena ? { fill: color, stroke: C.fondo, sw: 1.2 } : { stroke: C.vacio, sw: 1.4, dash: '3 3' }); }
    function rayado(x, y, w, h, op_) { if (op_ > 0.02) p(rect(x, y, w, h, 4), { fill: 'url(#rsg-resiste)', stroke: C.texto2, sw: 1.4, dash: '4 3', op: op_ }); }
    function lupa(L) {
      p(circulo(L.cx, L.cy, L.R + 4), { fill: C.fondo, op: 0.55 });
      p(circulo(L.cx, L.cy, L.R), { fill: C.lupa, stroke: C.lupaBorde, sw: 2.6 });
    }
    function asa(L, hacia) {
      var dx = hacia[0] - L.cx, dy = hacia[1] - L.cy, m = Math.hypot(dx, dy);
      var bx = L.cx + dx / m * L.R, by = L.cy + dy / m * L.R;
      p('M' + n(bx) + ' ' + n(by) + 'L' + n(hacia[0]) + ' ' + n(hacia[1]), { stroke: C.texto2, sw: 1.6, dash: '3 4', op: 0.85 });
      p(circulo(hacia[0], hacia[1], 8), { stroke: C.texto2, sw: 2 });
    }

    // 1. La sangre: una ventana sobre la aorta y la cava del render.
    var S = SANGRE, sg = d.sangre;
    p(rect(S.x, S.y, S.w, S.h, 26), { fill: sg.relleno, stroke: C.pared, sw: 2.4, op: 0.94 });
    var yh = [0.17, 0.5, 0.83].map(function (f) { return n(S.y + f * S.h); });
    var ranuras = [];
    for (var y = S.y + 12; y <= S.y + S.h - 10; y += 13) {
      [[S.x + 15, 0], [S.x + 33, 6], [S.x + 51, 0]].forEach(function (c) {
        var yy = y + c[1];
        if (yy <= S.y + S.h - 10 && yh.every(function (h) { return Math.abs(h - yy) > 20; })) ranuras.push([c[0], yy]);
      });
    }
    var m = ranuras.length;
    ranuras.forEach(function (r, i) {
      var g = Math.floor((i + 1) * sg.fracGlucosa) > Math.floor(i * sg.fracGlucosa);
      var k = !g && Math.floor((i + 1.5) * sg.fracCetonas) > Math.floor((i + 0.5) * sg.fracCetonas);
      if (g) p(circulo(r[0], r[1], 5.2), { fill: C.glucosa });
      else if (k) p(rombo(r[0], r[1], 7), { fill: C.cetona });
    });
    yh.forEach(function (yy) {
      var x = S.x + S.w / 2;
      p(elipse(x, yy, 17, 14), { fill: C.hematie, stroke: C.hematieBorde, sw: 2 });
      if (sg.relojHematies) reloj(x, yy, 8);
      else p(elipse(x, yy, 7, 5.5), { fill: '#7A2422' });
      [[-13, -6], [13, -6], [-11, 9], [11, 9]].forEach(function (o, i) { if (i < sg.glucados) p(circulo(x + o[0], yy + o[1], 4.2), { fill: C.glucosa, stroke: C.fondo, sw: 1 }); });
    });
    // Carril de los ácidos grasos (de la grasa al hígado) por dentro de la sangre, a la derecha.
    var nAG = d.carriles.acidos;
    if (nAG > 0) {
      p('M' + (S.x + S.w - 7) + ' ' + 905 + 'V' + (S.y + 24), { stroke: C.grasa, sw: 1.6, dash: '3 4', op: 0.8 });
      for (var i = 0; i < nAG; i++) { var ya = 890 - (i + 0.5) * (890 - S.y - 30) / nAG; p(elipse(S.x + S.w - 7, ya, 3, 5.4), { fill: C.grasa }); }
    }

    // 2. El hígado: el depósito de glucógeno, el engranaje, los dos grifos, las cetonas y los receptores.
    var H = HIGADO, hg = d.higado, dp = H.deposito;
    p(rect(dp.x, dp.y, dp.w, dp.h, 12), { fill: '#3A1715', stroke: C.glucogeno, sw: 2, op: 0.92 });
    for (var g = 0; g < 20; g++) {
      var fila = Math.floor(g / 4), col = g % 4, gx = dp.x + 15 + col * 20, gy = dp.y + dp.h - 16 - fila * 28.5;
      if (g < hg.granulos) { p(circulo(gx, gy, 7.4), { fill: C.glucogeno }); p(circulo(gx, gy, 2.4), { fill: '#7A5420' }); }
      else p(circulo(gx, gy, 7), { stroke: C.vacio, sw: 1.4, dash: '3 3' });
    }
    var yNormal = n(dp.y + dp.h - dp.h * 0.55);
    p('M' + (dp.x + 3) + ' ' + yNormal + 'H' + (dp.x + dp.w - 3), { stroke: C.texto, sw: 1.6, dash: '2 4', op: 0.85 });
    if (hg.reloj) reloj(dp.x + dp.w / 2, dp.y, 11);
    caudal(curva([dp.x + dp.w, 412], [350, 412], [398, 520], [398, S.y + 2]), C.glucosa, n(hg.wGlucogenolisis * 1.6), hg.tGlucogenolisis);
    var E = H.engranaje;
    caudal(curva([E[0] + 18, E[1] + 12], [392, 492], [414, 560], [414, S.y + 2]), C.glucosa, n(hg.wGluconeogenesis * 1.6), hg.tGluconeogenesis);
    var dientes = '';
    for (var t = 0; t < 8; t++) { var a = t * Math.PI / 4; dientes += 'M' + n(E[0] + 17 * Math.cos(a)) + ' ' + n(E[1] + 17 * Math.sin(a)) + 'L' + n(E[0] + 25 * Math.cos(a)) + ' ' + n(E[1] + 25 * Math.sin(a)); }
    var giro = { anim: 'giro', dur: hg.giro, tr: E[0] + ' ' + E[1] };
    p(circulo(E[0], E[1], 18), { fill: '#4A1E1C', stroke: C.membrana, sw: 2.6, anim: 'giro', dur: hg.giro, tr: giro.tr });
    p(dientes, { stroke: C.membrana, sw: 6.5, anim: 'giro', dur: hg.giro, tr: giro.tr });
    p(circulo(E[0], E[1], 5.6), { fill: C.membrana });
    // Ácidos grasos que entran en el hígado (desde la sangre).
    caudal(curva([S.x, 664], [336, 664], [292, 640], [282, 586]), C.grasa, n(hg.wAG * 1.6), hg.tAG);
    // Cetonas: el matraz y su caudal a la sangre.
    var F = H.frasco;
    p('M' + (F[0] - 7) + ' ' + (F[1] - 16) + 'h14v7l10 17h-34l10 -17z', { fill: '#3A2240', stroke: C.cetona, sw: 2.2 });
    caudal(curva([F[0] + 17, F[1] + 6], [340, 588], [370, 600], [S.x + 2, 626]), C.cetona, n(hg.wCetonas * 1.6), hg.tCetonas);
    sobreCurva(4, [F[0] + 22, F[1] + 6], [340, 588], [356, 598], [S.x - 6, 622]).forEach(function (q, i) { if (i < hg.rombos) p(rombo(q[0], q[1], 7), { fill: C.cetona, stroke: C.fondo, sw: 1.2 }); });
    // Receptores en el borde de arriba: insulina (llaves) y glucagón (triángulos).
    rayado(H.llaves[0] - 12, H.yDock - 13, 78, 26, hg.resistencia);
    H.llaves.forEach(function (x, i) { ranura(hex(x, H.yDock, 7.4), C.insulina, i < hg.insulina); });
    H.triangulos.forEach(function (x, i) { ranura(tri(x, H.yDock + 1, 8), C.glucagon, i < hg.glucagon); });

    // 3. El páncreas: el islote en una lupa, con el asa hasta la cola del render.
    var I = ISLOTE, pc = d.pancreas;
    asa(I, I.cola);
    lupa(I);
    for (var al = 0; al < 7; al++) { var aa = al * 2 * Math.PI / 7 - Math.PI / 2, ax = I.cx + 53 * Math.cos(aa), ay = I.cy + 53 * Math.sin(aa); p(circulo(ax, ay, 11), { fill: C.glucagon, op: 0.85 }); p(circulo(ax, ay, 3.2), { fill: '#5A2A1C' }); }
    var sitiosBeta = [[I.cx, I.cy]];
    for (var b = 0; b < 7; b++) { var ab = b * 2 * Math.PI / 7; sitiosBeta.push([I.cx + 26 * Math.cos(ab), I.cy + 26 * Math.sin(ab)]); }
    var ORDEN = [0, 4, 1, 6, 3, 7, 2, 5], vivas = ORDEN.slice(0, pc.betaVivas);
    sitiosBeta.forEach(function (s, i) {
      if (pc.betaNeutras) p(circulo(s[0], s[1], 10.4), { stroke: C.texto, sw: 1.8, op: 0.6 });
      else if (vivas.indexOf(i) >= 0) { p(circulo(s[0], s[1], 11), { fill: C.insulina }); p(circulo(s[0], s[1], 3.2), { fill: '#1F4A3A' }); }
      else { p(circulo(s[0], s[1], 10.4), { stroke: C.vacio, sw: 1.8, dash: '3 3' }); p(equis(s[0], s[1], 4.6), { stroke: C.vacio, sw: 1.8 }); }
    });
    I.llaves.forEach(function (x, i) { ranura(hex(x, I.yDock, 7.4), C.insulina, i < pc.insulina); ranura(tri(x, I.yDock + 24, 8), C.glucagon, i < pc.glucagon); });

    // 4. El intestino: los bocados en las asas, su caudal a la sangre y las incretinas hasta el páncreas.
    var T = INTESTINO, it = d.intestino;
    var BOC = [[-34, -16], [-14, -24], [8, -18], [28, -26], [-26, 4], [-4, 0], [18, 4], [38, -4], [-12, 22], [12, 24]];
    var llenos = it.comidaActiva > 0.02;
    BOC.forEach(function (o, i) {
      if (i < it.bocados) p(circulo(T.cx + o[0], T.cy + o[1], 6.4), llenos ? { fill: C.glucosa } : { stroke: C.texto2, sw: 1.6, dash: '3 3' });
    });
    if (it.ayunoActivo) p(elipse(T.cx, T.cy, 58, 40), { stroke: C.vacio, sw: 2, dash: '6 5', fill: C.fondo, op: 0.75 });
    if (it.wSalida > 0) caudal('M' + (T.cx - 40) + ' ' + (T.cy + 4) + 'C' + (T.cx - 60) + ' ' + (T.cy + 4) + ' ' + (S.x + S.w + 20) + ' ' + (T.cy + 4) + ' ' + (S.x + S.w - 2) + ' ' + (T.cy + 4), C.glucosa, n(it.wSalida * 1.6), it.tSalida);
    var nInc = d.carriles.incretinas;
    if (it.wIncretinas > 0) {
      var P0 = [T.cx + 6, T.cy - 34], P1 = [478, 760], P2 = [470, 600], P3 = [I.cola[0] - 8, I.cola[1] + 6];
      p(curva(P0, P1, P2, P3), { stroke: C.incretina, sw: n(it.wIncretinas * 1.4), dash: '6 5', anim: 'flujo', dur: 1200 });
      sobreCurva(Math.max(1, nInc), P0, P1, P2, P3).forEach(function (q) { p(cruz(q[0] - 12, q[1], 5), { stroke: C.incretina, sw: 2.8 }); });
    }

    // 5. El músculo: fibras y seis puertas GLUT4 en una lupa sobre el psoas.
    var M = MUSCULO, mu = d.musculo;
    asa(M, M.asa);
    lupa(M);
    [866, 898, 930].forEach(function (yy) {
      p(rect(M.cx - 62, yy - 13, 112, 26, 13), { fill: C.musculo, stroke: C.estria, sw: 1.4 });
      var e = ''; for (var x = M.cx - 52; x < M.cx + 46; x += 8) e += 'M' + x + ' ' + (yy - 9) + 'V' + (yy + 9);
      p(e, { stroke: C.estria, sw: 1.6 });
    });
    var xm = M.cx + 56;
    p('M' + xm + ' ' + (M.cy - 52) + 'V' + (M.cy + 52), { stroke: C.membrana, sw: 3 });
    for (var q = 0; q < 6; q++) {
      var yq = M.cy - 48 + 16.4 * q;
      if (q < mu.abiertas) {
        p(rect(xm - 4, yq, 8, 13), { fill: C.fondo });
        p('M' + (xm - 7) + ' ' + yq + 'H' + (xm + 7) + 'M' + (xm - 7) + ' ' + (yq + 13) + 'H' + (xm + 7), { stroke: C.membrana, sw: 2.6 });
        p(circulo(xm - 11, yq + 6.5, 4.2), { fill: C.glucosa });
      } else p(rect(xm - 5, yq, 10, 13, 2), { fill: C.membrana });
    }
    caudal('M' + S.x + ' ' + M.cy + 'H' + (xm + 8), C.glucosa, n(mu.wEntrada * 1.6), mu.tEntrada);
    rayado(M.cx + M.R - 2, M.cy - 46, 30, 92, mu.resistencia);
    [M.cy - 36, M.cy - 14, M.cy + 14, M.cy + 36].forEach(function (yy, i) { ranura(hex(M.cx + M.R + 13, yy, 7.4), C.insulina, i < mu.insulina); });

    // 6. La grasa: adipocitos con su gota en una lupa sobre el flanco.
    var G = GRASA, gr = d.grasa;
    asa(G, G.asa);
    lupa(G);
    [[-46, -20], [0, -32], [46, -20], [-32, 26], [12, 24], [52, 28]].forEach(function (o) {
      var x = G.cx + o[0] * 0.95, yy = G.cy + o[1] * 0.95;
      p(circulo(x, yy, 21), { fill: '#2A221A', stroke: C.adipocito, sw: 1.8 });
      p(circulo(x, yy, gr.rGota * 1.15), { fill: C.grasa, op: 0.9 });
    });
    var GA = [G.cx - G.R, G.cy + 4], GB = [540, G.cy + 4], GC = [470, 906], GD = [S.x + S.w - 2, 900];
    caudal(curva(GA, GB, GC, GD), C.grasa, n(gr.wAG * 1.6), gr.tAG);
    sobreCurva(3, GA, GB, GC, GD).forEach(function (q, i) { if (i < Math.min(3, gr.acidos)) p(elipse(q[0], q[1] - 11, 5.6, 3.2), { fill: C.grasa }); });
    rayado(G.cx - 92, G.cy - 102, 78, 26, gr.resistencia);
    [-80, -62, -44, -26].forEach(function (dx, i) { ranura(hex(G.cx + dx, G.cy - 89, 7.4), C.insulina, i < gr.insulina); });

    // 7. El riñón (dibujado: no es de Z-Anatomy) y la suprarrenal, sobre sus lugares del JSON.
    var R = RINON, ri = d.rinon;
    var trD = 'translate(' + RINON_D.cx + ' ' + RINON_D.cy + ') rotate(' + RINON_D.giro + ') scale(-1 1)';
    p(judia(RINON_D.rx, RINON_D.ry), { fill: C.rinon, op: 0.2, tr: trD });
    p(judia(RINON_D.rx, RINON_D.ry), { stroke: C.rinonBorde, sw: 2.2, dash: '6 6', op: 0.7, tr: 'translate(' + RINON_D.cx + ' ' + RINON_D.cy + ') rotate(' + RINON_D.giro + ') scale(-1 1)' });
    p('M' + (S.x + S.w) + ' 640L' + R.hilio[0] + ' ' + R.hilio[1], { stroke: '#7A2A2A', sw: 9, op: 0.9 });
    p(judia(R.rx, R.ry), { fill: C.rinon, stroke: C.rinonBorde, sw: 2.8, op: 0.95, tr: 'translate(' + R.cx + ' ' + R.cy + ') rotate(' + R.giro + ')' });
    p(judia(R.rx * 0.62, R.ry * 0.72), { fill: '#5E2A26', op: 0.9, tr: 'translate(' + (R.cx - 6) + ' ' + R.cy + ') rotate(' + R.giro + ')' });
    [[34, -78], [46, -26], [46, 26], [34, 78]].forEach(function (o, i) {
      var c = girar(o[0], o[1], R.cx, R.cy, R.giro);
      if (i < 4 - ri.apagados) p(circulo(c[0], c[1], 8.4), { fill: C.rinonBorde, stroke: C.texto, sw: 1.6 });
      else { p(circulo(c[0], c[1], 8.4), { stroke: C.vacio, sw: 1.8, dash: '3 3' }); p(equis(c[0], c[1], 4.8), { stroke: C.vacio, sw: 1.6 }); }
    });
    // Rebosadero: el nivel es la glucosa; la raya ámbar, el umbral del riñón (0,4).
    var U = TUBO, yU = n(U.y + U.h * (1 - 1.4 / 2)), yN = n(U.y + U.h * (1 - ri.nivel)), yM = n(U.y + U.h / 2);
    p('M' + (R.cx + 60) + ' ' + (R.cy - 10) + 'H' + U.x, { stroke: '#7A2A2A', sw: 7 });
    p(rect(U.x, U.y, U.w, U.h, 6), { fill: '#211A17', stroke: C.texto2, sw: 2.2 });
    p(rect(U.x + 2.5, yN, U.w - 5, Math.max(0, n(U.y + U.h - yN - 2.5)), 3), { fill: C.glucosa, op: 0.85 });
    p('M' + U.x + ' ' + yM + 'H' + (U.x + U.w), { stroke: C.texto, sw: 1.4, dash: '2 4', op: 0.75 });
    p('M' + (U.x - 8) + ' ' + yU + 'H' + (U.x + U.w + 6), { stroke: C.acento, sw: 2.6, dash: '7 4' });
    p('M' + (U.x + U.w + 14) + ' ' + (yU - 7) + 'L' + (U.x + U.w + 4) + ' ' + yU + 'L' + (U.x + U.w + 14) + ' ' + (yU + 7) + 'Z', { fill: C.acento });
    if (ri.rebosa) caudal('M' + U.x + ' ' + yU + 'C' + (U.x - 16) + ' ' + yU + ' ' + (U.x - 16) + ' ' + (yU + 40) + ' ' + (U.x - 16) + ' ' + (U.y + U.h + 6), C.glucosa, n(ri.wRebose * 1.6), ri.tRebose);
    [606, 626, 646, 666].forEach(function (x, i) {
      if (i >= ri.gotas) return;
      p(gota(x, 712, 1.5), { fill: C.orina, stroke: C.fondo, sw: 1 });
      if (ri.glucosaEnOrina) p(circulo(x, 733, 3.2), { fill: C.glucosa, stroke: '#7A6A20', sw: 0.8 });
    });
    // Suprarrenal (maciza en el render): solo lo que sale de ella.
    var SR = SUPRARRENAL;
    [[-26, 0], [-10, -6], [8, -6], [24, 0]].forEach(function (o, i) {
      if (i < ri.rayos) p('M' + (SR[0] + o[0]) + ' ' + (SR[1] + o[1] - 14) + 'l-4 -6l6 -3l-4 -8', { stroke: C.acento, sw: 2.6, 'linecap': 'round' });
    });
    [[-40, 6], [-46, -10], [-34, -22], [38, 6], [44, -10], [32, -22]].forEach(function (o, i) { if (i < ri.cortisol) p(circulo(SR[0] + o[0], SR[1] + o[1], 4.6), { fill: C.corteza, stroke: C.fondo, sw: 1.2 }); });
    if (ri.relojCortisol) reloj(SR[0] + 58, SR[1] - 8, 10);

    // 8. La jeringa: lo que se inyecta entra en la sangre sin pasar por el islote.
    if (d.inyeccion.visible) {
      var J = JERINGA, k = J.k, xp = J.x, yp = J.y, primero = d.inyeccion.contenido[0];
      p('M' + xp + ' ' + yp + 'H' + (xp - 12 * k), { stroke: C.texto2, sw: 2.4 });
      p(rect(xp - 30 * k, yp - 4 * k, 18 * k, 8 * k, 2), { fill: C[primero] || C.fondo, stroke: C.texto2, sw: 2.4 });
      p('M' + (xp - 30 * k) + ' ' + yp + 'H' + (xp - 37 * k) + 'M' + (xp - 37 * k) + ' ' + (yp - 4 * k) + 'V' + (yp + 4 * k), { stroke: C.texto2, sw: 2.4 });
      d.inyeccion.contenido.forEach(function (c, i) {
        var cx = xp - 18 * k - 14 * i, cy = yp - 4 * k - 12;
        p(c === 'insulina' ? hex(cx, cy, 6.6) : c === 'glucagon' ? tri(cx, cy, 7) : circulo(cx, cy, 5.6), { fill: C[c], stroke: C.fondo, sw: 1.2 });
      });
    }

    // Rótulos: los de calculo.ts (calcularDibujo), tal cual; solo cambia dónde van.
    var rotulos = [], lineas = [];
    function rotulo(id, textos) {
      var R_ = D.rotulos[id];
      textos.forEach(function (t, i) {
        if (!t) return;
        var tam = i ? D.tam[1] : D.tam[0];
        var yy = R_.y + (i === 0 ? 0 : D.salto[0] + (i - 1) * D.salto[1]);
        rotulos.push({ id: id + '-' + i, t: t, x: R_.x, y: yy, tam: tam, ancla: R_.ancla, color: i ? C.texto2 : C.texto, peso: i ? 400 : 600 });
      });
      if (R_.hacia) {
        var w = Math.max.apply(null, textos.filter(Boolean).map(function (t, i) { return t.length * 0.5 * (i ? D.tam[1] : D.tam[0]); }));
        var x0 = R_.ancla === 'start' ? R_.x + w + 12 : R_.x - w - 12;
        lineas.push('M' + n(x0) + ' ' + (R_.y - 8) + 'L' + R_.hacia[0] + ' ' + R_.hacia[1]);
      }
    }
    rotulo('cabecera', [d.rotulos.cabecera]);
    ['higado', 'pancreas', 'rinon', 'intestino', 'musculo', 'grasa'].forEach(function (id) { rotulo(id, d.rotulos[id]); });
    lineas.forEach(function (l) { capas.push({ d: l, fill: 'none', stroke: C.tenue, sw: 1.4, dash: '2 5', op: 0.8, tr: '', anim: '', dur: 0, id: 'guia' }); });

    var aria = [d.rotulos.cabecera].concat(['higado', 'pancreas', 'intestino', 'grasa', 'musculo', 'rinon'].map(function (id) { return d.rotulos[id].filter(Boolean).join(', '); }));
    if (d.inyeccion.visible) aria.splice(1, 0, 'Se inyecta ' + d.inyeccion.contenido.join(', '));
    return {
      viewBox: D.viewBox.join(' '), disposicion: dis, capas: capas, rotulos: rotulos,
      aria: aria.join('. ').replace(/↑↑|↓↓|↑|↓|=/g, function (f) { return PALABRA[f]; }) + '.',
    };
  }

  // ---------- SVG en texto (página autónoma y capturas) ----------
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var DEFS = '<defs><pattern id="rsg-resiste" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#1C1916" opacity="0.55"/><path d="M0 0V8" stroke="#CFC6B6" stroke-width="2.6"/></pattern>' +
    '<linearGradient id="rsg-orillaI"><stop offset="0" stop-color="#1C1916"/><stop offset="1" stop-color="#1C1916" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="rsg-orillaD" x1="1" x2="0"><stop offset="0" stop-color="#1C1916"/><stop offset="1" stop-color="#1C1916" stop-opacity="0"/></linearGradient></defs>';
  function textoConFlechas(t) {
    return t.split(/(↑↑|↓↓|↑|↓|=)/).filter(Boolean).map(function (s) { return FL.test(s) && /^(↑↑|↓↓|↑|↓|=)$/.test(s) ? '<tspan class="rsg-fl">' + s + '</tspan>' : esc(s); }).join('');
  }
  function svg(r, op) {
    op = op || {};
    var vb = r.viewBox.split(' ').map(Number);
    var o = '<svg xmlns="http://www.w3.org/2000/svg" class="rsg" viewBox="' + r.viewBox + '" role="img" aria-label="' + esc(r.aria) + '" style="display:block;width:100%;height:auto;background:#1C1916">' + DEFS;
    o += '<rect x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '" fill="#1C1916"/>';
    o += '<image href="' + esc(op.fondo || 'combustible-movil.webp') + '" x="0" y="0" width="824" height="1188"/>';
    o += '<rect x="0" y="0" width="824" height="1188" fill="#1C1916" opacity="0.22"/>';
    if (r.disposicion === 'escritorio') o += '<rect x="0" y="0" width="80" height="1188" fill="url(#rsg-orillaI)"/><rect x="744" y="0" width="80" height="1188" fill="url(#rsg-orillaD)"/>';
    r.capas.forEach(function (c) {
      var a = ' d="' + c.d + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + c.sw + '"' + (c.dash !== 'none' ? ' stroke-dasharray="' + c.dash + '"' : '') + (c.op !== 1 ? ' opacity="' + c.op + '"' : '') + ' stroke-linecap="round" stroke-linejoin="round"';
      if (c.anim === 'giro') a += ' class="rsg-giro" style="transform-origin:' + c.tr.split(' ').join('px ') + 'px;animation-duration:' + c.dur + 'ms"';
      else if (c.anim === 'flujo') a += ' class="rsg-flujo" style="animation-duration:' + c.dur + 'ms"';
      else if (c.tr) a += ' transform="' + c.tr + '"';
      o += '<path' + a + '/>';
    });
    r.rotulos.forEach(function (t) {
      var w = t.t.length * 0.47 * t.tam + 10, x0 = t.ancla === 'start' ? t.x - 5 : t.ancla === 'end' ? t.x - w + 5 : t.x - w / 2;
      o += '<rect x="' + n(x0) + '" y="' + n(t.y - 0.86 * t.tam) + '" width="' + n(w) + '" height="' + n(t.tam * 1.12) + '" rx="4" fill="#1C1916" opacity="0.74"/>';
      o += '<text data-rotulo="' + t.id + '" x="' + t.x + '" y="' + t.y + '" text-anchor="' + t.ancla + '" font-size="' + t.tam + '" font-weight="' + t.peso + '" fill="' + t.color + '">' + textoConFlechas(t.t) + '</text>';
    });
    return o + '</svg>';
  }

  raiz.RSG = { calcular: calcular, svg: svg, CASOS: CASOS, C: C, DISPOSICION: DISPOSICION, SITIOS: { RINON: RINON, RINON_D: RINON_D, SANGRE: SANGRE, HIGADO: HIGADO, ISLOTE: ISLOTE, MUSCULO: MUSCULO, GRASA: GRASA, INTESTINO: INTESTINO, TUBO: TUBO, SUPRARRENAL: SUPRARRENAL, JERINGA: JERINGA } };
})(typeof window !== 'undefined' ? window : globalThis);
