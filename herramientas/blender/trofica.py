"""Red trófica y pirámide de energía en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/trofica.py -- trofica3d-datos.js
Piezas simples y reconocibles, hechas con figuras geométricas (esferas, conos, cilindros):
  pasto, saltamontes (consumidor primario), rana (secundario), serpiente (terciario)  y  cuatro capas de terreno.
Cada pieza se guarda como una malla sin índices (triángulos sueltos) con un color por vértice:
  p = posiciones (enteros de 16 bits / ESC),  c = colores (3 bytes por vértice).
Los animales miran hacia +X; el eje vertical se pasa de Z (Blender) a Y (three.js) al guardar."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector, Matrix, Euler

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'trofica3d-datos.js'
ESC = 10000.0
bpy.ops.wm.read_factory_settings(use_empty=True)

def hexa(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

class Pieza:
    def __init__(self): self.p = []; self.c = []
    def _poner(self, bm, M, color, top=None):
        bmesh.ops.transform(bm, matrix=M, verts=bm.verts)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        bm.normal_update()
        for f in bm.faces:
            col = hexa(top if (top and f.normal.z > 0.5) else color)
            for v in f.verts:
                self.p.append(v.co.copy()); self.c.append(col)
        bm.free()
    def _M(self, loc, esc, rot):
        e = Euler([math.radians(a) for a in rot], 'XYZ')
        return Matrix.Translation(loc) @ e.to_matrix().to_4x4() @ Matrix.Diagonal((esc[0], esc[1], esc[2], 1.0))
    def esfera(self, loc, esc, color, rot=(0, 0, 0)):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=7, radius=1.0)
        self._poner(bm, self._M(loc, esc, rot), color)
    def cono(self, loc, r1, r2, alto, color, rot=(0, 0, 0), seg=8, top=None):
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=alto)
        self._poner(bm, self._M(loc, (1, 1, 1), rot), color, top)
    def caja(self, loc, esc, color, rot=(0, 0, 0)):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
        self._poner(bm, self._M(loc, esc, rot), color)
    def empaquetar(self):
        P = bytearray(); C = bytearray()
        for v, c in zip(self.p, self.c):
            # Blender (x, y, z) -> three.js (x, z, -y)
            for k in (v.x, v.z, -v.y):
                P += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
            C += bytes(c)
        return {'p': base64.b64encode(bytes(P)).decode(), 'c': base64.b64encode(bytes(C)).decode(), 'n': len(self.p)}

# ── pasto: siete hojas de distintos verdes ──
pasto = Pieza()
for i, (x, y, h, ix, iy, col) in enumerate([(0, 0, .9, 0, 0, '#3f9a3a'), (.12, .05, .7, 12, 8, '#56b04a'), (-.12, .06, .75, -14, 6, '#2f8530'),
        (.05, -.13, .65, 6, -16, '#6cc25a'), (-.07, -.1, .8, -8, -12, '#3f9a3a'), (.2, -.04, .5, 22, 0, '#56b04a'), (-.2, 0, .55, -22, 2, '#2f8530')]):
    pasto.cono((x, y, h / 2), .06, 0.0, h, col, rot=(iy, -ix, 0), seg=5)

# ── saltamontes (consumidor primario) ──
sal = Pieza(); V = '#8bd13c'; VO = '#4f8f1f'
sal.esfera((0, 0, .26), (.50, .13, .13), V)
sal.esfera((.46, 0, .33), (.16, .12, .12), V)
sal.esfera((.56, .07, .38), (.045, .045, .045), '#101820'); sal.esfera((.56, -.07, .38), (.045, .045, .045), '#101820')
sal.caja((-.05, 0, .36), (.62, .22, .015), VO, rot=(0, -6, 0))
sal.cono((.62, .05, .52), .012, .0, .35, '#2f5d12', rot=(0, 60, 20), seg=4); sal.cono((.62, -.05, .52), .012, .0, .35, '#2f5d12', rot=(0, 60, -20), seg=4)
for s in (1, -1):
    sal.caja((-.12, s * .15, .26), (.42, .035, .035), VO, rot=(0, 35, s * 10))      # pata trasera grande
    sal.caja((-.34, s * .17, .12), (.04, .035, .26), VO, rot=(0, 0, 0))
    sal.caja((.15, s * .13, .15), (.03, .03, .2), VO, rot=(0, 15, 0))
    sal.caja((.32, s * .13, .15), (.03, .03, .2), VO, rot=(0, -15, 0))

# ── rana (consumidor secundario) ──
ra = Pieza(); G = '#2fae6b'; GV = '#1c7a49'
ra.esfera((0, 0, .26), (.38, .30, .23), G)
ra.esfera((0, 0, .15), (.30, .24, .12), '#d6f2a0')
ra.esfera((.30, 0, .33), (.22, .26, .15), G)
for s in (1, -1):
    ra.esfera((.34, s * .13, .5), (.09, .09, .09), '#ffd23f'); ra.esfera((.40, s * .13, .52), (.04, .04, .05), '#101820')
    ra.esfera((-.22, s * .32, .13), (.24, .09, .12), GV)
    ra.caja((-.38, s * .38, .06), (.28, .06, .04), GV, rot=(0, 0, s * 25))
    ra.caja((.28, s * .24, .1), (.06, .06, .22), GV); ra.esfera((.34, s * .27, .03), (.1, .06, .03), GV)
ra.esfera((.5, 0, .3), (.03, .1, .02), '#7a2a2a')

# ── serpiente (consumidor terciario: come ranas y otros animales pequeños) ──
ja = Pieza(); BA = '#8a6d2f'; BB = '#d1ab4e'; OS = '#2a1a0a'
N = 22
for i in range(N):
    t = i / (N - 1.0)                                   # 0 = cola, 1 = cuello
    x = -1.05 + 2.1 * t; y = 0.30 * math.sin(t * 2 * math.pi * 1.5)
    r = 0.06 + 0.075 * math.sin(math.pi * min(1.0, t * 1.15)) ** 0.7 if t < 0.97 else 0.1
    ja.esfera((x, y, r), (r * 1.5, r * 1.15, r * 1.0), BB if i % 3 == 0 else BA)
    if i % 3 == 1: ja.esfera((x, y, r * 1.45), (r * .9, r * .7, r * .3), OS)    # manchas oscuras del lomo
ja.esfera((1.2, 0.30 * math.sin(2 * math.pi * 1.5), .13), (.2, .14, .1), BA)        # cabeza
for s_ in (1, -1):
    ja.esfera((1.27, s_ * .08 + 0.30 * math.sin(2 * math.pi * 1.5), .2), (.04, .035, .04), '#ffd23f')
    ja.esfera((1.29, s_ * .08 + 0.30 * math.sin(2 * math.pi * 1.5), .21), (.02, .02, .025), '#101820')
ja.caja((1.45, 0.30 * math.sin(2 * math.pi * 1.5), .11), (.22, .015, .01), '#d62828')   # lengua

# ── capas de terreno (cuatro niveles de la pirámide) ──
RAD = [3.3, 2.45, 1.6, .95]; ALTO = .32
TOPS = ['#58b04a', '#78c25a', '#98d06a', '#b7de7e']
capas = []
for k in range(4):
    c = Pieza(); c.cono((0, 0, ALTO / 2), RAD[k], RAD[k] * .985, ALTO, '#6b4a2d', seg=40, top=TOPS[k]); capas.append(c)

datos = {'pasto': pasto.empaquetar(), 'saltamontes': sal.empaquetar(), 'rana': ra.empaquetar(), 'serpiente': ja.empaquetar(),
         'capas': [c.empaquetar() for c in capas], 'esc': ESC, 'radios': RAD, 'alto': ALTO}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/trofica.py (Blender). No editar a mano. */\nwindow.TROFICA3D_DATOS=' + json.dumps(datos) + ';\n')
print('trofica3d -> %s (%d bytes)' % (SALIDA, len(json.dumps(datos))))
