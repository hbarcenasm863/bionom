"""Enzima en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/enzima.py -- enzima3d-datos.js
Se construye UNA malla (esfera UV de 56 x 28, triangulada) y se le dan dos formas con los mismos vértices,
para que three.js pase de una a otra suavemente:
  nativa        proteína plegada con una hendidura (sitio activo) hacia +x, donde encaja el sustrato
  desnaturalizada  proteína desplegada: más grande, irregular y con el sitio activo deformado (casi sin hendidura)
Además se modela una «mitad» de sustrato (elipsoide redondeado): el sustrato son dos mitades unidas por un enlace
y el producto son esas dos mitades separadas. Las formas son didácticas, no a escala real."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'enzima3d-datos.js'
ESC = 20000.0

bpy.ops.wm.read_factory_settings(use_empty=True)

def esfera(u, v):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table()
    return bm

def pack(pts):
    out = bytearray()
    for p in pts:
        for k in (p.x, p.y, p.z):
            out += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    return base64.b64encode(bytes(out)).decode()

def indices(bm):
    idx = bytearray()
    for f in bm.faces:
        for v in f.verts:
            idx += struct.pack('<H', v.index)
    return base64.b64encode(bytes(idx)).decode()

def surco(d, prof):
    """Hendidura alargada en y (sitio activo) hacia +x; prof = profundidad."""
    if d.x <= 0:
        return 0.0
    return prof * math.exp(-((d.y / 0.55) ** 2 + (d.z / 0.30) ** 2)) * min(1.0, d.x * 2.0)

def nativa(d):
    r = 1.0 + 0.04 * math.sin(4 * d.y + 1.0) * math.sin(3 * d.z + 0.5) - surco(d, 0.58)
    return d * r

def desnat(d):
    b = (math.sin(5 * d.x + 1.0) + math.sin(6 * d.y + 2.0) + math.sin(5 * d.z + 0.3)) / 3.0
    r = 1.10 + 0.22 * b - surco(d, 0.06)
    return Vector((d.x * r * 0.95, d.y * r * 1.2, d.z * r)) 

def mitad(d):
    return Vector((d.x * 0.22, d.y * 0.21, d.z * 0.20)) * (1.0 + 0.05 * math.sin(5 * d.x + 2 * d.z))

bm = esfera(56, 28)
dirs = [v.co.normalized() for v in bm.verts]
datos = {'e0': pack([nativa(d) for d in dirs]), 'e1': pack([desnat(d) for d in dirs]), 'i': indices(bm), 'n': len(dirs)}
bm2 = esfera(24, 12)
d2 = [v.co.normalized() for v in bm2.verts]
datos['m'] = pack([mitad(d) for d in d2]); datos['mi'] = indices(bm2); datos['mn'] = len(d2)
datos['esc'] = ESC
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/enzima.py (Blender). No editar a mano. */\nwindow.ENZIMA3D_DATOS=' + json.dumps(datos) + ';\n')
print('enzima3d: %d vértices -> %s' % (len(dirs), SALIDA))
