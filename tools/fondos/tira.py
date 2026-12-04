# Radiostasis · tools/fondos/tira.py
# Junta los fotogramas del latido (scripts/latido-poc.mjs) en una tira por escena, recortada al
# corazón y la aorta, con el nombre de la fase debajo, y la guarda con 256 colores.
#
#   python -I tools/fondos/tira.py <carpeta de fotogramas> <carpeta de salida>
import sys, os, re
from collections import defaultdict
from PIL import Image, ImageDraw

ENTRADA, SALIDA = sys.argv[1], sys.argv[2]
RECORTE = (80, 0, 350, 410)    # en píxeles del dibujo del móvil (412 px de ancho): corazón, raíz aórtica, aorta y aurícula
escenas = defaultdict(list)
for f in sorted(os.listdir(ENTRADA)):
    m = re.match(r'(latido-.+?)-(\d-[a-z][\w-]*)\.png$', f)
    if m: escenas[m.group(1)].append((m.group(2), os.path.join(ENTRADA, f)))
for escena, fotos in escenas.items():
    w, h = RECORTE[2] - RECORTE[0], RECORTE[3] - RECORTE[1]
    tira = Image.new('RGB', (w * len(fotos), h + 22), (0x1C, 0x19, 0x16))
    d = ImageDraw.Draw(tira)
    for i, (fase, ruta) in enumerate(fotos):
        tira.paste(Image.open(ruta).convert('RGB').crop(RECORTE), (i * w, 0))
        d.text((i * w + 6, h + 5), fase[2:].replace('-', ' '), fill=(0xED, 0xE6, 0xD6))
    tira.quantize(256).save(os.path.join(SALIDA, f'{escena}.png'), optimize=True)
    print(escena, len(fotos), 'fotogramas')
