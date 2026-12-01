"""Desarrollo embrionario humano en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/embrion.py -- embrion3d-datos.js
Etapas (edad desde la fecundación → semana de embarazo = +2): cigoto, 2, 4 y 8 células, mórula, blastocisto, disco trilaminar
(gástrula), embrión de 4, 6 y 8 semanas, y feto de 12, 20, 28, 36 y 40 semanas de embarazo.
Los cuerpos se construyen con el modificador Skin (esqueleto de vértices con radios) y Subdivision de Blender, con las proporciones
de cada etapa (relación cabeza/cuerpo, curvatura, yemas de las extremidades, dedos). Es un modelo didáctico: las medidas reales van
en el rótulo del visor (longitud cráneo-nalga y peso), no en la escala de cada modelo (cada uno se normaliza a extensión 1)."""
import bpy, bmesh, math, random, json, base64, struct, sys
from mathutils import Vector, Matrix, Euler

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'embrion3d-datos.js'
random.seed(4)
ETAPAS = {}
ACT = []

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); del ACT[:]

def nuevo(me, nombre='o'):
    o = bpy.data.objects.new(nombre, me); bpy.context.collection.objects.link(o); return o

def esfera(r, loc=(0, 0, 0), esc=(1, 1, 1), seg=20, anillos=12):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=anillos, radius=r)
    bmesh.ops.transform(bm, matrix=Matrix.LocRotScale(Vector(loc), Euler((0, 0, 0)), Vector(esc)), verts=bm.verts)
    me = bpy.data.meshes.new('e'); bm.to_mesh(me); bm.free(); return nuevo(me, 'esfera')

def disco(r, grosor, loc=(0, 0, 0), seg=40):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=grosor)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(Vector(loc)), verts=bm.verts)
    me = bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); return nuevo(me, 'disco')

def tubo(puntos, r, res=6):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = max(1, res // 2); cu.resolution_u = 8; cu.use_fill_caps = True
    sp = cu.splines.new('NURBS'); sp.points.add(len(puntos) - 1)
    for p, c in zip(sp.points, puntos): p.co = (c[0], c[1], c[2], 1)
    sp.use_endpoint_u = True; sp.order_u = 4
    return nuevo(cu, 'tubo')

def malla_final(o):
    dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev); me.transform(o.matrix_world)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    V = [tuple(v.co) for v in bm.verts]; F = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free(); return V, F

def parte(nombre, objs, color, alfa=1.0, rug=0.5, brillo=0.0):
    if not isinstance(objs, (list, tuple)): objs = [objs]
    VV, FF = [], []
    for o in objs:
        V, F = malla_final(o); b = len(VV); VV += V; FF += [(a + b, c + b, d + b) for a, c, d in F]
    ACT.append({'n': nombre, 'c': color, 'a': alfa, 'r': rug, 'e': brillo, 'V': VV, 'F': FF})

def cerrar(id_, ref=None):
    """Normaliza sobre la parte «ref» (el cuerpo) si se da; así el saco y la placenta quedan fuera del ±1."""
    mn = [1e9] * 3; mx = [-1e9] * 3
    for p in ACT:
        if ref and p['n'] != ref: continue
        for v in p['V']:
            for k in range(3): mn[k] = min(mn[k], v[k]); mx[k] = max(mx[k], v[k])
    c = [(mn[k] + mx[k]) / 2 for k in range(3)]; ext = max(mx[k] - mn[k] for k in range(3)) or 1
    partes = []
    for p in ACT:
        pos = bytearray()
        for v in p['V']:
            for k in range(3): pos += struct.pack('<h', max(-32767, min(32767, int(round((v[k] - c[k]) / ext * 8000)))))
        idx = bytearray()
        for f in p['F']:
            for i in f: idx += struct.pack('<H', i)
        if len(p['V']) > 65000: raise SystemExit('Demasiados vértices: ' + id_)
        partes.append({'n': p['n'], 'c': p['c'], 'a': p['a'], 'r': p['r'], 'e': p['e'], 'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode(), 'nv': len(p['V'])})
    ETAPAS[id_] = {'partes': partes}
    print(id_, len(partes), 'partes', sum(p['nv'] for p in partes), 'vértices')
    reset()

def fib(n, R=1.0):
    pts = []
    for i in range(n):
        z = 1 - 2 * (i + .5) / n; r = math.sqrt(1 - z * z); a = i * 2.399963
        pts.append((R * r * math.cos(a), R * r * math.sin(a), R * z))
    return pts

reset()
CEL = '#f4b9a3'; NUC = '#c9a7e8'; ZP = '#f6ecc9'

# ───────── etapas de células ─────────
def zona(R):
    parte('Zona pelúcida (cubierta protectora)', esfera(R, seg=40, anillos=24), ZP, 0.30, 0.3)

def blastomeras(centros, r):
    cs = [esfera(r, loc=c, seg=18, anillos=10) for c in centros]
    parte('Blastómeras (células)', cs, CEL, 0.72, 0.4)
    parte('Núcleos', [esfera(r * 0.38, loc=c, seg=12, anillos=8) for c in centros], NUC, 1, 0.5)

# 1) cigoto: una célula grande con dos pronúcleos y dos cuerpos polares
zona(1.0)
parte('Cigoto (una sola célula)', esfera(0.82, seg=36, anillos=22), CEL, 0.5, 0.4)
parte('Pronúcleos (del óvulo y del espermatozoide)', [esfera(0.2, loc=(-0.2, 0, 0.05), seg=16, anillos=10), esfera(0.2, loc=(0.2, 0, -0.05), seg=16, anillos=10)], NUC, 1, 0.5)
parte('Cuerpos polares', [esfera(0.08, loc=(0.0, 0.0, 0.9), seg=10, anillos=6), esfera(0.06, loc=(0.1, 0.0, 0.95), seg=10, anillos=6)], '#e8d9d0', 1, 0.5)
cerrar('cigoto')

# 2) 2 células
zona(1.0); blastomeras([(-0.4, 0, 0), (0.4, 0, 0)], 0.42); cerrar('c2')
# 3) 4 células (disposición tetraédrica)
zona(1.0)
t = 0.33
blastomeras([(t, t, t), (t, -t, -t), (-t, t, -t), (-t, -t, t)], 0.37); cerrar('c4')
# 4) 8 células
zona(1.0)
q = 0.3; blastomeras([(x * q, y * q, z * q) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], 0.3); cerrar('c8')
# 5) mórula (≈ 16 células, bola maciza)
zona(1.0)
cs = [(0.0, 0.0, 0.0)] + [tuple(c * 0.0 for c in (1, 1, 1))]
pts = [tuple(v * 0.52 for v in p) for p in fib(11)] + [tuple(v * 0.2 for v in p) for p in fib(4)]
blastomeras(pts, 0.25); cerrar('morula')

# 6) blastocisto: trofoblasto (capa externa), cavidad con líquido y masa celular interna
zona(1.0)
tro = [esfera(0.13, loc=p, seg=12, anillos=8, esc=(1.0, 1.0, 0.7)) for p in fib(64, 0.82)]
for o, p in zip(tro, fib(64, 0.82)):
    o.rotation_euler = Vector((0, 0, 1)).rotation_difference(Vector(p)).to_euler()
parte('Trofoblasto (formará la placenta)', tro, '#e9a99a', 1, 0.4)
parte('Cavidad del blastocisto (líquido)', esfera(0.72, seg=32, anillos=20), '#bfe3f2', 0.22, 0.2)
masa = [esfera(0.15, loc=(0.2 * math.cos(a) * (0.4 + 0.1 * (k % 3)), 0.2 * math.sin(a) * (0.4 + 0.1 * (k % 3)), 0.66 - 0.07 * (k // 4) - 0.03 * (k % 3)), seg=14, anillos=8) for k, a in enumerate([0, 1.3, 2.6, 3.9, 5.2, 0.7, 2.0, 3.3])]   # pegada al trofoblasto de un polo
parte('Masa celular interna (formará el embrión)', masa, '#d8638a', 1, 0.4)
cerrar('blastocisto')

# 7) disco trilaminar (gástrula): tres capas y saco vitelino
d1 = disco(0.8, 0.07, loc=(0, 0, 0.11)); d2 = disco(0.8, 0.07, loc=(0, 0, 0.0)); d3 = disco(0.8, 0.07, loc=(0, 0, -0.11))
for d in (d1, d2, d3): d.scale = (1.0, 1.35, 1.0)
parte('Ectodermo (piel y sistema nervioso)', d1, '#2f6f9e', 1, 0.4)
parte('Mesodermo (músculos, huesos, corazón)', d2, '#c0392b', 1, 0.4)
parte('Endodermo (intestino, pulmones, hígado)', d3, '#d9a21a', 1, 0.4)
parte('Cavidad amniótica', esfera(1.0, loc=(0, 0, 0.62), esc=(1.15, 1.5, 0.55)), '#bfe3f2', 0.18, 0.2)
parte('Saco vitelino', esfera(0.62, loc=(0, 0, -0.78), esc=(1.0, 1.1, 0.9)), '#e8c4f0', 0.45, 0.4)
cerrar('gastrula')

# ───────── cuerpos con el modificador Skin ─────────
PIEL = '#f2b8a8'; PIEL2 = '#f0a898'

def esqueleto(verts, aristas):
    """verts: lista de (x,y,z,rx,ry); devuelve objeto con Skin + Subsurf."""
    me = bpy.data.meshes.new('esq'); me.from_pydata([(v[0], v[1], v[2]) for v in verts], [(a, b) for a, b in aristas], []); me.update()
    o = nuevo(me, 'cuerpo'); bpy.context.view_layer.objects.active = o
    sk = o.modifiers.new('piel', 'SKIN'); sk.use_smooth_shade = True
    sk.branch_smoothing = 0.8
    for i, v in enumerate(verts):
        me.skin_vertices[0].data[i].radius = (v[3], v[4])
    me.skin_vertices[0].data[0].use_root = True
    ss = o.modifiers.new('sub', 'SUBSURF'); ss.levels = 1; ss.render_levels = 1
    return o

def cuerpo(p):
    """Esqueleto de un embrión/feto. Parámetros p: crl (largo de la columna), cabeza (proporción), curva (grados), yemas (0..1), dedos (bool), cara (bool)."""
    L = p['crl']; curv = math.radians(p['curva']); R = L / curv
    V = []; A = []
    def idx(x, y, z, rx, ry):
        V.append((x, y, z, rx, ry)); return len(V) - 1
    # columna: de la cola (t=0) a la coronilla (t=1) sobre un arco en el plano xy; ventral = hacia el centro del arco (+y)
    def col(t):
        ph = curv * (t - 0.5)
        return Vector((R * math.sin(ph), R * (1 - math.cos(ph)) * 1.0, 0.0)), Vector((math.cos(ph), math.sin(ph), 0.0)), Vector((-math.sin(ph), math.cos(ph), 0.0))  # posición, tangente, ventral
    ch = p['cabeza']; cuello_t = 1 - ch
    ancho = L * 0.15
    prev = None; ids = {}
    ts = [0.0, 0.08, 0.2, 0.35, 0.5, 0.65, cuello_t - 0.04]
    for t in ts:
        c, T, N = col(t)
        # radios: ap (ventral-dorsal) y lateral
        base = L * (0.06 + 0.07 * math.sin(math.pi * min(1, t / cuello_t)))
        r = (base * 1.05, base * 0.9) if t > 0.0 else (L * 0.03, L * 0.03)
        i = idx(c.x, c.y, c.z, r[0], r[1]); ids[t] = i
        if prev is not None: A.append((prev, i))
        prev = i
    # cabeza: dos vértices grandes (cráneo y cara)
    cc, T, N = col(cuello_t + ch * 0.35); cr, T2, N2 = col(cuello_t + ch * 0.75)
    hr = L * ch * 0.5
    cab1 = idx(cc.x, cc.y, cc.z, hr * 0.95, hr * 0.85)
    cab2 = idx(cr.x + T2.x * 0.0, cr.y + T2.y * 0.0, cr.z, hr * 1.05, hr * 0.95)
    A.append((prev, cab1)); A.append((cab1, cab2))
    # cara: nariz/mandíbula en el lado ventral de la cabeza
    if p.get('cara', True):
        cf = Vector((cr.x, cr.y, cr.z)) + N2 * hr * 0.55 - T2 * hr * 0.25
        f1 = idx(cf.x, cf.y, cf.z, hr * 0.28, hr * 0.3); A.append((cab2, f1))
    # cola (solo embriones jóvenes)
    if p.get('cola', 0) > 0:
        c0, T0, N0 = col(0.0)
        tl = L * p['cola']; ci = idx(c0.x - T0.x * tl * 0.5, c0.y - T0.y * tl * 0.5, 0, L * 0.025, L * 0.025); cj = idx(c0.x - T0.x * tl, c0.y - T0.y * tl, 0, L * 0.012, L * 0.012)
        A.append((ids[0.0], ci)); A.append((ci, cj))
    # extremidades
    y = p['yemas']        # 0 = yemas cortas, 1 = extremidades completas
    def extremidad(t_ins, lado, largo, rad, brazo):
        c, T, N = col(t_ins); lat = Vector((0, 0, lado))
        base_i = ids[min(ts, key=lambda q: abs(q - t_ins))]
        if y < 0.35:   # yema
            p1 = c + lat * (L * 0.1) + N * (L * 0.01) - T * (L * 0.02)
            i1 = idx(p1.x, p1.y, p1.z, rad * 1.0, rad * 1.0); A.append((base_i, i1))
            p2 = p1 + lat * (largo * 0.8) * (0.4 + y) - T * (L * 0.03)
            i2 = idx(p2.x, p2.y, p2.z, rad * 0.8, rad * 0.55); A.append((i1, i2)); return [i2, p2, T, N, lat]
        # extremidad completa doblada hacia delante (ventral)
        sh = c + lat * (L * 0.09) + N * (L * 0.02)
        i0 = idx(sh.x, sh.y, sh.z, rad * 1.1, rad * 1.1); A.append((base_i, i0))
        codo = sh + lat * (largo * 0.15) + N * (largo * 0.55) - T * (largo * (0.25 if brazo else -0.1))
        i1 = idx(codo.x, codo.y, codo.z, rad * 0.95, rad * 0.85); A.append((i0, i1))
        mano = codo + N * (largo * (0.15 if brazo else 0.25)) + T * (largo * (0.45 if brazo else -0.4)) - lat * (largo * (0.1 if brazo else 0.05))
        i2 = idx(mano.x, mano.y, mano.z, rad * 0.75, rad * 0.6); A.append((i1, i2)); return [i2, mano, T, N, lat]
    brazo_r = L * 0.035 * (0.6 + 0.6 * y); pierna_r = L * 0.04 * (0.6 + 0.6 * y)
    largo_b = L * (0.14 + 0.26 * y); largo_p = L * (0.14 + 0.34 * y)
    manos = []
    for lado in (1, -1):
        manos.append(('mano', extremidad(0.74, lado, largo_b, brazo_r, True)))
        manos.append(('pie', extremidad(0.14, lado, largo_p, pierna_r, False)))
    # dedos
    if p.get('dedos'):
        for tipo, (i2, pos, T, N, lat) in manos:
            for k in range(-2, 3):
                dpos = pos + lat * (k * L * 0.012) + N * (L * 0.03) + T * (L * 0.01 * (1 if tipo == 'mano' else -1))
                dd = idx(dpos.x, dpos.y, dpos.z, L * 0.006, L * 0.006); A.append((i2, dd))
    o = esqueleto(V, A)
    # ombligo (donde sale el cordón): punto ventral del tronco
    cn, Tn, Nn = col(0.38)
    ombligo = cn + Nn * (L * 0.09)
    return o, ombligo

def cuerpo_fetal(p):
    """Esqueleto de un feto en posición fetal (vista lateral: dorso hacia +x, vientre hacia −x), con articulaciones escritas a mano.
    Todas las medidas están en unidades de la longitud cráneo-nalga (CRL = 1). p: cabeza (proporción), ext (0.4–1: tamaño de las extremidades), dedos."""
    ch = p['cabeza']; ext = p['ext']; sp = 1 - ch; g = p.get('gordo', 1.0)
    V = []; A = []
    def v(x, y, z, rx, ry):
        V.append((x, y, z, rx * g, ry * g)); return len(V) - 1
    def S(s): return (0.26 * math.sin(math.pi * s * 0.92) * (1 + 0.4 * ch) - 0.16 * s ** 3, s * sp)
    col = []
    for s, ap, an in [(0.0, 0.10, 0.10), (0.14, 0.14, 0.12), (0.32, 0.16, 0.125), (0.52, 0.17, 0.125), (0.72, 0.15, 0.13), (0.9, 0.10, 0.09)]:
        x, y = S(s); col.append(v(x, y, 0, ap, an))
    for a_, b_ in zip(col, col[1:]): A.append((a_, b_))
    xh, yh = S(1.0)
    hc = (xh - 0.05 - ch * 0.12, yh + ch * 0.27, 0.0)      # centro de la cabeza, inclinada hacia adelante
    cuello = v(xh - 0.02, yh + 0.01, 0, 0.065, 0.065); A.append((col[-1], cuello))
    cab_extra = [(hc, ch * 0.5), ]
    # brazos: hombro → codo → mano junto a la cara
    ra = 0.032 * (0.75 + 0.45 * ext)
    manos = []
    for z in (1, -1):
        xs, ys = S(0.82); h0 = v(xs - 0.07, ys, z * 0.11, ra * 1.15, ra * 1.15); A.append((col[4], h0))
        cod = (xs - 0.07 - 0.14 * ext, ys - 0.11 * ext, z * (0.12 + 0.02 * ext)); h1 = v(*cod, ra * 1.0, ra * 0.9); A.append((h0, h1))
        man = (cod[0] - 0.02 * ext, cod[1] + 0.15 * ext, z * (0.06 + 0.02 * ext)); h2 = v(*man, ra * 0.85, ra * 0.7); A.append((h1, h2)); manos.append((h2, man, z, -1))
    # piernas: cadera → rodilla (hacia el pecho) → tobillo → pie
    rp = 0.04 * (0.75 + 0.45 * ext)
    for z in (1, -1):
        xs, ys = S(0.08); k0 = v(xs - 0.04, ys + 0.03, z * 0.075, rp * 1.2, rp * 1.2); A.append((col[1], k0))
        rod = (xs - 0.04 - 0.2 * ext, ys + 0.03 + 0.14 * ext, z * (0.10 + 0.02 * ext)); k1 = v(*rod, rp * 1.0, rp * 0.9); A.append((k0, k1))
        tob = (rod[0] + 0.10 * ext, rod[1] - 0.16 * ext, z * 0.07); k2 = v(*tob, rp * 0.7, rp * 0.6); A.append((k1, k2))
        pie = (tob[0] - 0.06 * ext, tob[1] - 0.015, z * 0.075); k3 = v(*pie, rp * 0.7, rp * 0.45); A.append((k2, k3)); manos.append((k3, pie, z, 1))
    if p.get('dedos'):
        for (i2, pos, z, tipo) in manos:
            for k in range(-2, 3):
                d = (pos[0] - 0.02 * (1 if tipo < 0 else 0) - 0.015, pos[1] + (0.02 if tipo < 0 else -0.005), pos[2] + z * 0.0 + k * 0.0075)
                dd = v(d[0], d[1], d[2], 0.0045, 0.0045); A.append((i2, dd))
    o = esqueleto(V, A)
    nx, ny = S(0.45); ombligo = Vector((nx - 0.17, ny, 0.0))
    cabeza = esfera(ch * 0.5, loc=hc, esc=(0.92, 1.0, 0.86), seg=28, anillos=16)
    nariz = esfera(ch * 0.07, loc=(hc[0] - ch * 0.47, hc[1] - ch * 0.06, 0.0), seg=10, anillos=6)
    menton = esfera(ch * 0.13, loc=(hc[0] - ch * 0.33, hc[1] - ch * 0.37, 0.0), seg=12, anillos=8)
    orejas = [esfera(ch * 0.09, loc=(hc[0] + ch * 0.02, hc[1] - ch * 0.05, z * ch * 0.45), esc=(0.5, 1.0, 0.5), seg=10, anillos=6) for z in (1, -1)]
    ojos = [Vector((hc[0] - ch * 0.42, hc[1] + ch * 0.1, z * ch * 0.2)) for z in (1, -1)]
    return [o, cabeza, nariz, menton] + orejas, ombligo, ojos

def vena_cordon(ombligo, L, largo=0.9, hacia=(-1.0, 0.55, 0.0)):
    d = Vector(hacia).normalized()
    pts = []
    for k in range(9):
        t = k / 8
        base = ombligo + d * (largo * t)
        pts.append(base + Vector((0.0, 0.05 * math.sin(t * 9), 0.06 * math.cos(t * 9))) * (0.4 + t))
    return pts

def feto(id_, p, placenta=True, saco=True):
    o, ombligo, ojos = cuerpo_fetal(p)
    L = 1.0
    parte('Cuerpo (piel)', o, PIEL, 1, 0.55)
    parte('Ojos (con los párpados cerrados)', [esfera(0.02, loc=tuple(e), esc=(0.7, 1.0, 1.0)) for e in ojos], '#a86f68', 1, 0.5)
    largo = p.get('cordon', 0.9)
    pts = vena_cordon(ombligo, L, largo=largo)
    # el cordón lleva una vena (más gruesa) y dos arterias, trenzadas
    def hebra(dx, rad):
        q = []
        for k, c in enumerate(pts):
            t = k / (len(pts) - 1); ang = t * 14 + dx
            q.append(c + Vector((0.0, 0.022 * math.cos(ang), 0.022 * math.sin(ang))))
        return tubo(q, rad, res=6)
    parte('Cordón umbilical: vena (más ancha)', hebra(0.0, 0.016), '#6f8fd0', 1, 0.5)
    parte('Cordón umbilical: dos arterias', [hebra(2.1, 0.011), hebra(4.2, 0.011)], '#d46a6a', 1, 0.5)
    r_saco = p.get('saco', 1.05)
    cen = Vector((-0.15, 0.45, 0.0))
    if placenta:
        fin = pts[-1]
        # la placenta forma parte de la pared del saco: un disco delgado pegado a su cara interna
        pr = p.get('plac', 0.42)
        parte('Placenta', esfera(pr, loc=(fin.x - 0.05, fin.y + 0.02, fin.z), esc=(0.12, 1.0, 1.0)), '#a63a52', 1, 0.5)
    if saco:
        parte('Saco amniótico (líquido amniótico)', esfera(r_saco, loc=tuple(cen), esc=(1.1, 0.85, 1.0), seg=32, anillos=20), '#c9e8f5', 0.14, 0.15)
    cerrar(id_, 'Cuerpo (piel)')

def embrion_c(id_, curva, cabeza, yemas, cola, cara, ojo):
    """Embrión curvado en C (semanas 4 y 6 después de la fecundación): tubo con cabeza, cola, corazón y tubo neural."""
    L = 1.0; curv = math.radians(curva); R = L / curv
    V = []; A = []
    def col(t):
        ph = curv * (t - 0.5)
        return Vector((R * math.sin(ph), R * (1 - math.cos(ph)), 0.0)), Vector((math.cos(ph), math.sin(ph), 0.0)), Vector((-math.sin(ph), math.cos(ph), 0.0))
    def v(x, y, z, rx, ry):
        V.append((x, y, z, rx, ry)); return len(V) - 1
    prev = None; ids = []
    for t in [0.0, 0.1, 0.22, 0.36, 0.5, 0.64, 0.74]:
        c, T, N = col(t); b = 0.065 + 0.06 * math.sin(math.pi * t / 0.8)
        i = v(c.x, c.y, 0, b if t > 0 else 0.03, b * 0.95 if t > 0 else 0.03); ids.append(i)
        if prev is not None: A.append((prev, i))
        prev = i
    c1, T1, N1 = col(0.86); hr = cabeza * 0.5
    h1 = v(c1.x, c1.y, 0, hr * 1.0, hr * 0.95); A.append((prev, h1))
    c2, T2, N2 = col(1.0); h2 = v(c2.x, c2.y, 0, hr * 0.75, hr * 0.75); A.append((h1, h2))
    if cola > 0:
        c0, T0, N0 = col(0.0); a1 = v(c0.x - T0.x * cola * 0.5, c0.y - T0.y * cola * 0.5, 0, 0.022, 0.022); a2 = v(c0.x - T0.x * cola, c0.y - T0.y * cola, 0, 0.01, 0.01); A.append((ids[0], a1)); A.append((a1, a2))
    for z in (1, -1):   # yemas de brazos (arriba) y piernas (abajo)
        for t, rr in ((0.7, 0.03), (0.16, 0.03)):
            c, T, N = col(t); ii = ids[min(range(len(ids)), key=lambda k: abs([0.0, 0.1, 0.22, 0.36, 0.5, 0.64, 0.74][k] - t))]
            largo = 0.06 + 0.2 * yemas
            e1 = v(c.x + N.x * 0.02, c.y + N.y * 0.02, z * 0.09, rr * (0.6 + yemas), rr * (0.6 + yemas)); A.append((ii, e1))
            e2 = v(c.x + N.x * (0.02 + largo * 0.7), c.y + N.y * (0.02 + largo * 0.7), z * (0.1 + largo * 0.4), rr * 0.7 * (0.6 + yemas), rr * 0.45 * (0.6 + yemas)); A.append((e1, e2))
    o = esqueleto(V, A)
    parte('Cuerpo (piel)', o, PIEL, 1, 0.55)
    cH, TH, NH = col(0.62)
    parte('Corazón (ya late)', esfera(0.11 if yemas > 0.2 else 0.095, loc=(cH.x + NH.x * 0.13, cH.y + NH.y * 0.13, 0), seg=16, anillos=10), '#b02a3c', 1, 0.4)
    pts = [col(t)[0] - col(t)[2] * (0.08 + 0.04 * math.sin(math.pi * t / 1.0)) for t in [0.1 + 0.08 * k for k in range(11)]]
    parte('Tubo neural (futuro cerebro y médula espinal; se dibuja por fuera para verlo)', tubo([col(t)[0] - col(t)[2] * 0.1 for t in [0.05 + 0.09 * k for k in range(11)]], 0.018, res=6), '#6c8fb3', 1, 0.5)
    if ojo:
        ce, Te, Ne = col(0.93)
        parte('Ojos (con retina pigmentada)' if yemas > 0.2 else 'Ojos (engrosamiento: placoda óptica)', [esfera(0.028, loc=(ce.x + Ne.x * 0.05, ce.y + Ne.y * 0.05, z * 0.07)) for z in (1, -1)], '#4a3a3a', 1, 0.5)
    # somitas: bloques a lo largo de la espalda (más numerosos y pequeños a las 6 semanas)
    nsom = 18 if yemas > 0.2 else 12
    som = []
    for k in range(nsom):
        t_ = 0.04 + 0.7 * k / (nsom - 1); cs_, Ts_, Ns_ = col(t_)
        for z in (1, -1):
            som.append(esfera(0.028 if yemas > 0.2 else 0.034, loc=(cs_.x - Ns_.x * 0.085, cs_.y - Ns_.y * 0.085, z * 0.045), esc=(0.9, 0.9, 1.0), seg=8, anillos=6))
    parte('Somitas (formarán vértebras y músculos)', som, '#efae9c', 1, 0.55)
    # arcos faríngeos (pliegues junto a la cabeza), prominencia del hígado y extremidades en forma de paleta (como en los estadios de Carnegie 12 a 17)
    ca, Ta, Na = col(0.8)
    parte('Arcos faríngeos (formarán cara y cuello)', [esfera(0.05, loc=(ca.x + Na.x * 0.07 + Ta.x * 0.045 * k, ca.y + Na.y * 0.07 + Ta.y * 0.045 * k, 0.0), esc=(0.7, 1.0, 1.6)) for k in (-1, 0, 1)], '#e9a99a', 1, 0.5)
    if yemas > 0.2:
        cl, Tl, Nl = col(0.46)
        parte('Prominencia del hígado', esfera(0.1, loc=(cl.x + Nl.x * 0.1, cl.y + Nl.y * 0.1, 0.0)), '#c98a6a', 1, 0.5)
        pal = []
        for z in (1, -1):
            for t_, tam in ((0.72, 0.07), (0.15, 0.08)):
                cp, Tp, Np = col(t_)
                pal.append(esfera(1.0, loc=(cp.x + Np.x * (0.1 + 0.2 * yemas) , cp.y + Np.y * (0.1 + 0.2 * yemas), z * (0.12 + 0.1 * yemas)), esc=(tam * 0.5, tam * (0.8 + yemas), tam * 0.35)))
        parte('Extremidades en paleta (futuras manos y pies)', pal, PIEL2, 1, 0.55)
    cc, Tc, Nc = col(0.3)
    parte('Cordón umbilical (corto)', tubo([cc + Nc * 0.06, cc + Nc * 0.16 + Tc * 0.05, cc + Nc * 0.3 + Tc * 0.12], 0.03, res=6), '#ece0bb', 1, 0.5)
    parte('Saco amniótico (líquido amniótico)', esfera(0.95, loc=(0.0, 0.42, 0), esc=(1.05, 0.95, 0.95), seg=28, anillos=18), '#c9e8f5', 0.14, 0.15)
    cerrar(id_, 'Cuerpo (piel)')

embrion_c('emb4', 250, 0.34, 0.05, 0.16, False, False)
embrion_c('emb6', 215, 0.38, 0.4, 0.1, True, True)
feto('emb8', dict(cabeza=0.42, ext=0.5, dedos=True, saco=1.15, plac=0.2))
feto('f12', dict(cabeza=0.36, ext=0.7, dedos=True, saco=1.3, plac=0.3))
feto('f20', dict(cabeza=0.33, ext=0.85, dedos=True, saco=1.3, plac=0.36))
feto('f28', dict(cabeza=0.31, ext=0.95, dedos=True, saco=1.25))
feto('f36', dict(cabeza=0.30, ext=1.0, dedos=True, saco=1.1, gordo=1.15))
feto('f40', dict(cabeza=0.30, ext=1.0, dedos=True, saco=1.05, gordo=1.25))

# ── Embriones de 4 y 6 semanas: escultura de Aaron Ellis (CC BY, Sketchfab) y su versión derivada de 6 semanas ──
# Uso opcional: blender -b -P embrion.py -- salida.js ruta/emb4.obj [ruta/emb6.obj]
#   emb6.obj sale de herramientas/blender/embrion6.py (abre la curva en C de la escultura; ver embriones/LEEME.md)
def escultura(id_, ruta, tipo, extra_cred=''):
    bpy.ops.wm.obj_import(filepath=ruta)
    ob = [o for o in bpy.context.scene.objects if o.type == 'MESH'][-1]
    ob.data = ob.data.copy(); bpy.context.view_layer.objects.active = ob
    nf = len(ob.data.polygons)
    dm = ob.modifiers.new('dec', 'DECIMATE'); dm.ratio = min(1.0, 62000.0 / nf); dm.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier='dec')
    for pl in ob.data.polygons: pl.use_smooth = True
    ACT.clear()
    parte('Cuerpo del embrión', ob, PIEL, 1, 0.55)
    V = ACT[0]['V']
    xs = [v[0] for v in V]; ys = [v[1] for v in V]; zs = [v[2] for v in V]
    ce = ((min(xs)+max(xs))/2, (min(ys)+max(ys))/2, (min(zs)+max(zs))/2); L = max(max(xs)-min(xs), max(ys)-min(ys), max(zs)-min(zs))
    parte('Saco amniótico (líquido amniótico)', esfera(L * 0.8, loc=ce, seg=28, anillos=18), '#c9e8f5', 0.14, 0.15)
    cerrar(id_, 'Cuerpo del embrión')
    ETAPAS[id_]['cred'] = {'tipo': tipo, 'autor': 'Aaron Ellis (aellis43)', 'anio': '2014', 'titulo': 'Human Embryo 4 Week',
        'url': 'https://sketchfab.com/3d-models/human-embryo-4-week-ab17a7cde30047c9897753a0440ef770', 'lic': 'CC BY 4.0', 'cambios': extra_cred}

_i = sys.argv.index('--')
if len(sys.argv) > _i + 2:
    escultura('emb4', sys.argv[_i + 2], 'escultura digital hecha por observación; no es un escaneo de un espécimen real', 'se simplificó la malla, se coloreó y se orientó con Blender, y se agregó el saco amniótico')
if len(sys.argv) > _i + 3:
    escultura('emb6', sys.argv[_i + 3], 'escultura digital; esta versión es una adaptación nuestra (menos enrollada) y no es un espécimen real', 'se simplificó la malla, se coloreó, se orientó, se agregó el saco amniótico y se abrió la curvatura en C (adaptación hecha con Blender; no es obra del autor ni cuenta con su aval)')

with open(SALIDA, 'w', encoding='utf-8') as f:
    f.write('/* GENERADO por herramientas/blender/embrion.py (Blender): no editar a mano.\n   Etapas del desarrollo embrionario humano (cada una normalizada a extensión 1 sobre el cuerpo; int16 ÷ 8000; base64). */\n')
    f.write('window.EMBRION3D_DATOS=' + json.dumps(ETAPAS, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('OK', SALIDA)
