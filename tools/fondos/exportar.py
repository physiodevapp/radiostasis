# ============================================================
# Radiostasis · tools/fondos/exportar.py
# Fondos anatómicos DE PRUEBA para el rediseño gráfico (paso 0 de
# docs/rediseno/encargo-diseno.md). No los carga la app: sirven para elegir
# estilo y encuadre en el modo diseño de claude.ai.
#
#   python -m venv venv && venv/bin/pip install bpy==5.2.5 pillow
#   venv/bin/python -I tools/fondos/exportar.py <Startup.blend> <carpeta de salida> [fondo ...]
#
# Startup.blend sale de Z-Anatomy.zip (https://github.com/Z-Anatomy/Models-of-human-anatomy,
# CC BY-SA 4.0, derivado de BodyParts3D, CC BY-SA 2.1 Japón; versión del 2023-05-02).
# Blender como módulo de Python, sin pantalla; render con Cycles en CPU.
#
# Qué hace (es todo lo que se cambia respecto a Z-Anatomy; lo recoge LICENCIA.txt):
#   1. Toma SOLO las piezas de la lista cerrada de cada fondo (FONDOS), por nombre exacto.
#      Antes de renderizar comprueba que ninguna es una pieza con licencia no comercial
#      (riñón y oído interno: PROHIBIDAS) y para si alguna lo es.
#   2. Aplica sus modificadores y convierte en malla los vasos (curvas con grosor).
#   3. En los fondos con corte (el corazón), quita lo que queda delante de un plano.
#   4. Les pone materiales propios (colores apagados y cálidos, sin el ámbar #F2B544 ni el
#      azul #6FA8DC, que son del modelo) y renderiza con una cámara ortográfica.
#   5. Compone el render sobre el fondo del tema Retro (#1C1916) y lo guarda en WebP.
# ============================================================

import bpy, bmesh, sys, os, re, math
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
args = [a for a in args if not a.endswith('.py')]
BLEND, SALIDA = args[0], args[1]
SOLO = set(args[2:])
BORRADOR = os.environ.get('BORRADOR') == '1'     # render rápido para encuadrar

FONDO_RETRO = (0x1C, 0x19, 0x16)
RESERVADOS = {'ámbar': (0xF2, 0xB5, 0x44), 'azul': (0x6F, 0xA8, 0xDC)}

# ---------- Licencia: piezas prohibidas ----------
# Z-Anatomy («License.txt», ATTRIBUTIONS) incluye dos modelos de terceros con licencia NO
# comercial: «Anatomy of the Inner Ear» (CC BY-NC-SA 4.0) y «Kidney» de Lissie Cowley
# (CC BY-NC 4.0). No entra nada del riñón ni del oído interno, ni lo que podría venir con
# ellos (pelvis renal, vasos intrarrenales, uréter; cóclea, vestíbulo, conductos
# semicirculares).
PROHIBIDO_NOMBRE = re.compile(
    r'kidney|renal pelvis|intrarenal|ureter|renal (calyx|calices|papilla|pyramid|cortex|medulla|sinus|column)'
    r'|cochle|vestibul|semicircular|labyrinth|utricle|saccule|endolymph|perilymph|spiral (organ|ganglion|lamina)'
    r'|modiolus|ampulla|inner ear|oval window|round window|helicotrema|scala ', re.I)
PROHIBIDO_COLECCION = re.compile(r'kidney|cochlea|vestibule|inner ear|labyrinth', re.I)

def comprobar_licencia(nombres):
    malas = []
    for n in nombres:
        o = bpy.data.objects.get(n)
        cols = [c.name for c in o.users_collection] if o else []
        if PROHIBIDO_NOMBRE.search(n) or any(PROHIBIDO_COLECCION.search(c) for c in cols):
            malas.append(n)
    if malas:
        print('PIEZAS CON LICENCIA NO COMERCIAL:', malas); sys.exit(2)

# ---------- Listas de piezas ----------
LADOS = ('.l', '.r')
def ambos(*nombres): return [n + s for n in nombres for s in LADOS]
ORDINALES = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth',
             'Tenth', 'Eleventh', 'Twelfth']
def costillas(desde=1, hasta=12): return ambos(*[f'{o} rib' for o in ORDINALES[desde - 1:hasta]])
def vertebras(pref, desde, hasta): return [f'Vertebra {pref}{i}' for i in range(desde, hasta + 1)]

CORAZON = ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium']
VALVULAS = ['Anterior semilunar leaflet of pulmonary valve', 'Left semilunar leaflet of pulmonary valve',
            'Right semilunar leaflet of pulmonary valve', 'Left coronary leaflet', 'Right coronary leaflet',
            'Non-coronary leaflet', 'Posterior leaflet of left atrioventricular valve',
            'Inferior leaflet of right atrioventricular valve', 'Septal leaflet of right atrioventricular valve',
            'Anterior papillary muscle of right ventricle', 'Inferior papillary muscle of left ventricle',
            'Inferior papillary muscle of right ventricle', 'Septal papillary muscle of right ventricle']
GRANDES_ARTERIAS = ['Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Brachiocephalic trunk',
                    'Left common carotid artery', 'Left subclavian artery']
PULMONARES = ['Pulmonary trunk', 'Bifurcation of pulmonary trunk', 'Left pulmonary artery', 'Right pulmonary artery']
VENAS_PULMONARES = ['Left superior pulmonary vein', 'Left inferior pulmonary vein',
                    'Right superior pulmonary vein', 'Right inferior pulmonary vein']
GRANDES_VENAS = ['Superior vena cava', 'Inferior vena cava (thoracic part)', 'Left brachiocephalic vein',
                 'Right brachiocephalic vein']
PULMONES = ['Superior lobe of left lung', 'Inferior lobe of left lung', 'Superior lobe of right lung',
            'Middle lobe of right lung', 'Inferior lobe of right lung']
VIA_AEREA = ['Trachea', 'Left main bronchus', 'Right main bronchus']
ESTERNON = ['Manubrium of sternum', 'Body of sternum', 'Xiphoid process']

# Piel: las regiones del cuerpo de Z-Anatomy («9: Regions of human body»), sin pelo ni uñas.
# Corteza cerebral: las circunvoluciones y surcos de «Neo-cortex».
PIEL = 'Anal region.l;Anal region.r;Angle of mouth.l;Angle of mouth.r;Anterior notch of auricle.l;Anterior notch of auricle.r;Anterior region of ankle.l;Anterior region of ankle.r;Anterior region of arm.l;Anterior region of arm.r;Anterior region of elbow.l;Anterior region of elbow.r;Anterior region of forearm.l;Anterior region of forearm.r;Anterior region of knee.l;Anterior region of knee.r;Anterior region of leg.l;Anterior region of leg.r;Anterior region of thigh.l;Anterior region of thigh.r;Anterior region of wrist.l;Anterior region of wrist.r;Antihelix.l;Antihelix.r;Antitragus.l;Antitragus.r;Apex of auricle.l;Apex of auricle.r;Auricular region.l;Auricular region.r;Auricular tubercle.l;Auricular tubercle.r;Buccal region.l;Buccal region.r;Carotid triangle.l;Carotid triangle.r;Cavity of concha.l;Cavity of concha.r;Concha of auricle.l;Concha of auricle.r;Crura of antihelix.l;Crura of antihelix.r;Cubital fossa.l;Cubital fossa.r;Cymba conchae.l;Cymba conchae.r;Deltoid region.l;Deltoid region.r;Deltopectoral triangle.l;Deltopectoral triangle.r;Distal transverse arch of foot.l;Distal transverse arch of foot.r;Dorsal surfaces of digits of foot.l;Dorsal surfaces of digits of foot.r;Dorsal surfaces of digits of hand.l;Dorsal surfaces of digits of hand.r;Dorsum of foot.l;Dorsum of foot.r;Dorsum of hand.l;Dorsum of hand.r;Eminentia conchae.l;Eminentia conchae.r;Eminentia fossae triangularis.l;Eminentia fossae triangularis.r;Eminentia scaphae.l;Eminentia scaphae.r;Epigastric region.l;Epigastric region.r;Femoral triangle.l;Femoral triangle.r;Fossa antihelica.l;Fossa antihelica.r;Frontal region.l;Frontal region.r;Gluteal fold.l;Gluteal fold.r;Gluteal region.l;Gluteal region.r;Greater supraclavicular fossa.l;Greater supraclavicular fossa.r;Hallucial eminence.l;Hallucial eminence.r;Heel region.l;Heel region.r;Helix.l;Helix.r;Hip region.l;Hip region.r;Hypochondriac region.l;Hypochondriac region.r;Hypogastric region.l;Hypogastric region.r;Infra-orbital region.l;Infra-orbital region.r;Infraclavicular fossa.l;Infraclavicular fossa.r;Inframammary region.l;Inframammary region.r;Infrascapular region.l;Infrascapular region.r;Inguinal region.l;Inguinal region.r;Interscapular region.l;Interscapular region.r;Intertragic incisure.l;Intertragic incisure.r;Labial commissure.l;Labial commissure.r;Lateral bicipital groove.l;Lateral bicipital groove.r;Lateral border of foot.l;Lateral border of foot.r;Lateral border of forearm.l;Lateral border of forearm.r;Lateral malleolus.l;Lateral malleolus.r;Lateral part of longitudinal arch of foot.l;Lateral part of longitudinal arch of foot.r;Lateral region of abdomen.l;Lateral region of abdomen.r;Lateral region of neck.l;Lateral region of neck.r;Lateral region of thorax.l;Lateral region of thorax.r;Lateral retromalleolar region.l;Lateral retromalleolar region.r;Lesser supraclavicular fossa.l;Lesser supraclavicular fossa.r;Lobule of auricle.l;Lobule of auricle.r;Lumbar region.l;Lumbar region.r;Mammary region.l;Mammary region.r;Mastoid region.l;Mastoid region.r;Medial bicipital groove.l;Medial bicipital groove.r;Medial border of foot.l;Medial border of foot.r;Medial border of forearm.l;Medial border of forearm.r;Medial malleolus.l;Medial malleolus.r;Medial part of longitudinal arch of foot.l;Medial part of longitudinal arch of foot.r;Medial retromalleolar region.l;Medial retromalleolar region.r;Mental region.l;Mental region.r;Mentolabial sulcus.l;Mentolabial sulcus.r;Metatarsal region.l;Metatarsal region.r;Muscular triangle.l;Muscular triangle.r;Nasal region.l;Nasal region.r;Nasolabial sulcus.l;Nasolabial sulcus.r;Occipital region.l;Occipital region.r;Oral region.l;Oral region.r;Orbital region.l;Orbital region.r;Palm.l;Palm.r;Palmar surfaces of digits of hand.l;Palmar surfaces of digits of hand.r;Parietal region.l;Parietal region.r;Parotideomasseteric region.l;Parotideomasseteric region.r;Pectoral region.l;Pectoral region.r;Philtrum.l;Philtrum.r;Plantar surfaces of digits of foot.l;Plantar surfaces of digits of foot.r;Popliteal fossa.l;Popliteal fossa.r;Posterior auricular groove.l;Posterior auricular groove.r;Posterior region of arm.l;Posterior region of arm.r;Posterior region of elbow.l;Posterior region of elbow.r;Posterior region of forearm.l;Posterior region of forearm.r;Posterior region of knee.l;Posterior region of knee.r;Posterior region of leg.l;Posterior region of leg.r;Posterior region of neck.l;Posterior region of neck.r;Posterior region of thigh.l;Posterior region of thigh.r;Posterior region of wrist.l;Posterior region of wrist.r;Presternal region.l;Presternal region.r;Proximal transverse arch of foot.l;Proximal transverse arch of foot.r;Radial foveola.l;Radial foveola.r;Sacral region.l;Sacral region.r;Scapha.l;Scapha.r;Scapular region.l;Scapular region.r;Sole.l;Sole.r;Sternocleidomastoid region.l;Sternocleidomastoid region.r;Submandibular triangle.l;Submandibular triangle.r;Submental triangle.l;Submental triangle.r;Temporal region.l;Temporal region.r;Tragus.l;Tragus.r;Triangle of auscultation.l;Triangle of auscultation.r;Triangular fossa.l;Triangular fossa.r;Tubercle of upper lip.l;Tubercle of upper lip.r;Umbilical region.l;Umbilical region.r;Umbilicus.l;Umbilicus.r;Urogenital region.l;Urogenital region.r;Vertebral region.l;Vertebral region.r;Zygomatic region.l;Zygomatic region.r'.split(';')
CORTEZA = ' Posterior transverse collateral sulcus.l; Posterior transverse collateral sulcus.r;Angular gyrus.l;Angular gyrus.r;Anterior occipital sulcus*.l;Anterior occipital sulcus*.r;Calcarine sulcus.l;Calcarine sulcus.r;Central sulcus.l;Central sulcus.r;Cingulate gyrus (Posteroventral part*).l;Cingulate gyrus (Posteroventral part*).r;Cingulate gyrus and sulcus (Middle anterior part).l;Cingulate gyrus and sulcus (Middle anterior part).r;Cingulate gyrus and sulcus (Middle posterior part).l;Cingulate gyrus and sulcus (Middle posterior part).r;Cingulate gyrus and sulcus (Posterior dorsal part).l;Cingulate gyrus and sulcus (Posterior dorsal part).r;Cingulate sulcus (Marginal part*).l;Cingulate sulcus (Marginal part*).r;Circular sulcus of insula.l;Circular sulcus of insula.r;Collateral sulcus.l;Collateral sulcus.r;Cuneus.l;Cuneus.r;Inferior frontal sulcus.l;Inferior frontal sulcus.r;Inferior occipital gyrus and sulcus*.l;Inferior occipital gyrus and sulcus*.r;Inferior temporal gyrus.l;Inferior temporal gyrus.r;Inferior temporal sulcus.l;Inferior temporal sulcus.r;Insula (Subcentral gyrus and ant. and post. sulci*).l;Insula (Subcentral gyrus and ant. and post. sulci*).r;Intraparietal sulcus.l;Intraparietal sulcus.r;Lat_Fis-ant-Horizont.l;Lat_Fis-ant-Horizont.r;Lat_Fis-ant-Vertical.l;Lat_Fis-ant-Vertical.r;Lat_Fis-post.l;Lat_Fis-post.r;Lateral occipital gyrus (Middle occipital gyrus*).l;Lateral occipital gyrus (Middle occipital gyrus*).r;Lateral occipitotemporal gyrus.l;Lateral occipitotemporal gyrus.r;Lingual gyrus.l;Lingual gyrus.r;Lunate sulcus.l;Lunate sulcus.r;Medial occipitotemporal gyrus (Parahippocampal*).l;Medial occipitotemporal gyrus (Parahippocampal*).r;Middle frontal gyrus.l;Middle frontal gyrus.r;Middle temporal gyrus.l;Middle temporal gyrus.r;Occipital pole.l;Occipital pole.r;Occipitotemporal sulcus (Lateral part*).l;Occipitotemporal sulcus (Lateral part*).r;Olfactory sulcus.l;Olfactory sulcus.r;Opercular part of inferior frontal gyrus.l;Opercular part of inferior frontal gyrus.r;Orbital gyri (Frontomarginal gyrus and sulcus*).l;Orbital gyri (Frontomarginal gyrus and sulcus*).r;Orbital gyri.l;Orbital gyri.r;Orbital part of  inferior frontal gyrus.l;Orbital part of  inferior frontal gyrus.r;Orbital sulci (H-shaped orbital sulci*).l;Orbital sulci (H-shaped orbital sulci*).r;Orbital sulci (Lateral Orbital sulcus*).l;Orbital sulci (Lateral Orbital sulcus*).r;Paracentral gyrus and sulcus*.l;Paracentral gyrus and sulcus*.r;Paracentral sulcus.l;Paracentral sulcus.r;Parieto-occipital sulcus.l;Parieto-occipital sulcus.r;Postcentral gyrus.l;Postcentral gyrus.r;Postcentral sulcus.l;Postcentral sulcus.r;Precentral gyrus.l;Precentral gyrus.r;Precentral sulcus (Superior part)*.l;Precentral sulcus (Superior part)*.r;Precentral sulcus (inferior part)*.l;Precentral sulcus (inferior part)*.r;Precuneus.l;Precuneus.r;Straight gyrus (Gyrus rectus).l;Straight gyrus (Gyrus rectus).r;Subparietal sulcus.l;Subparietal sulcus.r;Sulcus interm_prim-Jensen.l;Sulcus interm_prim-Jensen.r;Superior frontal gyrus.l;Superior frontal gyrus.r;Superior frontal sulcus.l;Superior frontal sulcus.r;Superior occipital gyri.l;Superior occipital gyri.r;Superior parietal lobule.l;Superior parietal lobule.r;Superior temporal gyrus (Lateral part).l;Superior temporal gyrus (Lateral part).r;Superior temporal sulcus.l;Superior temporal sulcus.r;Supramarginal gyrus.l;Supramarginal gyrus.r;Temporal plane.l;Temporal plane.r;Temporal pole.l;Temporal pole.r;Transverse frontopolar gyrus and sulcus*.l;Transverse frontopolar gyrus and sulcus*.r;Transverse occipital sulcus.l;Transverse occipital sulcus.r;Transverse temporal gyri.l;Transverse temporal gyri.r;Triangular part of inferior frontal gyrus.l;Triangular part of inferior frontal gyrus.r'.split(';')

ARTERIAS = ['Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Abdominal aorta', 'Brachiocephalic trunk',
            'Left common carotid artery', 'Right common carotid artery', 'Left subclavian artery',
            'Right subclavian artery', 'Coeliac trunk', 'Left renal artery', 'Right renal artery'] + ambos(
            'Axillary artery', 'Brachial artery', 'Radial artery', 'Ulnar artery', 'Common iliac artery',
            'External iliac artery', 'Internal iliac artery', 'Femoral artery', 'Popliteal artery',
            'Anterior tibial artery', 'Posterior tibial artery')
VENAS = ['Superior vena cava', 'Inferior vena cava (thoracic part)', 'Inferior vena cava (abdominal part)',
         'Left brachiocephalic vein', 'Right brachiocephalic vein', 'Left subclavian vein', 'Right subclavian vein',
         'Left renal vein', 'Right renal vein'] + ambos(
         'Internal jugular vein', 'Axillary vein', 'Brachial veins', 'Basilic vein', 'Cephalic vein',
         'Common iliac vein', 'External iliac vein', 'Internal iliac vein', 'Femoral vein', 'Popliteal vein',
         'Great saphenous vein', 'Small saphenous vein')
DIGESTIVO = ['Stomach', 'Duodenum', 'Jejunum', 'Ascending colon', 'Transverse colon', 'Descending colon',
             'Sigmoid colon', 'Gallbladder', 'Spleen']
MUSCULO_TRONCO = ambos('Psoas major', 'Iliacus muscle', 'Quadratus lumborum muscle')
ESQUELETO_TRONCO = costillas(1, 12) + ESTERNON + vertebras('T', 1, 12) + vertebras('L', 1, 5) + \
                   ['Sacrum'] + ambos('Hip bone')

# Grupo → material. Colores apagados y cálidos; ninguno cerca del ámbar ni del azul reservados.
def lineal(h):
    # '#rrggbb' (sRGB) → color lineal para Cycles
    def c(x):
        x = x / 255
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
    return tuple(c(int(h[i:i + 2], 16)) for i in (1, 3, 5))

ESTILOS = {
  'sepia': {   # monocromo cálido sobre oscuro
    'miocardio': '#5E2E25', 'arteria': '#8E4535', 'vena': '#5A4448', 'valvula': '#9A8270',
    'pulmon': '#5E4E46', 'via_aerea': '#8C7A64', 'hueso': '#A89880', 'musculo': '#6E3F33',
    'higado': '#6B3A2E', 'visceras': '#8A6A58', 'glandula': '#9A6E58', 'grasa': '#9C8C70',
    'cerebro': '#9E8A7C', 'piel': '#B8A48E', 'interior': '#2A1E1A',
    'seccion_miocardio': '#A8664F', 'seccion_arteria': '#A8604C', 'seccion_vena': '#6E5458',
    'fondo': None, 'luz': (1.0, 0.94, 0.86),
  },
  'lamina': {  # «lámina de atlas»: tonos de grabado sobre papel claro
    'miocardio': '#9E4A3A', 'arteria': '#A84434', 'vena': '#5E4C56', 'valvula': '#EFE6D6',
    'pulmon': '#8A7466', 'via_aerea': '#8A7A66', 'hueso': '#EAE0CE', 'musculo': '#8A4A3C',
    'higado': '#7A3C2E', 'visceras': '#C2A08A', 'glandula': '#CCAA80', 'grasa': '#E2D6B8',
    'cerebro': '#D6C4B6', 'piel': '#8E7A68', 'interior': '#5A2A22',
    'seccion_miocardio': '#C77C66', 'seccion_arteria': '#C46A56', 'seccion_vena': '#8A7480',
    'fondo': (0xEC, 0xE4, 0xD6), 'luz': (1.0, 0.98, 0.95),
  },
}

# Cada fondo: piezas (grupo → lista), cámara, corte opcional y formatos de salida.
# Cada fondo: piezas por grupo (lista cerrada), grupos «fantasma» (translúcidos, sin cortar),
# corte, cámara y formatos {nombre: (ancho px, alto px, encuadre)}. El encuadre es la escala
# ortográfica en metros (lado mayor) o, con «z», la franja de alturas del cuerpo que entra.
CORAZON_PIEZAS = {'miocardio': CORAZON, 'valvula': VALVULAS, 'arteria': GRANDES_ARTERIAS + PULMONARES,
                  'vena': GRANDES_VENAS + VENAS_PULMONARES, 'pulmon': PULMONES, 'via_aerea': VIA_AEREA}
FONDOS = {
  'corazon': dict(
    piezas=CORAZON_PIEZAS, fantasma={'pulmon', 'via_aerea'},
    corte='cuatro_camaras', centro='corazon', arriba='eje_largo',
    formatos={'movil': (824, 1188, 0.30), 'escritorio': (1600, 760, 0.36)},
    estilo='sepia'),
  'corazon-lamina': dict(
    piezas=CORAZON_PIEZAS, fantasma={'pulmon', 'via_aerea'},
    corte='cuatro_camaras', centro='corazon', arriba='eje_largo',
    formatos={'movil': (824, 1188, 0.30)},
    estilo='lamina'),
  'vasos': dict(
    piezas={'piel': PIEL, 'arteria': ARTERIAS, 'vena': VENAS, 'miocardio': CORAZON},
    fantasma={'piel'},
    formatos={'movil': (824, 1188, {'z': (0.70, 1.80)}), 'escritorio': (1600, 760, {'z': (0.86, 1.52)})},
    estilo='sepia'),
  'combustible': dict(
    piezas={'piel': PIEL, 'hueso': ESQUELETO_TRONCO, 'higado': ['Liver'], 'glandula': ['Pancreas'] +
            ambos('Suprarenal gland'), 'visceras': DIGESTIVO, 'musculo': MUSCULO_TRONCO,
            'grasa': ['Greater omentum'], 'arteria': ['Abdominal aorta', 'Left renal artery', 'Right renal artery'],
            'vena': ['Inferior vena cava (abdominal part)', 'Left renal vein', 'Right renal vein']},
    fantasma={'piel', 'hueso', 'grasa', 'visceras'},
    formatos={'movil': (824, 1188, {'z': (0.80, 1.36)}), 'escritorio': (1600, 760, {'z': (0.90, 1.28)})},
    estilo='sepia'),
  'agua-sodio': dict(
    piezas={'piel': PIEL, 'cerebro': CORTEZA, 'glandula': ambos('Suprarenal gland'),
            'arteria': ['Abdominal aorta', 'Left renal artery', 'Right renal artery'],
            'vena': ['Inferior vena cava (abdominal part)', 'Left renal vein', 'Right renal vein']},
    fantasma={'piel'},
    formatos={'movil': (824, 1188, {'z': (0.0, 1.80)}), 'escritorio': (1600, 760, {'z': (0.80, 1.80)})},
    estilo='sepia'),
}

# ---------- Utilidades ----------
bpy.ops.wm.open_mainfile(filepath=BLEND)
dg = bpy.context.evaluated_depsgraph_get()

def malla_mundo(nombre):
    o = bpy.data.objects.get(nombre)
    if o is None or o.type not in ('MESH', 'CURVE'):
        return None
    ev = o.evaluated_get(dg)
    m = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=False, depsgraph=dg)
    m.transform(o.matrix_world)
    if o.matrix_world.determinant() < 0:
        m.flip_normals()          # las piezas derechas son espejos (escala negativa) de las izquierdas
    return m

def centro(m):
    vs = [v.co for v in m.vertices]
    return sum(vs, Vector()) / len(vs)

def material(nombre, color, interior):
    mat = bpy.data.materials.new(nombre); mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Roughness'].default_value = 0.65
    # La cara de dentro de la pared, plana y sin luz: en un corte se lee como la superficie
    # cortada (el miocardio, la pared del vaso), aunque la malla no tenga tapa.
    dentro = nt.nodes.new('ShaderNodeEmission')
    dentro.inputs['Color'].default_value = (*interior, 1)
    dentro.inputs['Strength'].default_value = 1.0
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    mez = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(geo.outputs['Backfacing'], mez.inputs['Fac'])
    nt.links.new(bsdf.outputs['BSDF'], mez.inputs[1])
    nt.links.new(dentro.outputs['Emission'], mez.inputs[2])
    nt.links.new(mez.outputs['Shader'], out.inputs['Surface'])
    return mat

def fantasma(nombre, color, fuerza=0.45):
    # Translúcido con el borde marcado (efecto Fresnel): da el contexto sin tapar lo de dentro.
    mat = bpy.data.materials.new(nombre); mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (*color, 1)
    em.inputs['Strength'].default_value = fuerza
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.35
    rampa = nt.nodes.new('ShaderNodeMath'); rampa.operation = 'POWER'; rampa.inputs[1].default_value = 1.6
    nt.links.new(lw.outputs['Facing'], rampa.inputs[0])
    mez = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(rampa.outputs[0], mez.inputs['Fac'])
    nt.links.new(tr.outputs['BSDF'], mez.inputs[1])
    nt.links.new(em.outputs['Emission'], mez.inputs[2])
    nt.links.new(mez.outputs['Shader'], out.inputs['Surface'])
    return mat

def plano_cuatro_camaras(mallas):
    # Plano que pasa más cerca de los centros de las cuatro cámaras (mínimos cuadrados):
    # es, por definición, el plano de cuatro cámaras de este modelo.
    cs = [centro(mallas[n]) for n in CORAZON]
    c = sum(cs, Vector()) / 4
    # normal = vector propio menor de la covarianza (iteración de potencia sobre la inversa)
    import numpy as np
    P = np.array([[*(v - c)] for v in cs])
    w, V = np.linalg.eigh(P.T @ P)
    n = Vector(V[:, 0])
    if n.y > 0: n = -n            # que mire hacia delante (−Y en Z-Anatomy)
    return c, n

def cortar(m, punto, normal):
    bm = bmesh.new(); bm.from_mesh(m)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=punto,
                           plane_no=normal, clear_outer=True)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(m); bm.free()
    return len(m.polygons) > 0

def preparar_escena():
    esc = bpy.data.scenes.new('Fondo')
    bpy.context.window.scene = esc if bpy.context.window else None
    esc.render.engine = 'CYCLES'
    esc.cycles.device = 'CPU'
    esc.cycles.samples = 16 if BORRADOR else 32
    esc.cycles.use_denoising = True
    esc.cycles.transparent_max_bounces = 48
    esc.render.film_transparent = True
    esc.view_settings.view_transform = 'Standard'
    esc.view_settings.look = 'None'
    mundo = bpy.data.worlds.new('Mundo'); mundo.use_nodes = True
    mundo.node_tree.nodes['Background'].inputs['Color'].default_value = (0.05, 0.045, 0.04, 1)
    mundo.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
    esc.world = mundo
    return esc

def luces(esc, c, tam, color):
    for nombre, pos, energia, t in (('clave', (-0.6, -1.0, 0.8), 30, 1.2), ('relleno', (0.9, -0.8, -0.2), 8, 1.5),
                                    ('contra', (0.3, 1.0, 0.6), 18, 1.0)):
        l = bpy.data.lights.new(nombre, 'AREA'); l.energy = energia * (tam / 0.3) ** 2; l.size = t * tam
        l.color = color
        o = bpy.data.objects.new(nombre, l); esc.collection.objects.link(o)
        o.location = c + Vector(pos) * tam * 3
        d = (c - o.location).normalized()
        o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

def camara(esc, c, direccion, escala_orto, ancho, alto, arriba=None):
    cam = bpy.data.cameras.new('Camara'); cam.type = 'ORTHO'; cam.ortho_scale = escala_orto
    o = bpy.data.objects.new('Camara', cam); esc.collection.objects.link(o)
    o.location = c - direccion * 2.0
    # «arriba» de la imagen = +Z del cuerpo proyectado en el plano de la imagen
    from mathutils import Matrix
    f = direccion.normalized()
    arriba = Vector((0, 0, 1)) if arriba is None else arriba
    arriba = (arriba - f * f.dot(arriba)).normalized()
    derecha = f.cross(arriba)
    o.rotation_euler = Matrix((derecha, arriba, -f)).transposed().to_euler()
    esc.camera = o
    esc.render.resolution_x = ancho // (2 if BORRADOR else 1)
    esc.render.resolution_y = alto // (2 if BORRADOR else 1)
    esc.render.resolution_percentage = 100

def componer(png, webp, fondo, ancho, alto, calidad=90):
    from PIL import Image
    im = Image.open(png).convert('RGBA')
    base = Image.new('RGBA', im.size, (*fondo, 255))
    base.alpha_composite(im)
    base = base.convert('RGB').resize((ancho, alto), Image.LANCZOS) if base.size != (ancho, alto) else base.convert('RGB')
    q = calidad
    while True:
        base.save(webp, 'WEBP', quality=q, method=6)
        if os.path.getsize(webp) < 150_000 or q <= 40: break
        q -= 6
    return os.path.getsize(webp), q

def reservados(webp):
    # Cuenta píxeles cerca del ámbar y del azul del modelo (distancia RGB < 60).
    from PIL import Image
    im = Image.open(webp).convert('RGB').resize((200, 200))
    cuenta = {}
    for k, (r, g, b) in RESERVADOS.items():
        cuenta[k] = sum(1 for (x, y, z) in im.get_flattened_data() if (x - r) ** 2 + (y - g) ** 2 + (z - b) ** 2 < 3600)
    return cuenta

# ---------- Render ----------
def fondo(nombre, cfg):
    todos = [n for lst in cfg['piezas'].values() for n in lst]
    comprobar_licencia(todos)
    mallas, faltan = {}, []
    for grupo, lst in cfg['piezas'].items():
        for n in lst:
            m = malla_mundo(n)
            if m is None or not len(m.polygons): faltan.append(n); continue
            mallas[n] = m
    if faltan: print(nombre, 'FALTAN:', faltan)
    estilo = ESTILOS[cfg['estilo']]
    esc = preparar_escena()
    fant = cfg.get('fantasma', set())
    mats = {g: (fantasma(f'{nombre}-{g}', lineal(estilo[g])) if g in fant else
                material(f'{nombre}-{g}', lineal(estilo[g]), lineal(estilo.get('seccion_' + g, estilo['interior']))))
            for g in cfg['piezas']}
    c, direccion = None, Vector((0, 1, 0))
    if cfg.get('corte') == 'cuatro_camaras':
        p, n = plano_cuatro_camaras(mallas)
        c, direccion = p, -n
        print('plano de cuatro cámaras: punto', tuple(round(x, 3) for x in p), 'normal', tuple(round(x, 3) for x in n))
        sin_corte = {x for g in fant for x in cfg['piezas'][g]}
        for k in list(mallas):
            if k in sin_corte: continue
            if not cortar(mallas[k], p, n): del mallas[k]
    for grupo, lst in cfg['piezas'].items():
        for n in lst:
            if n not in mallas: continue
            o = bpy.data.objects.new(n, mallas[n]); esc.collection.objects.link(o)
            o.data.materials.clear(); o.data.materials.append(mats[grupo])
            for pol in o.data.polygons: pol.material_index = 0
            for pol in o.data.polygons: pol.use_smooth = True
    arriba = None
    if cfg.get('arriba') == 'eje_largo':
        # Como en la ecocardiografía apical de cuatro cámaras, pero con la punta abajo:
        # «arriba» va de la punta del ventrículo izquierdo al centro de las aurículas.
        aur = (centro(malla_mundo('Left atrium')) + centro(malla_mundo('Right atrium'))) / 2
        vi = malla_mundo('Left ventricle')
        punta = max((v.co for v in vi.vertices), key=lambda v: (v - aur).length)
        arriba = aur - punta
        print('eje largo', tuple(round(x, 3) for x in arriba.normalized()))
    if cfg.get('centro') == 'corazon':
        c = sum((centro(mallas[k]) for k in CORAZON if k in mallas), Vector()) / 4
    usados = sorted(mallas)
    if arriba is not None:
        # comprobación de lados: el ventrículo izquierdo debe quedar a la derecha de la imagen
        f = direccion.normalized(); up = (arriba - f * f.dot(arriba)).normalized(); der = f.cross(up)
        x = {k: centro(malla_mundo(k)).dot(der) for k in ('Left ventricle', 'Right ventricle')}
        print('VI a la derecha de la imagen:', x['Left ventricle'] > x['Right ventricle'])
    salida = []
    for formato, (ancho, alto, escala) in cfg['formatos'].items():
        if isinstance(escala, dict):
            z0, z1 = escala['z']
            c = Vector((0.0, 0.0, (z0 + z1) / 2))
            escala = (z1 - z0) * max(1.0, ancho / alto)
        for o in list(esc.collection.objects):
            if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
        luces(esc, c, escala, estilo['luz'])
        camara(esc, c, direccion, escala, ancho, alto, arriba)
        png = os.path.join(SALIDA, f'_{nombre}-{formato}.png')
        esc.render.filepath = png
        bpy.ops.render.render(write_still=True, scene=esc.name)
        webp = os.path.join(SALIDA, f'{nombre}-{formato}.webp')
        peso, q = componer(png, webp, estilo['fondo'] or FONDO_RETRO, ancho, alto)
        os.remove(png)
        salida.append((webp, peso, q, reservados(webp)))
    print(f'{nombre}: {len(usados)} piezas')
    for s in salida: print('  ', os.path.basename(s[0]), f'{s[1] / 1000:.0f} kB', 'calidad', s[2], 'reservados', s[3])
    return usados

os.makedirs(SALIDA, exist_ok=True)
for nombre, cfg in FONDOS.items():
    if SOLO and nombre not in SOLO: continue
    fondo(nombre, cfg)
