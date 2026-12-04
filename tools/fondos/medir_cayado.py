"""Mide el borde derecho del cayado aórtico en public/fondos/corazon.webp y lo guarda en
public/fondos/corazon.json (`lugares.borde_cayado`: filas {y, x} con el último píxel de aorta de cada fila,
de derecha a izquierda). Solo lo usan los tests (el final de la oleada queda dentro del cayado); no se dibuja.
Uso: python3 tools/fondos/medir_cayado.py   (necesita Pillow)"""
import json
from PIL import Image

IM = Image.open('public/fondos/corazon.webp').convert('RGB')
FILAS = range(324, 361, 6)  # donde acaba el cayado por la derecha, antes de que el velo del corazón cambie el borde


def borde(y):
    for x in range(520, 380, -1):
        r, g, b = IM.getpixel((x, y))
        if r > 110 and r - b > 30:
            return x
    raise SystemExit(f'sin aorta en la fila {y}')


j = json.load(open('public/fondos/corazon.json', encoding='utf8'))
j['lugares']['borde_cayado'] = [{'y': y, 'x': borde(y)} for y in FILAS]
json.dump(j, open('public/fondos/corazon.json', 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print(j['lugares']['borde_cayado'])
