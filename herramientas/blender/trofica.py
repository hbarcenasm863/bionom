"""Red trófica y pirámide de energía en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/trofica.py -- trofica3d-datos.js
Piezas simples y reconocibles, hechas con figuras geométricas (esferas, conos, cilindros):
  pasto, saltamontes (consumidor primario), rana (secundario), jaguar (terciario)  y  cuatro capas de terreno.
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

# ── jaguar (consumidor terciario, depredador tope) ──
ja = Pieza(); AM = '#e0a02c'; OS = '#2a1a0a'
ja.esfera((0, 0, .66), (.78, .28, .30), AM)
ja.esfera((.5, 0, .72), (.35, .30, .32), AM)
ja.esfera((.9, 0, .86), (.26, .25, .24), AM)
ja.esfera((1.12, 0, .8), (.13, .14, .1), '#f4d9a0')
ja.esfera((1.24, 0, .83), (.04, .06, .04), '#101820')
for s in (1, -1):
    ja.esfera((1.04, s * .12, .94), (.04, .04, .04), '#101820')
    ja.esfera((.84, s * .17, 1.07), (.08, .06, .09), AM); ja.esfera((.84, s * .17, 1.07), (.04, .03, .05), OS)
    for x in (.5, -.5):
        ja.cono((x, s * .18, .3), .1, .08, .6, AM, seg=6); ja.esfera((x + .04, s * .18, .02), (.15, .1, .06), '#c98a22')
for i, (x, y, z) in enumerate([(.3, .27, .8), (0, .28, .8), (-.3, .27, .76), (.15, .27, .6), (-.15, .28, .58), (-.45, .24, .66), (.45, .27, .62), (.6, .2, .95),
                              (.15, 0, .96), (-.2, 0, .93), (-.5, 0, .85), (.5, .0, 1.0)]):
    for s in (1, -1):
        if abs(y) < .1 and s < 0: continue
        ja.esfera((x, s * y, z), (.07, .04, .07), OS)
for i, (x, z, r) in enumerate([(-.8, .75, .07), (-1.0, .92, .065), (-1.15, 1.12, .06), (-1.2, 1.32, .055)]):
    ja.esfera((x, 0, z), (r, r, r * 1.3), AM if i < 3 else OS)

# ── capas de terreno (cuatro niveles de la pirámide) ──
RAD = [3.3, 2.45, 1.6, .95]; ALTO = .32
TOPS = ['#58b04a', '#78c25a', '#98d06a', '#b7de7e']
capas = []
for k in range(4):
    c = Pieza(); c.cono((0, 0, ALTO / 2), RAD[k], RAD[k] * .985, ALTO, '#6b4a2d', seg=40, top=TOPS[k]); capas.append(c)

datos = {'pasto': pasto.empaquetar(), 'saltamontes': sal.empaquetar(), 'rana': ra.empaquetar(), 'jaguar': ja.empaquetar(),
         'capas': [c.empaquetar() for c in capas], 'esc': ESC, 'radios': RAD, 'alto': ALTO}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/trofica.py (Blender). No editar a mano. */\nwindow.TROFICA3D_DATOS=' + json.dumps(datos) + ';\n')
print('trofica3d -> %s (%d bytes)' % (SALIDA, len(json.dumps(datos))))
