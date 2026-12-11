"""Glóbulo rojo en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/globulo.py -- globulo3d-datos.js
Se construye UNA malla (esfera UV de 64 x 32, triangulada) y se le dan tres formas con los mismos vértices,
para que three.js pueda pasar de una a otra suavemente:
  normal      disco bicóncavo (ecuación de Evans y Fung, con el radio = 1)
  hinchado    medio hipotónico: el agua entra y la célula se vuelve casi una esfera
  crenado     medio hipertónico: el agua sale y la célula se encoge y se arruga (equinocito)
Las proporciones son didácticas, no a escala real de volumen."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'globulo3d-datos.js'
ESC = 20000.0          # los vértices se guardan como enteros de 16 bits: valor / 20000

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=32, radius=1.0)
bmesh.ops.triangulate(bm, faces=bm.faces[:])
bm.verts.ensure_lookup_table()
dirs = [v.co.normalized() for v in bm.verts]

C0, C2, C4 = 0.207161, 2.002558, -1.122762

def normal(d):
    rho = math.sqrt(d.x * d.x + d.y * d.y)             # 0 en el eje, 1 en el borde
    z = 0.5 * math.sqrt(max(0.0, 1 - rho * rho)) * (C0 + C2 * rho ** 2 + C4 * rho ** 4)
    z = math.copysign(z, d.z) if abs(d.z) > 1e-6 else 0.0
    return Vector((d.x, d.y, z))

def hinchado(d):
    return Vector((d.x * 0.80, d.y * 0.80, d.z * 0.72))

def crenado(d):
    p = normal(d) * 0.80
    b = (math.sin(7.0 * d.x + 1.3) + math.sin(7.0 * d.y + 0.4) + math.sin(7.0 * d.z + 2.1)) / 3.0
    espina = max(0.0, b) ** 2.2                         # solo salen los «picos»
    n = Vector((d.x, d.y, d.z * 1.6)).normalized()
    return p + n * (0.20 * espina)

formas = {'normal': [normal(d) for d in dirs], 'hinchado': [hinchado(d) for d in dirs], 'crenado': [crenado(d) for d in dirs]}

def pack(pts):
    out = bytearray()
    for p in pts:
        for k in (p.x, p.y, p.z):
            out += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    return base64.b64encode(bytes(out)).decode()

idx = bytearray()
for f in bm.faces:
    for v in f.verts:
        idx += struct.pack('<H', v.index)
datos = {k: pack(v) for k, v in formas.items()}
datos['i'] = base64.b64encode(bytes(idx)).decode()
datos['n'] = len(dirs)
datos['esc'] = ESC
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/globulo.py (Blender). No editar a mano. */\nwindow.GLOBULO3D_DATOS=' + json.dumps(datos) + ';\n')
print('globulo3d: %d vértices, %d triángulos -> %s' % (len(dirs), len(bm.faces), SALIDA))
