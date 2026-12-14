"""Torso humano por sistemas en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/torso.py -- torso3d-datos.js
Unidades: centímetros. Vista frontal (como en un libro): +x es el lado IZQUIERDO del paciente (a la derecha de quien mira),
+y arriba, +z hacia delante (hacia quien mira). El origen está en el apéndice xifoides (nivel de T9).
Lateralidad: hígado, vesícula, pulmón de 3 lóbulos, riñón derecho (más bajo), vena cava inferior y ciego a la DERECHA del paciente (-x);
estómago, bazo, pulmón de 2 lóbulos, ápice del corazón, arco aórtico descendente y colon descendente a la IZQUIERDA (+x).
Cada pieza es una malla propia con la clave del órgano al que pertenece ('o'); el estilo, los nombres, las funciones y los colores
de cada órgano viven en torso3d.js. Proporciones didácticas, no a escala clínica. Los órganos reproductores son un esquema escolar
discreto (los femeninos y los masculinos se muestran juntos); la piel es una silueta lisa."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'torso3d-datos.js'
ESC = 300.0                          # vértices como enteros de 16 bits: valor / 300 (rango ±109 cm)
bpy.ops.wm.read_factory_settings(use_empty=True)

def V(*a): return Vector(a)

# ───────────────────────── utilidades de malla (listas de vértices y triángulos) ─────────────────────────
def ext(bm):
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.index_update()
    v = [Vector(p.co) for p in bm.verts]
    f = [tuple(q.index for q in c.verts) for c in bm.faces]
    bm.free()
    return v, f

def elip(c, r, seg=20, rings=12, loc=None, post=None):
    """Elipsoide con los polos en el eje y. loc(p) retoca el punto de la esfera unidad; post(w) retoca el punto ya ubicado."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0)
    for q in bm.verts:
        p = Vector((q.co.x, q.co.z, -q.co.y))            # giro de -90° en x: polos arriba y abajo
        if loc: p = loc(p)
        w = V(c[0] + p.x * r[0], c[1] + p.y * r[1], c[2] + p.z * r[2])
        if post: w = post(w)
        q.co = w
    return ext(bm)

def catmull(pts, rad, n):
    P = [pts[0]] + list(pts) + [pts[-1]]
    R = [rad[0]] + list(rad) + [rad[-1]]
    out, ro = [], []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for j in range(n):
            t = j / n; t2 = t * t; t3 = t2 * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
            ro.append(R[i] + (R[i + 1] - R[i]) * t)
    out.append(pts[-1]); ro.append(rad[-1])
    return out, ro

def anillos(rings, cap_ini=True, cap_fin=True):
    """Une anillos consecutivos (cada uno en sentido antihorario visto desde la dirección de avance)."""
    v, f = [], []
    idx = []
    for ring in rings:
        idx.append(list(range(len(v), len(v) + len(ring)))); v.extend(ring)
    L = len(rings[0])
    for i in range(len(rings) - 1):
        for k in range(L):
            a, b = idx[i][k], idx[i][(k + 1) % L]
            c, d = idx[i + 1][(k + 1) % L], idx[i + 1][k]
            f.append((a, b, c)); f.append((a, c, d))
    def tapa(ring, ids, fin):
        cen = sum(ring, Vector()) / len(ring); ci = len(v); v.append(cen)
        for k in range(L):
            a, b = ids[k], ids[(k + 1) % L]
            f.append((ci, a, b) if fin else (ci, b, a))
    if cap_ini: tapa(rings[0], idx[0], False)
    if cap_fin: tapa(rings[-1], idx[-1], True)
    return v, f

def tubo(pts, radios, lados=8, n=4, caps=True):
    pts = [Vector(p) for p in pts]
    if not isinstance(radios, (list, tuple)): radios = [radios] * len(pts)
    c, ro = catmull(pts, radios, n)
    rings = []
    u = None
    for i, p in enumerate(c):
        t = (c[min(i + 1, len(c) - 1)] - c[max(i - 1, 0)]); t.normalize()
        if u is None:
            a = V(0, 0, 1) if abs(t.z) < 0.9 else V(1, 0, 0)
            u = t.cross(a); u.normalize()
        else:
            u = u - t * u.dot(t); u.normalize()
        w = t.cross(u)
        rings.append([p + (u * math.cos(2 * math.pi * k / lados) + w * math.sin(2 * math.pi * k / lados)) * ro[i] for k in range(lados)])
    return anillos(rings, caps, caps)

def interp(tabla, y):
    """Interpolación lineal de una tabla [(y, valor)] ordenada de mayor a menor y."""
    if y >= tabla[0][0]: return tabla[0][1]
    for (y0, a), (y1, b) in zip(tabla, tabla[1:]):
        if y1 <= y <= y0: return a + (b - a) * (y0 - y) / (y0 - y1)
    return tabla[-1][1]

# curva de la columna (z del centro de los cuerpos vertebrales según la altura): lordosis cervical, cifosis torácica, lordosis lumbar, sacro
ZSP = [(26.5, -3.4), (19.9, -3.6), (17.6, -4.6), (4.4, -6.8), (-6.6, -6.3), (-9.4, -5.7), (-21.4, -4.3), (-24.0, -4.5), (-36.0, -6.7), (-40.0, -7.2)]
def zsp(y): return interp(ZSP, y)

def rotz(w, g, c=Vector((0, 0, 0))):
    a = math.radians(g); d = w - c
    return V(c.x + d.x * math.cos(a) - d.y * math.sin(a), c.y + d.x * math.sin(a) + d.y * math.cos(a), w.z)
def roty(w, g, c=Vector((0, 0, 0))):
    a = math.radians(g); d = w - c
    return V(c.x + d.x * math.cos(a) + d.z * math.sin(a), w.y, c.z - d.x * math.sin(a) + d.z * math.cos(a))

# diafragma: cúpula más alta a la derecha; los pulmones se apoyan encima y el hígado debajo
def bulto(x): return 1.2 * (1 - math.tanh(x / 5.0))
def domo_y(x, z):
    t = 1 - (x / 14.6) ** 2 - (z / 9.0) ** 2
    return -12.0 + (12.0 * math.sqrt(t) if t > 0 else 0.0) + bulto(x)

partes = {}
def agrega(clave, organo, mal, grupo=None, tono=0.0):
    v, f = mal
    pos = bytearray()
    for p in v:
        for k in (p.x, p.y, p.z):
            pos += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    idx = bytearray()
    for tri in f:
        for i in tri: idx += struct.pack('<H', i)
    d = {'o': organo, 'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode()}
    if grupo: d['g'] = grupo
    if tono: d['t'] = tono
    partes[clave] = d

def une(*mallas):
    v, f = [], []
    for (a, b) in mallas:
        o = len(v); v.extend(a); f.extend([tuple(i + o for i in t) for t in b])
    return v, f

# ───────────────────────── piel: silueta lisa de cabeza, cuello, torso y arranque de los brazos ─────────────────────────
SECC = [  # y, medio ancho, fondo delante, fondo detrás, centro z
    (-52, 8.0, 6.3, 6.8, 0), (-49, 12.6, 8.8, 9.0, 0), (-44, 15.2, 9.5, 10.0, 0), (-36, 16.4, 10.0, 10.4, 0), (-26, 15.2, 10.0, 9.5, 0),
    (-16, 14.8, 9.8, 8.6, 0), (-8, 15.6, 9.8, 8.8, 0), (0, 17.0, 10.2, 9.0, 0), (8, 18.6, 10.2, 9.4, 0), (13.5, 19.0, 8.8, 9.2, 0),
    (16, 15.5, 7.4, 8.0, 0), (17.2, 10.0, 6.4, 6.6, 0), (18.5, 6.3, 5.6, 5.9, -0.5), (22, 5.5, 5.1, 5.2, -0.6), (28, 5.4, 5.0, 5.0, -0.5)]
def piel():
    ys = []
    for (a, b) in zip(SECC, SECC[1:]):
        for j in range(3): ys.append(a[0] + (b[0] - a[0]) * j / 3.0)
    ys.append(SECC[-1][0])
    N = 28
    rings = []
    for y in ys:
        # interpolación suave (Catmull) de los parámetros entre secciones
        hw, zf, zb, zc = None, None, None, None
        i = max(0, min(len(SECC) - 2, max(k for k in range(len(SECC) - 1) if SECC[k][0] <= y + 1e-9)))
        P = lambda k: SECC[max(0, min(len(SECC) - 1, k))]
        t = (y - SECC[i][0]) / (SECC[i + 1][0] - SECC[i][0]) if SECC[i + 1][0] != SECC[i][0] else 0
        def cr(col):
            p0, p1, p2, p3 = P(i - 1)[col], P(i)[col], P(i + 1)[col], P(i + 2)[col]
            return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)
        hw, zf, zb, zc = cr(1), cr(2), cr(3), cr(4)
        ring = []
        for k in range(N):
            a = 2 * math.pi * k / N
            ca, sa = math.cos(a), math.sin(a)
            ex = 2.0 / 2.7
            x = hw * math.copysign(abs(ca) ** ex, ca)
            zz = math.copysign(abs(sa) ** ex, sa)
            z = zc - (zb if zz > 0 else zf) * zz           # θ crece de +x hacia atrás: sentido antihorario visto desde arriba
            ring.append(V(x, y, z))
        rings.append(ring)
    return anillos(rings, True, False)

agrega('piel_torso', 'piel', piel(), 'piel')
def hombro(s):
    return tubo([V(s * 17.0, 14.8, -0.4), V(s * 20.6, 9.0, -0.8), V(s * 22.6, -2.0, -0.4), V(s * 23.4, -14.0, 0.6), V(s * 23.8, -26.0, 1.6)],
                [4.9, 4.7, 4.1, 3.6, 3.2], 14, 3)
agrega('piel_brazo_d', 'piel', hombro(-1), 'piel'); agrega('piel_brazo_i', 'piel', hombro(1), 'piel')
def cabeza():
    def mand(p):                                        # mandíbula más angosta hacia abajo
        if p.y < 0:
            f = 1 - 0.30 * (-p.y) ** 1.5
            return V(p.x * f, p.y, p.z * (0.9 + 0.1 * f))
        return p
    return une(elip((0, 38.0, 0.4), (9.6, 12.2, 10.6), 26, 16, loc=mand), elip((0, 35.6, 10.6), (1.1, 2.1, 1.7), 10, 7))   # la nariz marca el frente
agrega('piel_cabeza', 'piel', cabeza(), 'piel')

# ───────────────────────── esquelético ─────────────────────────
agrega('craneo', 'craneo', une(elip((0, 38.2, 0.2), (8.4, 10.2, 9.3), 26, 16), elip((0, 31.8, 4.6), (5.2, 3.5, 4.2), 14, 8)))
def mandibula():
    return une(tubo([V(-7.4, 33.0, -0.6), V(-6.2, 28.8, 1.8), V(-3.4, 26.6, 7.0), V(0, 26.2, 8.6), V(3.4, 26.6, 7.0), V(6.2, 28.8, 1.8), V(7.4, 33.0, -0.6)], 0.9, 6, 3))
agrega('mandibula', 'craneo', mandibula())

def vertebra(y, rx, ry, rz, proceso=True):
    z = zsp(y)
    m = elip((0, y, z), (rx, ry, rz), 10, 6)
    if proceso: m = une(m, elip((0, y - 0.3, z - rz - 1.4), (0.55, ry * 1.0, 1.7), 6, 4))
    return m
col = []
for i in range(7): col.append(vertebra(26.5 - 1.1 * i, 1.6, 0.52, 1.4))                      # cervicales
for i in range(12): col.append(vertebra(17.6 - 2.2 * i, 2.1, 0.95, 1.8))                    # torácicas
for i in range(5): col.append(vertebra(-9.4 - 3.0 * i, 2.7, 1.15, 2.1))                     # lumbares
for k, y in enumerate([-25.0, -27.6, -30.1, -32.4, -34.5]): col.append(vertebra(y, 3.8 - 0.4 * k, 1.1, 1.9 - 0.12 * k, False))   # sacro
for y in (-36.4, -37.8, -39.0): col.append(vertebra(y, 0.9, 0.6, 0.7, False))               # cóccix
agrega('columna', 'columna', une(*col))

def costillas():
    ms = []
    for i in range(1, 13):
        y0 = 17.6 - 2.2 * (i - 1)
        a = 8.0 + 8.2 * math.sin(math.pi * (i - 0.2) / 12.6)
        drop = 0.5 + 0.55 * i
        th1 = 0.9 * math.pi if i <= 10 else 0.58 * math.pi
        zc, b = -0.3, 8.0
        for s in (-1, 1):
            pts = [V(s * 2.2, y0, zsp(y0) + 0.2)]
            for k in range(6):
                th = 0.30 + (th1 - 0.30) * k / 5.0
                pts.append(V(s * a * math.sin(th), y0 - drop * (th - 0.30) / (th1 - 0.30) * 0.9 + 0.2, zc - b * math.cos(th)))
            if i <= 7:      # cartílago hasta el esternón
                pts.append(V(s * 1.9, pts[-1].y + 0.8 + 0.2 * i * 0.0, 8.6))
            ms.append(tubo(pts, 0.42 if i < 11 else 0.34, 5, 2))
    return une(*ms)
est = une(elip((0, 8.2, 9.0), (1.9, 8.0, 0.8), 10, 8), elip((0, -1.6, 8.8), (0.7, 1.6, 0.5), 6, 4))
agrega('costillas', 'costillas', une(costillas(), est))

def pelvis():
    ms = []
    for s in (-1, 1):
        ms.append(elip((s * 10.6, -27.0, -0.8), (6.3, 8.4, 1.9), 14, 8, post=lambda w, s=s: roty(rotz(w, -s * 14, V(s * 10.6, -27, 0)), s * 28, V(s * 10.6, -27, 0))))
        ms.append(elip((s * 9.4, -40.0, 0.4), (3.2, 4.6, 3.0), 10, 7))
        ms.append(tubo([V(s * 9.0, -42.0, 2.0), V(s * 6.4, -45.0, 5.0), V(s * 2.0, -45.4, 7.2), V(0, -45.2, 7.6)], 0.95, 6, 3))
    ms.append(tubo([V(-8.5, -22.0, -3.0), V(-6.5, -26.0, -5.5), V(-3.0, -30.0, -6.0)], 1.2, 6, 3, False))
    ms.append(tubo([V(8.5, -22.0, -3.0), V(6.5, -26.0, -5.5), V(3.0, -30.0, -6.0)], 1.2, 6, 3, False))
    return une(*ms)
agrega('pelvis', 'pelvis', pelvis())

def extremidades():
    ms = []
    for s in (-1, 1):
        ms.append(tubo([V(s * 1.6, 15.8, 7.2), V(s * 9.0, 17.0, 4.0), V(s * 18.0, 15.8, 0.6)], 0.7, 6, 3))                       # clavícula
        ms.append(elip((s * 10.5, 8.0, -8.5), (5.0, 6.6, 0.6), 10, 7, post=lambda w, s=s: rotz(w, -s * 8, V(s * 10.5, 8, 0))))  # escápula
        ms.append(elip((s * 19.2, 14.6, -0.4), (2.3, 2.3, 2.3), 8, 6))                                                          # cabeza del húmero
        ms.append(tubo([V(s * 19.4, 13.8, -0.5), V(s * 21.8, 3.0, -0.6), V(s * 23.2, -12.5, 0.6)], 1.1, 6, 3))
    return une(*ms)
agrega('extremidades', 'extremidades', extremidades())

# ───────────────────────── respiratorio ─────────────────────────
agrega('traquea', 'traquea', une(
    tubo([V(0, 22.5, 1.8), V(0, 17.0, 1.0), V(0, 11.5, -1.2)], 1.05, 10, 4),
    tubo([V(0, 11.5, -1.2), V(-1.8, 9.6, -1.5), V(-3.6, 7.6, -1.6)], [0.85, 0.7, 0.65], 8, 3),                       # bronquio derecho: corto y más vertical
    tubo([V(0, 11.5, -1.2), V(3.4, 10.0, -1.6), V(6.6, 8.6, -1.8)], [0.85, 0.7, 0.65], 8, 3),                         # bronquio izquierdo: más largo
    tubo([V(-3.6, 7.6, -1.6), V(-7.0, 11.8, -1.0), V(-8.0, 14.0, -0.8)], [0.5, 0.4, 0.3], 6, 3),
    tubo([V(-3.6, 7.6, -1.6), V(-6.8, 4.0, 0.3), V(-8.3, 1.6, 1.6)], [0.5, 0.4, 0.3], 6, 3),
    tubo([V(-3.6, 7.6, -1.6), V(-7.0, 2.0, -2.0), V(-8.6, -3.8, -2.4)], [0.5, 0.4, 0.3], 6, 3),
    tubo([V(6.6, 8.6, -1.8), V(8.2, 11.6, -0.8), V(8.4, 14.0, -0.6)], [0.5, 0.4, 0.3], 6, 3),
    tubo([V(6.6, 8.6, -1.8), V(8.6, 3.0, -2.0), V(9.4, -3.8, -2.5)], [0.5, 0.4, 0.3], 6, 3)))

def al_domo(w): return V(w.x, max(w.y, domo_y(w.x, w.z) - 0.1), w.z)
def apice(p):                                           # los pulmones se afinan hacia arriba (vértice) y son anchos en la base
    if p.y > 0:
        f = 1 - 0.34 * p.y ** 1.6
        return V(p.x * f, p.y, p.z * f)
    return p
def pul_der():
    ms = {}
    ms['sup'] = elip((-9.2, 7.6, -0.4), (4.9, 7.4, 5.6), 22, 14, loc=apice)
    ms['med'] = elip((-8.6, -0.2, 2.4), (4.5, 3.6, 3.3), 16, 10, post=al_domo)
    ms['inf'] = elip((-9.2, -1.0, -2.4), (4.9, 9.0, 4.2), 22, 14, loc=apice, post=al_domo)
    return ms
def pul_izq():
    def muesca(p):                                      # escotadura cardiaca: el borde medial anterior se retira
        if p.x < 0 and p.z > 0 and p.y < 0.4:
            p = V(p.x + 0.8 * (-p.x) * p.z * (0.4 - p.y), p.y, p.z)
        return apice(p)
    ms = {}
    ms['sup'] = elip((9.0, 5.2, 0.2), (4.7, 9.4, 5.3), 22, 14, loc=muesca)
    ms['inf'] = elip((9.3, -1.0, -2.6), (4.8, 9.0, 4.0), 22, 14, loc=apice, post=al_domo)
    return ms
for k, m in pul_der().items(): agrega('pulmon_der_' + k, 'pulmon_der', m, None, {'sup': 0.0, 'med': 0.05, 'inf': -0.1}[k])
for k, m in pul_izq().items(): agrega('pulmon_izq_' + k, 'pulmon_izq', m, None, {'sup': 0.0, 'inf': -0.1}[k])

def diafragma():
    rings = []
    NR, NS = 7, 32
    v, f = [], []
    v.append(V(0, domo_y(0, 0), 0))
    for r in range(1, NR + 1):
        for k in range(NS):
            a = 2 * math.pi * k / NS
            x, z = 14.6 * r / NR * math.cos(a), 9.0 * r / NR * math.sin(a)
            v.append(V(x, domo_y(x, z), z))
    for k in range(NS): f.append((0, 1 + k, 1 + (k + 1) % NS))
    for r in range(1, NR):
        for k in range(NS):
            a, b = 1 + (r - 1) * NS + k, 1 + (r - 1) * NS + (k + 1) % NS
            c, d = 1 + r * NS + (k + 1) % NS, 1 + r * NS + k
            f.append((a, d, c)); f.append((a, c, b))
    return v, f
agrega('diafragma', 'diafragma', diafragma())

# ───────────────────────── circulatorio ─────────────────────────
def lat_corazon(w): return rotz(w, 40, Vector((0, 0, 0))) + V(1.5, 6.0, 3.0)
def punta(p):
    if p.y < 0:
        f = 0.40 + 0.60 * (1 + p.y) ** 0.7
        return V(p.x * f, p.y, p.z * f)
    return p
agrega('ventriculo_izq', 'corazon', elip((0.9, -1.0, -0.3), (2.9, 5.2, 3.0), 18, 12, loc=punta, post=lat_corazon))
agrega('ventriculo_der', 'corazon', elip((-0.6, -0.6, 1.9), (3.3, 4.6, 2.0), 18, 12, loc=punta, post=lat_corazon), None, 0.1)
agrega('auricula_der', 'corazon', elip((-3.0, 3.0, -0.3), (2.0, 2.2, 2.0), 12, 8, post=lat_corazon), None, 0.18)
agrega('auricula_izq', 'corazon', elip((1.4, 3.6, -2.3), (2.2, 1.6, 2.0), 12, 8, post=lat_corazon), None, 0.06)
agrega('tronco_pulmonar', 'corazon', une(
    tubo([V(-0.2, 9.0, 4.6), V(1.2, 11.3, 3.6), V(2.0, 12.7, 1.2), V(2.2, 12.9, -0.6)], 1.0, 10, 3),
    tubo([V(2.2, 12.9, -0.6), V(4.2, 11.6, -1.2), V(6.0, 10.2, -1.5)], [0.85, 0.75, 0.7], 8, 3),
    tubo([V(2.0, 12.4, 0.3), V(-0.5, 12.5, -0.6), V(-2.8, 11.5, -1.0), V(-5.2, 10.0, -1.4)], [0.85, 0.8, 0.75, 0.7], 8, 3)), None, 0.0)
agrega('venas_pulmonares', 'corazon', une(
    tubo([V(-6.0, 8.2, -1.4), V(-3.6, 7.8, -1.0), V(-1.2, 8.4, 0.0)], 0.55, 8, 3),
    tubo([V(-6.0, 6.0, -1.4), V(-3.4, 6.6, -1.0), V(-1.0, 7.6, -0.2)], 0.55, 8, 3),
    tubo([V(5.2, 8.0, -1.8), V(3.0, 8.4, -1.2), V(1.2, 9.2, -0.4)], 0.55, 8, 3),
    tubo([V(5.2, 6.0, -1.8), V(3.0, 6.8, -1.2), V(1.0, 8.2, -0.6)], 0.55, 8, 3)), None, 0.12)

def aorta_y(y): return (3.4 if y < 8 else 3.2) + (-1.7 * (8 - y) / 41.0 if y < 8 else 0)
ao = [V(0.3, 8.8, 2.6), V(0.0, 11.5, 1.8), V(-0.2, 14.0, 0.2), V(1.6, 14.4, -1.8), V(3.2, 12.4, -3.6)]
for y in (8, 3, -3, -10, -20, -28, -33):
    ao.append(V(aorta_y(y), y, zsp(y) + 3.2))
rad_ao = [1.35, 1.3, 1.25, 1.2, 1.15, 1.15, 1.1, 1.05, 1.0, 0.95, 0.9, 0.85]
tubos_ao = [tubo(ao, rad_ao, 12, 4)]
tubos_ao.append(tubo([V(0.0, 14.0, 0.3), V(-1.5, 16.5, 0.5), V(-8.0, 17.4, 0.2), V(-16.0, 15.8, -0.2)], [0.65, 0.6, 0.55, 0.5], 8, 3))           # tronco braquiocefálico → subclavia derecha
tubos_ao.append(tubo([V(-1.5, 16.5, 0.5), V(-2.8, 22.0, 1.2), V(-3.0, 27.0, 1.0), V(-3.2, 31.0, 0.8)], 0.5, 8, 3))                       # carótida derecha
tubos_ao.append(tubo([V(1.2, 14.3, -0.6), V(2.6, 20.0, 0.4), V(3.0, 27.0, 1.0), V(3.2, 31.0, 0.8)], 0.5, 8, 3))                          # carótida izquierda
tubos_ao.append(tubo([V(2.2, 14.2, -2.0), V(8.0, 17.0, -1.0), V(16.0, 15.8, -0.2)], 0.55, 8, 3))                                         # subclavia izquierda
tubos_ao.append(tubo([V(1.9, -11.0, -2.3), V(-1.5, -11.6, -3.4), V(-5.0, -12.4, -4.0)], 0.42, 6, 3))                                       # arteria renal derecha
tubos_ao.append(tubo([V(1.9, -11.0, -2.3), V(3.6, -10.8, -3.4), V(4.8, -10.8, -4.0)], 0.42, 6, 3))                                         # arteria renal izquierda
y33 = V(aorta_y(-33), -33, zsp(-33) + 3.2)
tubos_ao.append(tubo([y33, V(-1.8, -36.5, -2.6), V(-5.6, -40.0, -1.4), V(-8.4, -43.6, 0.0)], [0.75, 0.7, 0.65, 0.6], 8, 3))              # ilíaca derecha
tubos_ao.append(tubo([y33, V(3.6, -36.5, -2.6), V(7.0, -40.0, -1.4), V(9.6, -43.6, 0.0)], [0.75, 0.7, 0.65, 0.6], 8, 3))                  # ilíaca izquierda
agrega('arterias', 'arterias', une(*tubos_ao))

vc = [V(-2.5, 3.8, 1.5), V(-2.5, 0.0, -1.5), V(-2.6, -4.0, -3.6)]
for y, x in ((-12, -2.3), (-24, -1.8), (-33, -1.2)):
    vc.append(V(x, y, zsp(y) + 3.3))
tubos_ve = [tubo(vc, [1.0, 1.0, 1.0, 0.95, 0.9, 0.85], 12, 4)]
tubos_ve.append(tubo([V(-2.3, 9.4, 1.8), V(-2.4, 14.0, 1.0), V(-2.5, 18.0, 0.6)], 0.9, 10, 3))                                         # vena cava superior
tubos_ve.append(tubo([V(-2.5, 17.0, 0.6), V(-4.0, 22.0, 0.4), V(-4.2, 28.0, 0.2)], 0.5, 7, 3))                                           # yugular derecha
tubos_ve.append(tubo([V(-2.5, 17.0, 0.6), V(4.2, 22.0, 0.2), V(4.3, 28.0, 0.2)], 0.5, 7, 3))                                             # yugular izquierda
tubos_ve.append(tubo([V(-1.2, -33.0, zsp(-33) + 3.3), V(-5.0, -38.0, -2.0), V(-7.6, -43.0, -0.6)], 0.7, 7, 3))
tubos_ve.append(tubo([V(-1.2, -33.0, zsp(-33) + 3.3), V(2.6, -38.0, -2.0), V(7.6, -43.0, -0.6)], 0.7, 7, 3))
tubos_ve.append(tubo([V(-4.6, -12.2, -3.8), V(-3.0, -12.0, -3.0), V(-2.2, -11.6, -2.4)], 0.45, 6, 3))
tubos_ve.append(tubo([V(4.6, -10.6, -3.8), V(2.2, -11.0, -2.6), V(-1.4, -11.4, -2.4)], 0.45, 6, 3))
agrega('venas', 'venas', une(*tubos_ve))

# ───────────────────────── digestivo ─────────────────────────
agrega('esofago', 'esofago', tubo([V(0, 23.0, -1.6), V(0.0, 17.0, -1.9), V(0.4, 11.0, -2.7), V(0.8, 6.0, -3.5), V(1.5, 0.0, -3.4), V(2.2, -2.0, -3.4), V(3.3, -3.8, -3.1)], 0.9, 10, 4))
agrega('estomago', 'estomago', tubo([V(8.0, -4.0, -0.5), V(8.5, -6.4, 0.3), V(8.0, -10.5, 1.2), V(4.5, -14.0, 2.5), V(0.0, -14.8, 3.0), V(-3.5, -13.8, 3.0)],
                                     [1.2, 3.4, 4.3, 3.7, 2.6, 1.7], 16, 4))
agrega('esofago_cardias', 'esofago', tubo([V(3.3, -3.8, -3.1), V(5.0, -4.5, -2.0), V(7.0, -5.0, -0.8)], [0.9, 1.0, 1.2], 8, 3))
def higado():
    def forma(p):
        if p.x > 0: return V(p.x, p.y * (1 - 0.25 * p.x) + (0.35 * p.x if p.y < 0 else 0), p.z)
        return p
    return elip((-4.4, -5.6, 2.6), (9.8, 6.7, 5.7), 24, 14, loc=forma, post=lambda w: V(w.x, min(w.y, domo_y(w.x, w.z) - 0.15), w.z))
agrega('higado', 'higado', higado())
agrega('vesicula', 'vesicula', elip((-5.8, -12.2, 5.3), (1.4, 2.8, 1.3), 10, 8, post=lambda w: rotz(w, -18, V(-5.8, -12.2, 5.3))))
agrega('pancreas', 'pancreas', tubo([V(-3.8, -16.8, -0.5), V(-0.5, -15.2, -1.6), V(4.5, -13.2, -3.2), V(9.5, -9.8, -3.8)], [2.3, 1.6, 1.5, 1.7], 10, 4))
duo = [V(-3.5, -13.8, 3.0), V(-5.5, -15.2, 0.5), V(-6.5, -18.5, -1.0), V(-5.0, -21.0, -1.5), V(-1.0, -21.2, -2.0), V(2.2, -20.4, -2.2)]
pts_d = list(duo)
for r in range(6):
    y = -23.4 - 2.0 * r
    xs = [-7.4, -4.4, -1.4, 1.6, 4.6, 7.6]
    if r % 2 == 0: xs.reverse()
    for k, x in enumerate(xs):
        pts_d.append(V(x, y + 0.8 * math.sin(k * 1.9 + r), 1.6 + 2.2 * math.sin(k * 1.3 + r * 0.7)))
pts_d.append(V(-9.5, -33.8, 1.6))
agrega('intdelgado', 'intdelgado', tubo(pts_d, 1.1, 8, 3))
colon = [V(-11.2, -33.0, 1.2), V(-11.5, -28.0, 0.6), V(-11.6, -22.0, 0.0), V(-11.3, -17.0, 0.0), V(-10.8, -14.6, 0.5), V(-8.0, -16.8, 3.2), V(-4.0, -19.2, 4.6),
         V(0.0, -20.2, 5.0), V(4.0, -19.2, 4.6), V(8.0, -15.5, 3.2), V(10.5, -11.0, 0.5), V(11.5, -17.0, -0.2), V(11.6, -23.0, -0.4), V(11.4, -29.0, -0.6),
         V(10.6, -33.5, -1.0), V(8.0, -36.5, -1.5), V(4.5, -35.4, -0.5), V(2.5, -38.2, -2.0), V(0.5, -41.0, -4.2), V(0.0, -44.5, -5.2), V(0.0, -48.0, -5.6)]
rad_col = [1.7] * 17 + [1.5, 1.4, 1.3, 1.3]
agrega('intgrueso', 'intgrueso', une(tubo(colon, rad_col, 10, 3), elip((-11.0, -34.5, 1.2), (2.6, 2.6, 2.4), 12, 8),
                                       tubo([V(-10.0, -36.5, 1.0), V(-8.5, -38.8, 0.5), V(-9.2, -40.2, 0.0)], 0.35, 6, 3)))

# ───────────────────────── excretor ─────────────────────────
def riñon(c, s):
    def forma(p):
        if p.x * -s > 0:                                 # lado medial: el hilio se hunde
            return V(p.x - (-s) * 0.45 * math.exp(-(p.y ** 2) / 0.2) * 0.6 * 1.0, p.y, p.z)
        return p
    return elip(c, (2.7, 5.2, 2.2), 14, 10, loc=forma, post=lambda w: rotz(w, s * 8, Vector(c)))
agrega('rinon_der', 'rinones', riñon((-6.6, -12.0, -5.6), -1))
agrega('rinon_izq', 'rinones', riñon((6.6, -10.5, -5.5), 1), None, 0.05)
agrega('ureteres', 'ureteres', une(
    tubo([V(-5.2, -13.0, -4.4), V(-4.6, -19.0, -5.0), V(-4.8, -26.0, -4.6), V(-4.5, -33.0, -3.2), V(-3.8, -37.0, -1.0), V(-2.8, -39.0, 1.5)], 0.4, 6, 3),
    tubo([V(5.2, -11.4, -4.4), V(4.6, -19.0, -5.0), V(4.8, -26.0, -4.6), V(4.5, -33.0, -3.2), V(3.8, -37.0, -1.0), V(2.8, -39.0, 1.5)], 0.4, 6, 3)))
agrega('vejiga', 'vejiga', elip((0, -40.2, 3.2), (3.6, 3.0, 3.0), 14, 10, loc=lambda p: V(p.x, p.y * (1 if p.y > 0 else 0.8), p.z)))

# ───────────────────────── nervioso ─────────────────────────
agrega('cerebro_izq', 'cerebro', elip((3.4, 39.0, 0.6), (3.9, 7.8, 8.2), 16, 12))
agrega('cerebro_der', 'cerebro', elip((-3.4, 39.0, 0.6), (3.9, 7.8, 8.2), 16, 12), None, 0.06)
agrega('cerebelo', 'cerebelo', une(elip((0, 32.6, -5.2), (4.4, 2.4, 3.0), 14, 8),
                                   tubo([V(0, 33.0, -1.5), V(0, 29.5, -3.4), V(0, 27.0, -5.2), V(0, 25.0, -6.0)], [1.5, 1.3, 1.1, 0.9], 8, 3)), None, 0.0)
med = [V(0, 25.0, -6.0)]
for y in (20, 12, 4, -4, -10, -13):
    med.append(V(0, y, zsp(y) - 2.7))
agrega('medula', 'medula', une(tubo(med, [0.9, 0.9, 0.85, 0.8, 0.75, 0.6, 0.4], 8, 3),
                               tubo([V(0, -13.0, zsp(-13) - 2.7), V(0.3, -22.0, zsp(-22) - 2.7), V(0.2, -32.0, zsp(-32) - 2.7)], [0.25, 0.18, 0.12], 5, 3)))
def braquial(s):
    return tubo([V(s * 1.2, 20.0, -5.2), V(s * 8.0, 18.0, -3.0), V(s * 16.0, 14.0, -1.0), V(s * 21.0, 4.0, -0.5), V(s * 22.4, -12.0, 0.6)], 0.38, 5, 3)
agrega('nervios', 'nervios', une(braquial(-1), braquial(1)))

# ───────────────────────── endocrino ─────────────────────────
agrega('hipofisis', 'hipofisis', elip((0, 34.4, 1.8), (0.55, 0.55, 0.55), 8, 6))
agrega('pineal', 'pineal', elip((0, 36.8, -3.4), (0.6, 0.7, 0.6), 8, 6))          # sobre el techo del mesencéfalo, detrás del tálamo
agrega('paratiroides', 'paratiroides', une(*[elip((s * 2.7, y, 1.1), (0.4, 0.3, 0.28), 6, 4) for s in (-1, 1) for y in (20.4, 17.9)]))   # dos pares detrás de la tiroides
agrega('tiroides', 'tiroides', une(elip((-1.9, 19.0, 2.4), (1.1, 2.1, 1.0), 10, 8), elip((1.9, 19.0, 2.4), (1.1, 2.1, 1.0), 10, 8), elip((0, 18.2, 2.8), (1.3, 0.5, 0.7), 8, 6)))
agrega('suprarrenales', 'suprarrenales', une(
    elip((-4.4, -6.2, -5.4), (1.4, 1.1, 0.55), 10, 7, post=lambda w: rotz(w, 28, V(-4.4, -6.2, 0))),
    elip((4.8, -4.8, -5.3), (1.4, 1.1, 0.55), 10, 7, post=lambda w: rotz(w, -28, V(4.8, -4.8, 0)))))

# ───────────────────────── reproductor (esquema escolar discreto: femenino y masculino a la vez) ─────────────────────────
agrega('utero', 'utero', une(
    elip((0, -36.2, -0.3), (2.2, 3.0, 1.6), 12, 9, loc=lambda p: V(p.x * (1.0 if p.y > 0 else 0.55 + 0.45 * (1 + p.y)), p.y, p.z)),
    tubo([V(-1.7, -33.7, -0.3), V(-3.6, -33.0, -0.8), V(-5.0, -33.6, -1.4)], 0.3, 6, 3),
    tubo([V(1.7, -33.7, -0.3), V(3.6, -33.0, -0.8), V(5.0, -33.6, -1.4)], 0.3, 6, 3)))
agrega('ovarios', 'ovarios', une(elip((-5.6, -35.0, -1.5), (1.5, 1.0, 0.8), 10, 7), elip((5.6, -35.0, -1.5), (1.5, 1.0, 0.8), 10, 7)))
agrega('prostata', 'prostata', elip((0, -43.2, 1.2), (1.8, 1.3, 1.5), 10, 7))
agrega('testiculos', 'testiculos', une(
    elip((-2.4, -49.6, 5.4), (1.5, 2.3, 1.4), 10, 8), elip((2.4, -49.6, 5.4), (1.5, 2.3, 1.4), 10, 8),
    tubo([V(-2.4, -47.4, 5.0), V(-3.0, -44.0, 4.0), V(-3.4, -40.0, 1.5), V(-1.0, -42.6, 1.2)], 0.25, 5, 3),
    tubo([V(2.4, -47.4, 5.0), V(3.0, -44.0, 4.0), V(3.4, -40.0, 1.5), V(1.0, -42.6, 1.2)], 0.25, 5, 3)))

# ───────────────────────── inmune ─────────────────────────
agrega('bazo', 'bazo', elip((12.4, -7.0, -4.0), (2.2, 4.4, 2.3), 12, 9, post=lambda w: rotz(w, -12, V(12.4, -7, 0))))
agrega('timo', 'timo', une(elip((-1.4, 12.6, 6.2), (1.5, 2.6, 1.0), 10, 7), elip((1.4, 12.6, 6.2), (1.5, 2.6, 1.0), 10, 7)))

datos = {'esc': ESC, 'partes': partes}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/torso.py (Blender). No editar a mano. */\nwindow.TORSO3D_DATOS=' + json.dumps(datos, separators=(',', ':')) + ';\n')
nv = sum(len(d['p']) for d in partes.values())
print('torso3d: %d partes, %d bytes de posiciones en base64 -> %s' % (len(partes), nv, SALIDA))
