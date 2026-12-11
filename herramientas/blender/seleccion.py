"""Polilla del abedul y tronco de abedul para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/seleccion.py -- seleccion3d-datos.js
Partes que se exportan (vértices como enteros de 16 bits: valor / ESC; índices de 16 bits; «a» = 1 byte por vértice):
  alas      cuatro alas abiertas (dos delanteras y dos traseras), en el plano XY con las puntas un poco levantadas.
            «a» = moteado (0 a 255) para que three.js pinte las motas con los colores de la polilla clara o la oscura.
  cuerpo    cabeza, tórax y abdomen.
  antenas   dos antenas delgadas.
  tronco    cilindro de corteza de abedul (radio 1, altura 4,4 sobre el eje Y) con surcos; «a» = corteza (0 a 255):
            valores altos = lenticelas (las rayitas oscuras del abedul).
La polilla mira hacia +Y y su espalda hacia +Z. Las proporciones son didácticas."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'seleccion3d-datos.js'
ESC = 10000.0
bpy.ops.wm.read_factory_settings(use_empty=True)

def b64(b): return base64.b64encode(bytes(b)).decode()

def empaquetar(verts, tris, attr=None):
    pos = bytearray()
    for v in verts:
        for k in v:
            pos += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    idx = bytearray()
    for t in tris:
        for i in t:
            idx += struct.pack('<H', i)
    d = {'p': b64(pos), 'i': b64(idx), 'n': len(verts)}
    if attr is not None:
        d['a'] = b64(bytes(max(0, min(255, int(a))) for a in attr))
    return d

def desde_bmesh(bm):
    bm.verts.ensure_lookup_table()
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    verts = [tuple(v.co) for v in bm.verts]
    tris = [[v.index for v in f.verts] for f in bm.faces]
    return verts, tris

def hash2(x, y):
    s = math.sin(x * 127.1 + y * 311.7) * 43758.5453
    return s - math.floor(s)

# ── alas ──────────────────────────────────────────────────────────────
def ala(cx, cy, rx, ry, giro, lado, n=28):
    """Abanico triangular: vértice 0 = raíz del ala (pegada al cuerpo)."""
    verts, tris, attr = [], [], []
    raiz = (lado * 0.07, cy - ry * 0.2, 0.0)
    verts.append(raiz); attr.append(120)
    c, s = math.cos(giro), math.sin(giro)
    for k in range(n):
        a = 2 * math.pi * k / n
        ex, ey = rx * math.cos(a), ry * math.sin(a)
        x = cx + ex * c - ey * s
        y = cy + ex * s + ey * c
        # el ala se curva un poco hacia arriba y hacia atrás en la punta
        z = 0.07 * abs(x) ** 1.2
        verts.append((lado * x, y, z))
        m = hash2(round(x * 9), round(y * 9))
        banda = 0.5 + 0.5 * math.sin(x * 14 + y * 6)
        attr.append(60 + 160 * (0.55 * m + 0.45 * banda))
    for k in range(n):
        tris.append([0, 1 + k, 1 + (k + 1) % n])
    return verts, tris, attr

V, T, A = [], [], []
for lado in (1, -1):
    for (cx, cy, rx, ry, g) in ((0.56, 0.12, 0.52, 0.30, -0.35), (0.42, -0.40, 0.36, 0.25, 0.25)):
        v, t, a = ala(cx, cy, rx, ry, g, lado)
        base = len(V)
        V += v; A += a; T += [[i + base for i in tr] if lado > 0 else [i + base for i in reversed(tr)] for tr in t]
alas = empaquetar(V, T, A)

# ── cuerpo ────────────────────────────────────────────────────────────
bm = bmesh.new()
def elipsoide(c, esc, seg=14):
    r = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg // 2), radius=1.0)
    vs = r['verts']
    bmesh.ops.scale(bm, vec=Vector(esc), verts=vs)
    bmesh.ops.translate(bm, vec=Vector(c), verts=vs)
elipsoide((0, 0.12, 0.04), (0.11, 0.16, 0.10))
elipsoide((0, -0.26, 0.02), (0.085, 0.32, 0.08))
elipsoide((0, 0.31, 0.05), (0.07, 0.07, 0.065))
cuerpo = empaquetar(*desde_bmesh(bm)); bm.free()

# ── antenas (tubos de 4 lados) ───────────────────────────────────────
V, T = [], []
for lado in (1, -1):
    ruta = [(lado * 0.03, 0.34, 0.07), (lado * 0.12, 0.52, 0.13), (lado * 0.26, 0.66, 0.15), (lado * 0.42, 0.72, 0.12)]
    base = len(V)
    for j, p in enumerate(ruta):
        r = 0.016 * (1 - j / 5)
        for (dx, dz) in ((r, 0), (0, r), (-r, 0), (0, -r)):
            V.append((p[0] + dx, p[1], p[2] + dz))
    for j in range(len(ruta) - 1):
        for k in range(4):
            a = base + j * 4 + k; b = base + j * 4 + (k + 1) % 4
            c = a + 4; d = b + 4
            T += [[a, b, c], [b, d, c]]
antenas = empaquetar(V, T)

# ── tronco de abedul ─────────────────────────────────────────────────
NT, NH, H = 64, 48, 4.4
V, A, T = [], [], []
for j in range(NH + 1):
    y = -H / 2 + H * j / NH
    for k in range(NT):
        th = 2 * math.pi * k / NT
        surco = (math.sin(5 * th + 1.3 * math.sin(0.9 * y)) + 0.6 * math.sin(11 * th + 2 * y) + 0.4 * math.sin(3 * th - 1.1 * y)) / 2.0
        r = 1.0 + 0.030 * surco + 0.012 * math.sin(2.3 * y + th)
        dash = (math.sin(9 * th + 2.0 * math.sin(1.7 * y)) > 0.35) and ((y * 3.1 + math.sin(3 * th)) % 1.0 < 0.2)
        V.append((r * math.sin(th), y, r * math.cos(th)))
        A.append(235 if dash else 70 + 40 * surco + 40 * hash2(k, j))
for j in range(NH):
    for k in range(NT):
        a = j * NT + k; b = j * NT + (k + 1) % NT; c = a + NT; d = b + NT
        T += [[a, c, b], [b, c, d]]
for fila, sentido in ((NH, 1), (0, -1)):                      # tapas (madera cortada)
    centro = len(V); V.append((0, (-H / 2 + H * fila / NH), 0)); A.append(20)
    for k in range(NT):
        a = fila * NT + k; b = fila * NT + (k + 1) % NT
        T.append([centro, b, a] if sentido > 0 else [centro, a, b])
tronco = empaquetar(V, T, A)

datos = {'esc': ESC, 'alas': alas, 'cuerpo': cuerpo, 'antenas': antenas, 'tronco': tronco}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/seleccion.py (Blender). No editar a mano. */\nwindow.SELECCION3D_DATOS=' + json.dumps(datos) + ';\n')
print('seleccion3d: alas %d, cuerpo %d, antenas %d, tronco %d vértices -> %s' % (alas['n'], cuerpo['n'], antenas['n'], tronco['n'], SALIDA))
