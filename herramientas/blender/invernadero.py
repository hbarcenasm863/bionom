"""Tierra y atmósfera en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/invernadero.py -- invernadero3d-datos.js
Se generan dos mallas:
  tierra      esfera UV de 64 x 32 con continentes estilizados (manchas suaves, no a escala real).
              Cada vértice guarda su altura (tierra un poco más alta que el mar) y una marca 0/1 de «es tierra».
  atmosfera   esfera UV más sencilla, un poco más grande, que three.js dibuja semitransparente.
Las posiciones se guardan como enteros de 16 bits (valor / ESC)."""
import bpy, bmesh, math, struct, base64, json, sys

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'invernadero3d-datos.js'
ESC = 20000.0

bpy.ops.wm.read_factory_settings(use_empty=True)

# continentes estilizados: (latitud, longitud, radio angular en grados, peso)
MANCHAS = [(48, -100, 24, 1.0), (62, -105, 16, .9), (-12, -58, 21, 1.0), (-30, -66, 8, .8),
           (50, 15, 17, .9), (60, 80, 30, 1.0), (30, 90, 24, 1.0), (5, 20, 21, 1.0), (-18, 25, 13, .9),
           (-25, 134, 15, 1.0), (-82, 0, 18, 1.0), (72, -40, 9, .9), (-80, 120, 22, 1.0), (22, 45, 12, .9)]

def dir_ll(lat, lon):
    la, lo = math.radians(lat), math.radians(lon)
    return (math.cos(la) * math.sin(lo), math.sin(la), math.cos(la) * math.cos(lo))

def campo(d):
    s = 0.0
    for la, lo, r, w in MANCHAS:
        c = dir_ll(la, lo)
        ang = math.degrees(math.acos(max(-1.0, min(1.0, d[0]*c[0] + d[1]*c[1] + d[2]*c[2]))))
        s += w * math.exp(-(ang / r) ** 2)
    # borde irregular
    s += 0.10 * math.sin(9*d[0] + 2) * math.sin(8*d[1] + 1) * math.sin(7*d[2])
    return s

def esfera(u, v, radio):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=radio)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table()
    return bm

def q16(vals):
    out = bytearray()
    for k in vals:
        out += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    return base64.b64encode(bytes(out)).decode()

def indices(bm):
    out = bytearray()
    for f in bm.faces:
        for vv in f.verts:
            out += struct.pack('<H', vv.index)
    return base64.b64encode(bytes(out)).decode()

# la UV sphere de Blender tiene el eje en Z: se pasa a Y arriba (x, z, -y)
def a_y(co):
    n = co.normalized()
    return (n.x, n.z, -n.y)

T = esfera(64, 32, 1.0)
pos, tierra = [], bytearray()
for vv in T.verts:
    d = a_y(vv.co)
    es = campo(d) > 0.52
    r = 1.0 + (0.035 if es else 0.0)
    pos += [d[0]*r, d[1]*r, d[2]*r]
    tierra.append(1 if es else 0)
A = esfera(40, 20, 1.0)
apos = []
for vv in A.verts:
    d = a_y(vv.co); apos += [d[0], d[1], d[2]]

datos = {'t': q16(pos), 'ti': indices(T), 'tm': base64.b64encode(bytes(tierra)).decode(),
         'a': q16(apos), 'ai': indices(A), 'esc': ESC}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/invernadero.py (Blender). No editar a mano. */\nwindow.INVERNADERO3D_DATOS=' + json.dumps(datos) + ';\n')
print('invernadero3d: tierra %d vértices, atmósfera %d -> %s' % (len(T.verts), len(A.verts), SALIDA))
