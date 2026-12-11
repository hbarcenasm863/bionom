"""Cloroplasto en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/fotosintesis.py -- fotosintesis3d-datos.js
Se exportan: 'env' (la doble membrana, un elipsoide), 'disco' (un tilacoide: cilindro de radio 1 y alto 1),
'grana' (posición y número de discos de cada pila de tilacoides) y 'lam' (los tubos de tilacoides que unen las granas
por el estroma). Las proporciones son didácticas, no a escala real."""
import bpy, bmesh, math, struct, base64, json, sys, random
from mathutils import Vector, Matrix

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'fotosintesis3d-datos.js'
ESC = 20000.0
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)

def a_three(v):                      # Blender (Z arriba) -> three.js (Y arriba)
    return Vector((v.x, v.z, -v.y))

def pack(verts):
    out = bytearray()
    for p in verts:
        q = a_three(p)
        for k in (q.x, q.y, q.z):
            out += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    return base64.b64encode(bytes(out)).decode()

def indices(bm):
    out = bytearray()
    for f in bm.faces:
        for v in f.verts:
            out += struct.pack('<H', v.index)
    return base64.b64encode(bytes(out)).decode()

# envoltura: elipsoide alargado en X (lo largo del cloroplasto)
bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1.0)
for v in bm.verts:
    v.co = Vector((v.co.x * 1.75, v.co.y * 1.0, v.co.z * 1.0))
bmesh.ops.triangulate(bm, faces=bm.faces[:])
bm.verts.ensure_lookup_table()
env = {'p': pack([v.co for v in bm.verts]), 'i': indices(bm)}
bm.free()

# un tilacoide: cilindro unidad (eje Z de Blender = eje Y de three.js)
bm = bmesh.new()
bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=1.0, radius2=1.0, depth=1.0)
bmesh.ops.triangulate(bm, faces=bm.faces[:])
bm.verts.ensure_lookup_table()
disco = {'p': pack([v.co for v in bm.verts]), 'i': indices(bm)}
bm.free()

# granas: pilas de discos dentro del elipsoide (x, y(arriba), z, número de discos)
granas = []
intentos = 0
while len(granas) < 9 and intentos < 4000:
    intentos += 1
    x, y, z = random.uniform(-1.2, 1.2), random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5)
    n = random.randint(5, 9)
    if (x / 1.5) ** 2 + (y / 0.78) ** 2 + (z / 0.78) ** 2 > 0.9:
        continue
    if any((x - g[0]) ** 2 + (z - g[2]) ** 2 < 0.34 for g in granas):
        continue
    granas.append([round(x, 3), round(y, 3), round(z, 3), n])
granas.sort(key=lambda g: g[0])

# tubos entre granas vecinas (tilacoides del estroma), en coordenadas de three.js pasadas a Blender
bm = bmesh.new()
def tubo(a, b, r):
    d = b - a
    L = d.length
    rot = Vector((0, 0, 1)).rotation_difference(d.normalized()).to_matrix().to_4x4()
    m = Matrix.Translation((a + b) / 2) @ rot
    bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=r, radius2=r, depth=L, matrix=m)
def ablender(g):
    return Vector((g[0], -g[2], g[1]))
for i in range(len(granas) - 1):
    tubo(ablender(granas[i]), ablender(granas[i + 1]), 0.018)
for i in range(0, len(granas) - 2, 2):
    tubo(ablender(granas[i]), ablender(granas[i + 2]), 0.014)
bmesh.ops.triangulate(bm, faces=bm.faces[:])
bm.verts.ensure_lookup_table()
lam = {'p': pack([v.co for v in bm.verts]), 'i': indices(bm)}
bm.free()

datos = {'env': env, 'disco': disco, 'lam': lam, 'grana': granas, 'esc': ESC}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/fotosintesis.py (Blender). No editar a mano. */\nwindow.FOTOSINTESIS3D_DATOS=' + json.dumps(datos) + ';\n')
print('fotosintesis3d: %d granas -> %s' % (len(granas), SALIDA))
