# ============================================================
# Radiostasis · tools/fondos/exportar.py
# Fondos anatómicos para el rediseño gráfico (docs/rediseno/encargo-diseno.md). Los de prueba
# (paso 0) sirven para el modo diseño; «corazon-app» es el definitivo de la vista «corazón»
# (public/fondos/corazon.webp), con el ventrículo izquierdo, la aurícula izquierda y la válvula
# aórtica «fantasma»: los dibuja la capa SVG (docs/rediseno/vista-rediseno.md, decisión 1); desde
# la R19 de docs/rediseno/revision-rotulos-fable.md, también el corazón derecho (sin datos del modelo).
#
#   python -m venv venv && venv/bin/pip install bpy==5.2.5 pillow numpy
#   venv/bin/python -I tools/fondos/exportar.py <Startup.blend> <carpeta de salida> [fondo ...]
#
# Startup.blend sale de Z-Anatomy.zip (https://github.com/Z-Anatomy/Models-of-human-anatomy,
# CC BY-SA 4.0, derivado de BodyParts3D, CC BY-SA 2.1 Japón; versión del 2023-05-02).
# Blender como módulo de Python, sin pantalla; render con Cycles en CPU.
#
# Decisiones de Edu (4 dic 2026): un solo estilo, sepia (monocromo cálido) sobre #1C1916;
# corazón en corte coronal, de frente; riñón y cerebro esquemáticos en SVG (el fondo solo
# deja su lugar, con coordenadas en el JSON de cada imagen); silueta recortada a la cadera.
#
# Qué hace (es todo lo que se cambia respecto a Z-Anatomy; lo recoge LICENCIA.txt):
#   1. Toma SOLO las piezas de la lista cerrada de cada fondo (FONDOS), por nombre exacto.
#      Antes de renderizar se para si alguna es del riñón o del oído interno (licencia no
#      comercial) o del encéfalo y los nervios craneales (modelos de terceros de origen
#      dudoso: «Brainder», «White matter», Dundee).
#   2. Aplica sus modificadores y convierte en malla los vasos (curvas con grosor).
#   3. En el corazón quita lo que queda delante de un plano coronal.
#   4. Les pone materiales propios (colores apagados y cálidos, sin el ámbar #F2B544 ni el
#      azul #6FA8DC, que son del modelo) y renderiza con una cámara ortográfica de frente.
#   5. Compone el render sobre #1C1916, difumina la silueta por debajo de la cadera y lo
#      guarda en WebP. Junto a cada imagen escribe un JSON con la transformación «metros del
#      modelo → píxeles de la imagen» y los lugares de las capas SVG (riñón, cerebro, cámaras).
# ============================================================

import bpy, bmesh, sys, os, re, math, json
from mathutils import Vector, Matrix

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
args = [a for a in args if not a.endswith('.py')]
BLEND, SALIDA = args[0], args[1]
SOLO = set(args[2:])
BORRADOR = os.environ.get('BORRADOR') == '1'     # render rápido para encuadrar
# Solo los lugares: no renderiza ni toca el WebP; reescribe el JSON (cajas y siluetas).
SOLO_LUGARES = os.environ.get('SOLO_LUGARES') == '1'

FONDO_RETRO = (0x1C, 0x19, 0x16)
RESERVADOS = {'ámbar': (0xF2, 0xB5, 0x44), 'azul': (0x6F, 0xA8, 0xDC)}

# ---------- Licencia: piezas prohibidas ----------
# Z-Anatomy («License.txt», ATTRIBUTIONS) declara cuatro modelos de terceros incluidos o
# adaptados: «Brainder» y «White matter» (University of Washington, licencia de origen no
# dicha), «Cranial Nerves and Foramina» (Dundee, CC BY 4.0), «Anatomy of the Inner Ear»
# (Dundee, CC BY-NC-SA 4.0) y «Kidney» de Lissie Cowley (CC BY-NC 4.0). No entra ninguna
# pieza de esas zonas: ni el riñón ni el oído interno (no comerciales), ni el encéfalo ni los
# nervios craneales (origen dudoso o innecesario), ni lo que puede venir con ellos.
PROHIBIDO_NOMBRE = re.compile(
    r'kidney|renal pelvis|intrarenal|ureter|renal (calyx|calices|papilla|pyramid|cortex|medulla|sinus|column)'
    r'|cochle|vestibul|semicircular|labyrinth|utricle|saccule|endolymph|perilymph|spiral (organ|ganglion|lamina)'
    r'|modiolus|ampulla|inner ear|oval window|round window|helicotrema|scala '
    r'|gyrus|gyri|sulcus|sulci|cortex|cerebr|cerebell|brain|white matter|insula|cuneus|lobule|pole'
    r'|lat_fis|nerve|ganglion', re.I)
PROHIBIDO_COLECCION = re.compile(r'kidney|cochlea|vestibule|inner ear|labyrinth|nervous system|neo-cortex|brain', re.I)
# Las regiones de la piel («9: Regions of human body») son superficie: algunos nombres encajan
# con la expresión («Nasolabial sulcus», «Lobule of auricle») y no son del encéfalo. A esas
# solo se les mira la colección.
PIEL_COLECCION = '9: Regions of human body'

def comprobar_licencia(nombres):
    malas = []
    for n in nombres:
        o = bpy.data.objects.get(n)
        cols = [c.name for c in o.users_collection] if o else []
        piel = PIEL_COLECCION in cols
        if (not piel and PROHIBIDO_NOMBRE.search(n)) or any(PROHIBIDO_COLECCION.search(c) for c in cols):
            malas.append((n, cols))
    if malas:
        print('PIEZAS PROHIBIDAS (licencia no comercial u origen dudoso):', malas); sys.exit(2)

def colecciones(nombres):
    # Para la documentación: en qué colecciones de Z-Anatomy está cada pieza.
    cuenta = {}
    for n in nombres:
        o = bpy.data.objects.get(n)
        if not o: continue
        clave = o.users_collection[0].name if o.users_collection else '—'
        cuenta[clave] = cuenta.get(clave, 0) + 1
    return cuenta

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
VALVULA_AORTICA = ['Left coronary leaflet', 'Right coronary leaflet', 'Non-coronary leaflet']
# La mitral y el papilar del ventrículo izquierdo: en el fondo definitivo van fantasma con él.
LADO_IZQUIERDO_VALVULAS = ['Posterior leaflet of left atrioventricular valve', 'Inferior papillary muscle of left ventricle']
# Sin la aorta torácica descendente ni la tráquea: en el corte coronal salían como restos
# sueltos (el trozo de vaso a la derecha y los anillos traqueales).
GRANDES_ARTERIAS = ['Ascending aorta', 'Aortic arch', 'Brachiocephalic trunk',
                    'Left common carotid artery', 'Left subclavian artery']
# Sin el tronco pulmonar ni las arterias pulmonares: van por delante, el corte los deja en
# trozos sueltos y la presión de llenado se lee en la aurícula izquierda y el pulmón.
VENAS_PULMONARES = ['Left superior pulmonary vein', 'Left inferior pulmonary vein',
                    'Right superior pulmonary vein', 'Right inferior pulmonary vein']
GRANDES_VENAS = ['Superior vena cava', 'Inferior vena cava (thoracic part)', 'Left brachiocephalic vein',
                 'Right brachiocephalic vein']
PULMONES_IZQ = ['Superior lobe of left lung', 'Inferior lobe of left lung']
PULMONES_DER = ['Superior lobe of right lung', 'Middle lobe of right lung', 'Inferior lobe of right lung']
PULMONES = PULMONES_IZQ + PULMONES_DER
ESTERNON = ['Manubrium of sternum', 'Body of sternum', 'Xiphoid process']
BOVEDA = ['Frontal bone', 'Parietal bone.l', 'Parietal bone.r', 'Occipital bone']   # solo para medir

# Piel: las regiones del cuerpo de Z-Anatomy («9: Regions of human body»), sin pelo ni uñas.
PIEL = 'Anal region.l;Anal region.r;Angle of mouth.l;Angle of mouth.r;Anterior notch of auricle.l;Anterior notch of auricle.r;Anterior region of ankle.l;Anterior region of ankle.r;Anterior region of arm.l;Anterior region of arm.r;Anterior region of elbow.l;Anterior region of elbow.r;Anterior region of forearm.l;Anterior region of forearm.r;Anterior region of knee.l;Anterior region of knee.r;Anterior region of leg.l;Anterior region of leg.r;Anterior region of thigh.l;Anterior region of thigh.r;Anterior region of wrist.l;Anterior region of wrist.r;Antihelix.l;Antihelix.r;Antitragus.l;Antitragus.r;Apex of auricle.l;Apex of auricle.r;Auricular region.l;Auricular region.r;Auricular tubercle.l;Auricular tubercle.r;Buccal region.l;Buccal region.r;Carotid triangle.l;Carotid triangle.r;Cavity of concha.l;Cavity of concha.r;Concha of auricle.l;Concha of auricle.r;Crura of antihelix.l;Crura of antihelix.r;Cubital fossa.l;Cubital fossa.r;Cymba conchae.l;Cymba conchae.r;Deltoid region.l;Deltoid region.r;Deltopectoral triangle.l;Deltopectoral triangle.r;Distal transverse arch of foot.l;Distal transverse arch of foot.r;Dorsal surfaces of digits of foot.l;Dorsal surfaces of digits of foot.r;Dorsal surfaces of digits of hand.l;Dorsal surfaces of digits of hand.r;Dorsum of foot.l;Dorsum of foot.r;Dorsum of hand.l;Dorsum of hand.r;Eminentia conchae.l;Eminentia conchae.r;Eminentia fossae triangularis.l;Eminentia fossae triangularis.r;Eminentia scaphae.l;Eminentia scaphae.r;Epigastric region.l;Epigastric region.r;Femoral triangle.l;Femoral triangle.r;Fossa antihelica.l;Fossa antihelica.r;Frontal region.l;Frontal region.r;Gluteal fold.l;Gluteal fold.r;Gluteal region.l;Gluteal region.r;Greater supraclavicular fossa.l;Greater supraclavicular fossa.r;Hallucial eminence.l;Hallucial eminence.r;Heel region.l;Heel region.r;Helix.l;Helix.r;Hip region.l;Hip region.r;Hypochondriac region.l;Hypochondriac region.r;Hypogastric region.l;Hypogastric region.r;Infra-orbital region.l;Infra-orbital region.r;Infraclavicular fossa.l;Infraclavicular fossa.r;Inframammary region.l;Inframammary region.r;Infrascapular region.l;Infrascapular region.r;Inguinal region.l;Inguinal region.r;Interscapular region.l;Interscapular region.r;Intertragic incisure.l;Intertragic incisure.r;Labial commissure.l;Labial commissure.r;Lateral bicipital groove.l;Lateral bicipital groove.r;Lateral border of foot.l;Lateral border of foot.r;Lateral border of forearm.l;Lateral border of forearm.r;Lateral malleolus.l;Lateral malleolus.r;Lateral part of longitudinal arch of foot.l;Lateral part of longitudinal arch of foot.r;Lateral region of abdomen.l;Lateral region of abdomen.r;Lateral region of neck.l;Lateral region of neck.r;Lateral region of thorax.l;Lateral region of thorax.r;Lateral retromalleolar region.l;Lateral retromalleolar region.r;Lesser supraclavicular fossa.l;Lesser supraclavicular fossa.r;Lobule of auricle.l;Lobule of auricle.r;Lumbar region.l;Lumbar region.r;Mammary region.l;Mammary region.r;Mastoid region.l;Mastoid region.r;Medial bicipital groove.l;Medial bicipital groove.r;Medial border of foot.l;Medial border of foot.r;Medial border of forearm.l;Medial border of forearm.r;Medial malleolus.l;Medial malleolus.r;Medial part of longitudinal arch of foot.l;Medial part of longitudinal arch of foot.r;Medial retromalleolar region.l;Medial retromalleolar region.r;Mental region.l;Mental region.r;Mentolabial sulcus.l;Mentolabial sulcus.r;Metatarsal region.l;Metatarsal region.r;Muscular triangle.l;Muscular triangle.r;Nasal region.l;Nasal region.r;Nasolabial sulcus.l;Nasolabial sulcus.r;Occipital region.l;Occipital region.r;Oral region.l;Oral region.r;Orbital region.l;Orbital region.r;Palm.l;Palm.r;Palmar surfaces of digits of hand.l;Palmar surfaces of digits of hand.r;Parietal region.l;Parietal region.r;Parotideomasseteric region.l;Parotideomasseteric region.r;Pectoral region.l;Pectoral region.r;Philtrum.l;Philtrum.r;Plantar surfaces of digits of foot.l;Plantar surfaces of digits of foot.r;Popliteal fossa.l;Popliteal fossa.r;Posterior auricular groove.l;Posterior auricular groove.r;Posterior region of arm.l;Posterior region of arm.r;Posterior region of elbow.l;Posterior region of elbow.r;Posterior region of forearm.l;Posterior region of forearm.r;Posterior region of knee.l;Posterior region of knee.r;Posterior region of leg.l;Posterior region of leg.r;Posterior region of neck.l;Posterior region of neck.r;Posterior region of thigh.l;Posterior region of thigh.r;Posterior region of wrist.l;Posterior region of wrist.r;Presternal region.l;Presternal region.r;Proximal transverse arch of foot.l;Proximal transverse arch of foot.r;Radial foveola.l;Radial foveola.r;Sacral region.l;Sacral region.r;Scapha.l;Scapha.r;Scapular region.l;Scapular region.r;Sole.l;Sole.r;Sternocleidomastoid region.l;Sternocleidomastoid region.r;Submandibular triangle.l;Submandibular triangle.r;Submental triangle.l;Submental triangle.r;Temporal region.l;Temporal region.r;Tragus.l;Tragus.r;Triangle of auscultation.l;Triangle of auscultation.r;Triangular fossa.l;Triangular fossa.r;Tubercle of upper lip.l;Tubercle of upper lip.r;Umbilical region.l;Umbilical region.r;Umbilicus.l;Umbilicus.r;Urogenital region.l;Urogenital region.r;Vertebral region.l;Vertebral region.r;Zygomatic region.l;Zygomatic region.r'.split(';')
# Sin la región urogenital ni la anal: en un aula no tiene que verse la zona genital. Además
# la silueta se recorta y se difumina a la altura de la cadera (FONDOS, «difuminar»).
PIEL_AULA = [n for n in PIEL if not n.startswith(('Urogenital region', 'Anal region'))]

ARTERIAS = ['Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Abdominal aorta', 'Brachiocephalic trunk',
            'Left common carotid artery', 'Right common carotid artery', 'Left subclavian artery',
            'Right subclavian artery', 'Coeliac trunk', 'Left renal artery', 'Right renal artery'] + ambos(
            'Axillary artery', 'Brachial artery', 'Radial artery', 'Ulnar artery', 'Common iliac artery',
            'External iliac artery', 'Internal iliac artery', 'Femoral artery')
VENAS = ['Superior vena cava', 'Inferior vena cava (thoracic part)', 'Inferior vena cava (abdominal part)',
         'Left brachiocephalic vein', 'Right brachiocephalic vein', 'Left subclavian vein', 'Right subclavian vein',
         'Left renal vein', 'Right renal vein'] + ambos(
         'Internal jugular vein', 'Axillary vein', 'Brachial veins', 'Basilic vein', 'Cephalic vein',
         'Common iliac vein', 'External iliac vein', 'Internal iliac vein', 'Femoral vein', 'Great saphenous vein')
DIGESTIVO = ['Stomach', 'Duodenum', 'Jejunum', 'Ascending colon', 'Transverse colon', 'Descending colon',
             'Sigmoid colon', 'Gallbladder', 'Spleen']
MUSCULO_TRONCO = ambos('Psoas major', 'Iliacus muscle', 'Quadratus lumborum muscle')
ESQUELETO_TRONCO = costillas(1, 12) + ESTERNON + vertebras('T', 1, 12) + vertebras('L', 1, 5) + \
                   ['Sacrum'] + ambos('Hip bone')
LUGAR_RINON = {'arteria': ['Abdominal aorta', 'Left renal artery', 'Right renal artery'],
               'vena': ['Inferior vena cava (abdominal part)', 'Left renal vein', 'Right renal vein']}

# Grupo → material. Un solo estilo: sepia, monocromo cálido sobre oscuro. Colores apagados;
# ninguno cerca del ámbar ni del azul reservados.
def lineal(h):
    # '#rrggbb' (sRGB) → color lineal para Cycles
    def c(x):
        x = x / 255
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
    return tuple(c(int(h[i:i + 2], 16)) for i in (1, 3, 5))

ESTILO = {
    'miocardio': '#5E2E25', 'arteria': '#8E4535', 'vena': '#5A4448', 'valvula': '#9A8270',
    'pulmon': '#5E4E46', 'hueso': '#A89880', 'musculo': '#5E3A30',
    'higado': '#6B3A2E', 'visceras': '#8A6A58', 'glandula': '#9A6E58', 'grasa': '#9C8C70',
    'piel': '#B8A48E', 'interior': '#2A1E1A',
    # Las piezas que dibuja la capa SVG van fantasma (translúcidas): el fondo dice dónde están,
    # la capa dice su tamaño. Un poco más claras que el miocardio para que el borde se lea.
    'miocardio_fantasma': '#7A4A3E', 'valvula_fantasma': '#8A7666',
    'seccion_miocardio': '#A8664F', 'seccion_arteria': '#A8604C', 'seccion_vena': '#6E5458',
    'luz': (1.0, 0.94, 0.86),
}

# Cada fondo: piezas por grupo (lista cerrada), grupos «fantasma» (translúcidos, sin cortar),
# corte, lugares que se miden para el JSON, franja de la cadera donde se difumina la silueta
# (de «difuminar»[0], entera, a «difuminar»[1], nada) y formatos {nombre: (ancho px, alto px,
# encuadre)}. El encuadre es la escala ortográfica en metros (lado mayor) con el centro del
# corazón o, con «z», la franja de alturas del cuerpo que entra (y «x», el centro horizontal).
FONDOS = {
  'corazon': dict(
    piezas={'miocardio': CORAZON, 'valvula': VALVULAS, 'arteria': GRANDES_ARTERIAS,
            'vena': GRANDES_VENAS + VENAS_PULMONARES, 'pulmon': PULMONES},
    fantasma={'pulmon'}, corte='coronal', lugares=('corazon',), sin_cortar=set(GRANDES_ARTERIAS[1:]),
    formatos={'movil': (824, 1188, 0.36), 'escritorio': (1600, 760, 0.42)}),
  # Definitivo de la app (4 dic 2026, decisiones de Edu): un solo fondo para el móvil y el
  # escritorio; el ventrículo izquierdo, la aurícula izquierda, los tres velos aórticos y,
  # dentro del ventrículo, la mitral y su papilar, y desde la R19 todo el corazón derecho,
  # cortados como los demás pero fantasma («fantasma_cortado»), para que la capa SVG no tenga
  # debajo un segundo ventrículo de otro tamaño. Mismo encuadre que «corazon-movil».
  'corazon-app': dict(
    # R19 de la revisión de Fable 5.2 (aprobada por Edu el 4 dic 2026): el corazón derecho
    # (aurícula, ventrículo, tricúspide, pulmonar y sus papilares) también va fantasma: el modelo
    # no tiene corazón derecho y, macizo, diría «normal». Queda el tabique como límite.
    piezas={'miocardio_fantasma': CORAZON, 'valvula_fantasma': VALVULAS,
            'arteria': GRANDES_ARTERIAS, 'vena': GRANDES_VENAS + VENAS_PULMONARES, 'pulmon': PULMONES},
    fantasma={'pulmon', 'miocardio_fantasma', 'valvula_fantasma'},
    fantasma_cortado={'miocardio_fantasma', 'valvula_fantasma'},
    corte='coronal', lugares=('corazon',), sin_cortar=set(GRANDES_ARTERIAS[1:]),
    archivo='corazon', formatos={'app': (824, 1188, 0.36)}),
  'vasos': dict(
    piezas={'piel': PIEL_AULA, 'arteria': ARTERIAS, 'vena': VENAS, 'miocardio': CORAZON},
    fantasma={'piel'}, lugares=('rinon',), difuminar=(0.99, 0.90),
    formatos={'movil': (824, 1188, {'z': (0.88, 1.80)}), 'escritorio': (1600, 760, {'z': (0.88, 1.54)})}),
  'combustible': dict(
    piezas={'piel': PIEL_AULA, 'hueso': ESQUELETO_TRONCO, 'higado': ['Liver'], 'glandula': ['Pancreas'] +
            ambos('Suprarenal gland'), 'visceras': DIGESTIVO, 'musculo': MUSCULO_TRONCO,
            'grasa': ['Greater omentum'], **LUGAR_RINON},
    fantasma={'piel', 'hueso', 'grasa', 'visceras'}, lugares=('rinon',), difuminar=(0.99, 0.90),
    formatos={'movil': (824, 1188, {'z': (0.88, 1.38)}), 'escritorio': (1600, 760, {'z': (0.92, 1.30)})}),
  'agua-sodio': dict(
    piezas={'piel': PIEL_AULA, 'glandula': ambos('Suprarenal gland'), **LUGAR_RINON},
    fantasma={'piel'}, lugares=('rinon', 'cerebro'), difuminar=(0.99, 0.90),
    formatos={'movil': (824, 1188, {'z': (0.88, 1.80)}), 'escritorio': (1600, 760, {'z': (0.88, 1.80)})}),
}

# Corte coronal del corazón: plano y = Y0 + (z − Z0)·tan(T), es decir, coronal e inclinado T
# grados hacia atrás por arriba (las aurículas están detrás y encima de los ventrículos). Se
# quita lo que queda delante. Se puede probar otro con CORTE_Y (m) y CORTE_T (grados).
CORTE_Y = float(os.environ.get('CORTE_Y', '-0.035'))
CORTE_T = float(os.environ.get('CORTE_T', '20'))
# La aorta ascendente se corta con su propio plano, coronal y por su eje (y = −0,024 m), para
# que se vea abierta desde la válvula hasta el cayado y no quede un trozo suelto.
CORTE_PROPIO = {'Ascending aorta': (-0.024, 0.0)}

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

def vertices(nombres, mallas=None):
    vs = []
    for n in nombres:
        m = (mallas or {}).get(n) or malla_mundo(n)
        if m is not None: vs += [v.co.copy() for v in m.vertices]
    return vs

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
    # cortada (el miocardio, la pared del vaso), aunque la malla no tenga tapa ni grosor real.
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

def plano_coronal():
    t = math.radians(CORTE_T)
    z0 = sum((centro(malla_mundo(n)) for n in CORAZON), Vector()).z / 4
    return Vector((0.0, CORTE_Y, z0)), Vector((0.0, -math.cos(t), math.sin(t)))

def cortar(m, punto, normal):
    bm = bmesh.new(); bm.from_mesh(m)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=punto,
                           plane_no=normal, clear_outer=True)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(m); bm.free()
    return len(m.polygons) > 0

def preparar_escena():
    esc = bpy.data.scenes.new('Fondo')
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

def camara(esc, c, escala_orto, ancho, alto):
    # De frente: mira hacia +Y (de delante atrás), con +Z arriba y +X (el lado izquierdo del
    # cuerpo) a la derecha de la imagen, como en una vista anterior.
    cam = bpy.data.cameras.new('Camara'); cam.type = 'ORTHO'; cam.ortho_scale = escala_orto
    o = bpy.data.objects.new('Camara', cam); esc.collection.objects.link(o)
    f, arriba = Vector((0, 1, 0)), Vector((0, 0, 1))
    o.location = c - f * 2.0
    o.rotation_euler = Matrix((f.cross(arriba), arriba, -f)).transposed().to_euler()
    esc.camera = o
    esc.render.resolution_x = ancho // (2 if BORRADOR else 1)
    esc.render.resolution_y = alto // (2 if BORRADOR else 1)
    esc.render.resolution_percentage = 100

class Proyeccion:
    # Metros del modelo (x, z) → píxeles de la imagen final (origen arriba a la izquierda).
    def __init__(self, c, escala, ancho, alto):
        self.cx, self.cz, self.k, self.w, self.h = c.x, c.z, max(ancho, alto) / escala, ancho, alto
    def px(self, x, z): return (self.w / 2 + (x - self.cx) * self.k, self.h / 2 - (z - self.cz) * self.k)
    def caja(self, vs):
        xs = [v.x for v in vs]; zs = [v.z for v in vs]
        x0, y0 = self.px(min(xs), max(zs)); x1, y1 = self.px(max(xs), min(zs))
        return {'x': r1(x0), 'y': r1(y0), 'ancho': r1(x1 - x0), 'alto': r1(y1 - y0)}
    def json(self):
        return {'px_por_metro': r1(self.k), 'centro_metros': {'x': round(self.cx, 4), 'z': round(self.cz, 4)},
                'formula': 'px = ancho/2 + (x − centro.x)·px_por_metro; py = alto/2 − (z − centro.z)·px_por_metro'}

def r1(v): return round(v, 1)

def lugar_rinones(p):
    # El riñón no está en el fondo (se dibuja esquemático en SVG). Su lugar se deduce de piezas
    # que sí entran: el hilio es el extremo de fuera de la arteria renal; el centro del riñón,
    # 3 cm más afuera y 1 cm más abajo; 11 × 5,5 cm, con el polo superior 15° hacia dentro.
    # Es un lugar aproximado para colocar la capa, no una medida anatómica.
    out = {}
    for lado, arteria, signo in (('izquierdo', 'Left renal artery', 1), ('derecho', 'Right renal artery', -1)):
        vs = vertices([arteria])
        hilio = max(vs, key=lambda v: signo * v.x)
        cx, cz = hilio.x + signo * 0.030, hilio.z - 0.010
        x, y = p.px(cx, cz)
        out[f'rinon_{lado}'] = {'forma': 'elipse', 'cx': r1(x), 'cy': r1(y), 'rx': r1(0.0275 * p.k),
                               'ry': r1(0.055 * p.k), 'giro': -15 * signo,
                               'hilio': dict(zip(('x', 'y'), map(r1, p.px(hilio.x, hilio.z))))}
    return out

def lugar_cerebro(p):
    # El cerebro tampoco está (se dibuja esquemático en SVG). Su lugar: la bóveda del cráneo
    # (frontal, parietales y occipital, que no se renderizan), 8 mm hacia dentro; por abajo,
    # hasta 1 cm por encima del punto más bajo del frontal (la raíz de la nariz), que en una
    # vista de frente es donde acaban los lóbulos temporales.
    vs = vertices(BOVEDA); par = vertices(['Parietal bone.l', 'Parietal bone.r'])
    x0, x1 = min(v.x for v in par) + 0.008, max(v.x for v in par) - 0.008
    z1 = max(v.z for v in vs) - 0.008; z0 = min(v.z for v in vertices(['Frontal bone'])) + 0.010
    (a, b), (c, d) = p.px(x0, z1), p.px(x1, z0)
    return {'cerebro': {'forma': 'elipse', 'cx': r1((a + c) / 2), 'cy': r1((b + d) / 2),
                        'rx': r1((c - a) / 2), 'ry': r1((d - b) / 2)}}

def lugar_corazon(p, mallas):
    # Cajas de lo que se dibuja encima, medidas en las piezas ya cortadas.
    out = {}
    for clave, nombres in (('auricula_izquierda', ['Left atrium']), ('ventriculo_izquierdo', ['Left ventricle']),
                           ('auricula_derecha', ['Right atrium']), ('ventriculo_derecho', ['Right ventricle']),
                           ('valvula_aortica', VALVULA_AORTICA), ('aorta_ascendente', ['Ascending aorta']),
                           ('pulmon_izquierdo', PULMONES_IZQ), ('pulmon_derecho', PULMONES_DER),
                           ('cava_inferior', ['Inferior vena cava (thoracic part)'])):
        vs = vertices([n for n in nombres if n in mallas], mallas)
        if vs: out[clave] = p.caja(vs)
    # Siluetas de los pulmones (rama corazon-conexiones): la proyección de frente de sus
    # triángulos, como polígono. Solo para comprobar en los tests que los alvéolos de la
    # capa SVG caen dentro de su pulmón; no se dibujan.
    out['siluetas'] = {k: silueta(p, [mallas[n] for n in nombres if n in mallas])
                       for k, nombres in (('pulmon_izquierdo', PULMONES_IZQ), ('pulmon_derecho', PULMONES_DER))}
    # Eje de la cava inferior (rama corazon-conexiones): el centro de la sección de la vena cada
    # pocos píxeles de alto, de abajo arriba, para que la vena de la capa SVG entre por su extremo.
    m = mallas.get('Inferior vena cava (thoracic part)')
    if m is not None: out['eje_cava_inferior'] = eje_vertical(p, [m])
    return out

def eje_vertical(p, ms, paso=6):
    # Proyección de frente de los triángulos; en cada fila, el centro y el ancho del tramo pintado.
    from PIL import Image, ImageDraw
    import numpy as np
    im = Image.new('L', (p.w, p.h), 0); dib = ImageDraw.Draw(im)
    for m in ms:
        for pol in m.polygons:
            dib.polygon([p.px(m.vertices[i].co.x, m.vertices[i].co.z) for i in pol.vertices], fill=255)
    a = np.asarray(im) > 0
    eje = []
    for y in range(p.h - 1, -1, -paso):
        fila = np.flatnonzero(a[y])
        if len(fila): eje.append({'x': r1((float(fila[0]) + float(fila[-1]) + 1) / 2), 'y': y, 'ancho': r1(float(fila[-1]) + 1 - float(fila[0]))})
    return eje

def silueta(p, ms, paso=8):
    # Pinta cada triángulo proyectado en una máscara del tamaño de la imagen y recorre su
    # borde fila a fila (cada `paso` px): baja por la izquierda y sube por la derecha. En las
    # filas donde la máscara tiene dos tramos se queda con el más ancho (la silueta es una
    # sola pieza). Polígono en píxeles de la imagen, con un decimal.
    from PIL import Image, ImageDraw
    import numpy as np
    im = Image.new('L', (p.w, p.h), 0); dib = ImageDraw.Draw(im)
    for m in ms:
        for pol in m.polygons:
            pts = [p.px(m.vertices[i].co.x, m.vertices[i].co.z) for i in pol.vertices]
            dib.polygon(pts, fill=255)
    a = np.asarray(im) > 0
    izq, der = [], []
    for y in range(0, p.h, paso):
        fila = np.flatnonzero(a[y])
        if not len(fila): continue
        cortes = np.flatnonzero(np.diff(fila) > 1)
        tramos = np.split(fila, cortes + 1)
        t = max(tramos, key=len)
        izq.append([r1(float(t[0])), y]); der.append([r1(float(t[-1]) + 1), y])
    return izq + der[::-1]

def componer(png, webp, ancho, alto, difuminar=None, calidad=90):
    # Sobre #1C1916. Con «difuminar» = (fila entera, fila vacía) en píxeles, el render se
    # desvanece hacia abajo entre esas dos filas (la silueta acaba en la cadera).
    from PIL import Image
    import numpy as np
    im = Image.open(png).convert('RGBA')
    if im.size != (ancho, alto): im = im.resize((ancho, alto), Image.LANCZOS)
    if difuminar:
        a, b = difuminar
        filas = np.clip((b - np.arange(alto)) / max(1, b - a), 0, 1) ** 1.5
        arr = np.asarray(im).astype(np.float32)
        arr[..., 3] *= filas[:, None]
        im = Image.fromarray(arr.astype(np.uint8), 'RGBA')
    base = Image.new('RGBA', im.size, (*FONDO_RETRO, 255))
    base.alpha_composite(im)
    base = base.convert('RGB')
    q = calidad
    while True:
        base.save(webp, 'WEBP', quality=q, method=6)
        if os.path.getsize(webp) < 150_000 or q <= 40: break
        q -= 6
    return os.path.getsize(webp), q

def reservados(webp):
    # Cuenta, a tamaño completo, los píxeles a menos de 60 (distancia RGB) del ámbar y del azul.
    from PIL import Image
    import numpy as np
    a = np.asarray(Image.open(webp).convert('RGB')).astype(np.int32)
    return {k: int((((a - np.array(c)) ** 2).sum(-1) < 3600).sum()) for k, c in RESERVADOS.items()}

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
    esc = preparar_escena()
    fant = cfg.get('fantasma', set())
    mats = {g: (fantasma(f'{nombre}-{g}', lineal(ESTILO[g])) if g in fant else
                material(f'{nombre}-{g}', lineal(ESTILO[g]), lineal(ESTILO.get('seccion_' + g, ESTILO['interior']))))
            for g in cfg['piezas']}
    if cfg.get('corte') == 'coronal':
        p, n = plano_coronal()
        print('plano coronal: punto', tuple(round(x, 3) for x in p), 'normal', tuple(round(x, 3) for x in n))
        # Los fantasmas no se cortan; el cayado y los troncos supraaórticos tampoco, para que la
        # aorta ascendente cortada siga hacia arriba y no quede un trozo suelto.
        # Los «fantasma_cortado» sí se cortan (son cámaras abiertas, solo que translúcidas).
        sin_corte = {x for g in fant - cfg.get('fantasma_cortado', set()) for x in cfg['piezas'][g]} | \
                    cfg.get('sin_cortar', set())
        for k in list(mallas):
            if k in sin_corte: continue
            if k in CORTE_PROPIO:
                y, t = CORTE_PROPIO[k]; t = math.radians(t)
                pp, nn = Vector((0.0, y, p.z)), Vector((0.0, -math.cos(t), math.sin(t)))
            else:
                pp, nn = p, n
            if not cortar(mallas[k], pp, nn): del mallas[k]
        print('cámaras abiertas:', [k for k in CORAZON if k in mallas],
              '· válvula aórtica:', [k for k in VALVULA_AORTICA if k in mallas])
    for grupo, lst in cfg['piezas'].items():
        for n in lst:
            if n not in mallas: continue
            o = bpy.data.objects.new(n, mallas[n]); esc.collection.objects.link(o)
            o.data.materials.clear(); o.data.materials.append(mats[grupo])
            for pol in o.data.polygons: pol.use_smooth = True
    usados = sorted(mallas)
    salida = []
    for formato, (ancho, alto, escala) in cfg['formatos'].items():
        if isinstance(escala, dict):
            z0, z1 = escala['z']
            c = Vector((escala.get('x', 0.0), 0.0, (z0 + z1) / 2))
            escala = (z1 - z0) * max(1.0, ancho / alto)
        else:
            # centro de las cuatro cámaras, 2 cm más arriba: deja sitio a la aorta y al cayado
            c = sum((centro(malla_mundo(k)) for k in CORAZON), Vector()) / 4 + Vector((0, 0, 0.02))
        for o in list(esc.collection.objects):
            if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
        luces(esc, c, escala, ESTILO['luz'])
        camara(esc, c, escala, ancho, alto)
        pr = Proyeccion(c, escala, ancho, alto)
        png = os.path.join(SALIDA, f'_{nombre}-{formato}.png')
        dif = None
        if cfg.get('difuminar'):
            dif = tuple(pr.px(0, z)[1] for z in cfg['difuminar'])
        webp = os.path.join(SALIDA, (cfg['archivo'] if 'archivo' in cfg else f'{nombre}-{formato}') + '.webp')
        if not SOLO_LUGARES:
            esc.render.filepath = png
            bpy.ops.render.render(write_still=True, scene=esc.name)
            peso, q = componer(png, webp, ancho, alto, dif)
            os.remove(png)
        lugares = {}
        for l in cfg.get('lugares', ()):
            lugares.update({'rinon': lambda: lugar_rinones(pr), 'cerebro': lambda: lugar_cerebro(pr),
                            'corazon': lambda: lugar_corazon(pr, mallas)}[l]())
        datos = {'imagen': os.path.basename(webp), 'viewBox': f'0 0 {ancho} {alto}',
                 'nota': 'Coordenadas en píxeles de la imagen (viewBox de arriba). Vista anterior: '
                         'el lado izquierdo del cuerpo queda a la derecha de la imagen.',
                 'metros_a_px': pr.json(), 'lugares': lugares}
        if dif: datos['difuminado_px'] = {'desde': r1(dif[0]), 'hasta': r1(dif[1])}
        with open(webp[:-5] + '.json', 'w') as f: json.dump(datos, f, ensure_ascii=False, indent=2)
        if not SOLO_LUGARES: salida.append((webp, peso, q, reservados(webp)))
    print(f'{nombre}: {len(usados)} piezas · colecciones', colecciones(usados))
    for s in salida: print('  ', os.path.basename(s[0]), f'{s[1] / 1000:.0f} kB', 'calidad', s[2], 'reservados', s[3])
    return usados

os.makedirs(SALIDA, exist_ok=True)
for nombre, cfg in FONDOS.items():
    if SOLO and nombre not in SOLO: continue
    fondo(nombre, cfg)
