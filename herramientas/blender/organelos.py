"""Modelos 3D de organelos para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/organelos.py -- celula3d-datos.js
Cada organelo se arma con primitivas y modificadores de Blender, se normaliza (extensión máxima = 1) y se exporta
como lista de «partes» (nombre, color, transparencia, malla cuantizada en base64) que lee celula3d.js.
Las proporciones buscan parecerse a las ilustraciones de los libros de texto, no a una escala real."""
import bpy, bmesh, math, random, json, base64, struct, sys
from mathutils import Vector, Matrix, Euler

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'celula3d-datos.js'
random.seed(11)
ORG = {}          # id -> {partes:[...]}
ACT = []          # partes del organelo en construcción

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    del ACT[:]

def nuevo(me, nombre='o'):
    o = bpy.data.objects.new(nombre, me); bpy.context.collection.objects.link(o); return o

def malla_bm(bm, nombre='m'):
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free(); return nuevo(me, nombre)

def esfera(r=1.0, esc=(1, 1, 1), loc=(0, 0, 0), seg=32, anillos=16, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=anillos, radius=r)
    m = Matrix.LocRotScale(Vector(loc), Euler(rot), Vector(esc))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return malla_bm(bm, 'esfera')

def cilindro(r=0.1, largo=1.0, loc=(0, 0, 0), rot=(0, 0, 0), seg=16, r2=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=(r if r2 is None else r2), depth=largo)
    bmesh.ops.transform(bm, matrix=Matrix.LocRotScale(Vector(loc), Euler(rot), Vector((1, 1, 1))), verts=bm.verts)
    return malla_bm(bm, 'cil')

def toro(R=1.0, r=0.1, loc=(0, 0, 0), rot=(0, 0, 0), seg=32, seg2=12):
    bm = bmesh.new()
    pts = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        ring = []
        for j in range(seg2):
            b = 2 * math.pi * j / seg2
            x = (R + r * math.cos(b)) * math.cos(a); y = (R + r * math.cos(b)) * math.sin(a); z = r * math.sin(b)
            ring.append(bm.verts.new((x, y, z)))
        pts.append(ring)
    for i in range(seg):
        for j in range(seg2):
            a = pts[i][j]; b = pts[(i + 1) % seg][j]; c = pts[(i + 1) % seg][(j + 1) % seg2]; d = pts[i][(j + 1) % seg2]
            bm.faces.new((a, b, c, d))
    bmesh.ops.transform(bm, matrix=Matrix.LocRotScale(Vector(loc), Euler(rot), Vector((1, 1, 1))), verts=bm.verts)
    return malla_bm(bm, 'toro')

def tubo(puntos, r=0.05, cerrado=False, res=6, suave=True):
    cu = bpy.data.curves.new('tubo', 'CURVE'); cu.dimensions = '3D'
    cu.bevel_depth = r; cu.bevel_resolution = max(1, res // 2); cu.resolution_u = 6
    cu.use_fill_caps = True
    sp = cu.splines.new('NURBS' if suave else 'POLY'); sp.points.add(len(puntos) - 1)
    for p, c in zip(sp.points, puntos):
        p.co = (c[0], c[1], c[2], 1)
    if cerrado: sp.use_cyclic_u = True
    sp.use_endpoint_u = not cerrado; sp.order_u = 4
    return nuevo(cu, 'tubo')

def placa(ancho=1, alto=1, nx=40, ny=40, ondas=None, grosor=0.04, borde_elipse=True, curva=0.0):
    """Lámina ondulada (cisterna). ondas: función (u,v)->z. curva: arqueo parabólico."""
    bm = bmesh.new()
    g = [[None] * (ny + 1) for _ in range(nx + 1)]
    for i in range(nx + 1):
        for j in range(ny + 1):
            u = i / nx * 2 - 1; v = j / ny * 2 - 1
            if borde_elipse:
                k = math.sqrt(max(1e-9, u * u + v * v)); m = max(abs(u), abs(v)); f = (m / k) if k > 0 else 1
                uu, vv = u * f, v * f
            else:
                uu, vv = u, v
            z = (ondas(uu, vv) if ondas else 0) + curva * (uu * uu)
            g[i][j] = bm.verts.new((uu * ancho / 2, vv * alto / 2, z))
    for i in range(nx):
        for j in range(ny):
            bm.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]))
    o = malla_bm(bm, 'placa')
    s = o.modifiers.new('g', 'SOLIDIFY'); s.thickness = grosor; s.offset = 0
    return o

def suavizar(o, nivel=1):
    m = o.modifiers.new('sub', 'SUBSURF'); m.levels = nivel; m.render_levels = nivel
    return o

def ruido(o, fuerza=0.05, escala=1.0, nombre='r'):
    t = bpy.data.textures.new(nombre, 'CLOUDS'); t.noise_scale = escala
    d = o.modifiers.new('ruido', 'DISPLACE'); d.texture = t; d.strength = fuerza; d.mid_level = 0.5
    return o

def malla_final(o):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = o.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev)
    me.transform(o.matrix_world)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    V = [tuple(v.co) for v in bm.verts]
    F = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return V, F

def parte(nombre, objs, color, alfa=1.0, rug=0.55, corte=False, brillo=0.0):
    """Agrega una parte (nombre legible) formada por uno o varios objetos."""
    if not isinstance(objs, (list, tuple)): objs = [objs]
    VV, FF = [], []
    for o in objs:
        V, F = malla_final(o)
        base = len(VV); VV += V; FF += [(a + base, b + base, c + base) for a, b, c in F]
    ACT.append({'n': nombre, 'c': color, 'a': alfa, 'r': rug, 'k': 1 if corte else 0, 'e': brillo, 'V': VV, 'F': FF})

def cerrar(id_):
    """Normaliza (extensión máxima 1, centrado) y guarda el organelo en cuantizado base64."""
    mn = [1e9] * 3; mx = [-1e9] * 3
    for p in ACT:
        for v in p['V']:
            for k in range(3):
                mn[k] = min(mn[k], v[k]); mx[k] = max(mx[k], v[k])
    c = [(mn[k] + mx[k]) / 2 for k in range(3)]
    ext = max(mx[k] - mn[k] for k in range(3)) or 1
    partes = []
    for p in ACT:
        pos = bytearray(); 
        for v in p['V']:
            for k in range(3):
                q = int(round((v[k] - c[k]) / ext * 20000)); pos += struct.pack('<h', max(-32767, min(32767, q)))
        idx = bytearray()
        for f in p['F']:
            for i in f: idx += struct.pack('<H', i)
        if len(p['V']) > 65000: raise SystemExit('Demasiados vértices en ' + id_ + '/' + p['n'])
        partes.append({'n': p['n'], 'c': p['c'], 'a': p['a'], 'r': p['r'], 'k': p['k'], 'e': p['e'],
                       'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode(),
                       'nv': len(p['V']), 'nt': len(p['F'])})
    ORG[id_] = {'ext': round(ext, 3), 'partes': partes}
    print(id_, 'partes', len(partes), 'verts', sum(p['nv'] for p in partes), 'tris', sum(p['nt'] for p in partes))
    reset()

def fib(n, R=1.0):
    pts = []
    for i in range(n):
        z = 1 - 2 * (i + .5) / n; r = math.sqrt(1 - z * z); a = i * 2.399963
        pts.append((R * r * math.cos(a), R * r * math.sin(a), R * z))
    return pts

def pasea(n, caja, paso, semilla=None):
    r = random.Random(semilla)
    p = [r.uniform(-c, c) for c in caja]; L = [tuple(p)]
    for _ in range(n):
        d = [r.uniform(-1, 1) for _ in range(3)]; ln = math.sqrt(sum(x * x for x in d)) or 1
        p = [max(-caja[k], min(caja[k], p[k] + d[k] / ln * paso)) for k in range(3)]; L.append(tuple(p))
    return L

# ─────────────────────────── ORGANELOS ───────────────────────────
reset()

# Mitocondria: doble membrana; la interna se pliega en crestas
def mito():
    ext = esfera(1, (1.0, 0.48, 0.48), seg=56, anillos=28)
    parte('Membrana externa', ext, '#f08a5d', 0.42, 0.35, corte=True)
    # membrana interna: elipsoide con pliegues alternos (crestas) hacia el eje
    bm = bmesh.new()
    NS, NT = 150, 40
    rejilla = []
    for i in range(NS + 1):
        sx = -1 + 2 * i / NS
        rad = math.sqrt(max(0.0, 1 - sx * sx)) * 0.42
        fila = []
        for j in range(NT):
            th = 2 * math.pi * j / NT
            cy, cz = math.cos(th), math.sin(th)
            fase = 0.0 if cy >= 0 else math.pi
            q = (math.cos(sx * 2 * math.pi / 0.32 + fase) + 1) / 2
            prof = 0.96 * (q ** 4) * min(1.0, abs(cy) * 2.2) * min(1.0, (1 - abs(sx)) * 6)
            fila.append(bm.verts.new((sx * 0.94, rad * cy * (1 - prof), rad * cz)))
        rejilla.append(fila)
    for i in range(NS):
        for j in range(NT):
            bm.faces.new((rejilla[i][j], rejilla[i + 1][j], rejilla[i + 1][(j + 1) % NT], rejilla[i][(j + 1) % NT]))
    interna = malla_bm(bm, 'interna')
    parte('Membrana interna y crestas', interna, '#b8421f', 0.9, 0.45, corte=True)
    mat_ = esfera(0.9, (0.93, 0.4, 0.4), seg=40, anillos=20)
    parte('Matriz mitocondrial', mat_, '#f8d7b0', 0.22, 0.4, corte=True)
    # matriz: gránulos y ADN mitocondrial
    gr = [esfera(0.035, loc=(random.uniform(-.75, .75), random.uniform(-.1, .1), random.uniform(-.18, .18)), seg=8, anillos=6) for _ in range(22)]
    parte('Ribosomas y gránulos de la matriz', gr, '#3a2a24', 1, 0.6)
    adn = toro(0.09, 0.012, loc=(0.15, 0.0, 0.0), rot=(0.5, 0.9, 0), seg=32, seg2=6)
    parte('ADN mitocondrial', adn, '#fff3a6', 1, 0.4, brillo=0.25)
    cerrar('mitocondria')
mito()

# Núcleo: envoltura doble con poros, cromatina y nucléolo
def nucleo():
    e1 = esfera(1.0, seg=48, anillos=24); ruido(e1, 0.015, 0.6)
    parte('Envoltura nuclear (membrana externa)', e1, '#a78bd4', 0.40, 0.4, corte=True)
    e2 = esfera(0.955, seg=48, anillos=24)
    parte('Envoltura nuclear (membrana interna)', e2, '#7b4bb7', 0.55, 0.4, corte=True)
    poros = [toro(0.06, 0.016, loc=tuple(Vector(p) * 0.985), rot=tuple(Vector((0, 0, 1)).rotation_difference(Vector(p)).to_euler()), seg=14, seg2=6) for p in fib(64)]
    parte('Poros nucleares', poros, '#2f1f52', 1, 0.5)
    nuc = esfera(0.27, loc=(0.12, -0.05, 0.08), seg=32, anillos=16); ruido(nuc, 0.05, 0.25)
    parte('Nucléolo', nuc, '#4b1f86', 1, 0.7)
    cr = []
    for s in range(7):
        pts = pasea(16, (0.62, 0.62, 0.62), 0.38, semilla=s + 3)
        cr.append(tubo(pts, 0.022, res=6))
    parte('Cromatina (ADN)', cr, '#e8d44a', 1, 0.45, brillo=0.1)
    cerrar('nucleo')
nucleo()

# Retículo endoplasmático rugoso: cisternas apiladas con ribosomas
def rer():
    hojas = []; rib = []
    rr = random.Random(5)
    for k in range(6):
        f = rr.uniform(0, 6.28)
        o = placa(1.9 - k * 0.06, 1.25 - k * 0.04, 34, 22, ondas=lambda u, v, f=f: 0.04 * math.sin(u * 5 + f) * math.cos(v * 4 + f) + 0.025 * math.sin(v * 7 + f), grosor=0.028)
        o.location = (0, 0, k * 0.24); hojas.append(o)
        # ribosomas sobre la cara superior
        for _ in range(34):
            u = rr.uniform(-.85, .85); v = rr.uniform(-.85, .85)
            if u * u + v * v > .8: continue
            z = 0.04 * math.sin(u * 5 + f) * math.cos(v * 4 + f) + 0.025 * math.sin(v * 7 + f)
            rib.append(esfera(0.03, loc=((u * (1.9 - k * .06)) / 2, (v * (1.25 - k * .04)) / 2, k * 0.24 + z + 0.03), seg=7, anillos=5))
            rib.append(esfera(0.03, loc=((-u * (1.9 - k * .06)) / 2, (-v * (1.25 - k * .04)) / 2, k * 0.24 + (0.04 * math.sin(-u * 5 + f) * math.cos(-v * 4 + f) + 0.025 * math.sin(-v * 7 + f)) - 0.03), seg=7, anillos=5))
    parte('Cisternas del retículo', hojas, '#5aa0cf', 1, 0.5)
    conn = []
    for k in range(5):   # rampas que unen una cisterna con la siguiente: es una sola red continua
        for sg, yy in ((1, 0.18), (-1, -0.22)):
            hx = (1.9 - k * 0.06) / 2 * 0.88
            conn.append(tubo([(sg * hx, yy, k * 0.24), (sg * (hx + 0.14), yy, k * 0.24 + 0.12), (sg * hx, yy, (k + 1) * 0.24)], 0.035, res=6))
    conn.append(tubo([(-0.85, 0.0, 0.0), (-1.1, 0.02, -0.1), (-1.38, 0.0, -0.28)], 0.05, res=6))
    parte('Conexiones entre cisternas y con la envoltura nuclear', conn, '#4a8fc0', 1, 0.5)
    parte('Ribosomas', rib, '#d94f3d', 1, 0.5)
    cerrar('rer')
rer()

# Retículo liso: red de túbulos
def rel():
    tubs = []; nodos = []
    for s in range(6):
        pts = pasea(10, (0.9, 0.5, 0.5), 0.55, semilla=40 + s)
        tubs.append(tubo(pts, 0.05, res=8))
        for p in (pts[0], pts[-1]): nodos.append(esfera(0.07, loc=p, seg=12, anillos=8))
    parte('Túbulos del retículo liso', tubs + nodos, '#8fc4ea', 0.92, 0.35)
    cerrar('rel')
rel()

# Aparato de Golgi: pila de sáculos curvos con vesículas
def golgi():
    sac = []
    for k in range(6):
        w = 1.7 - abs(k - 2.4) * 0.12
        o = placa(w, 1.0 - 0.03 * k, 30, 18, ondas=lambda u, v: 0.015 * math.sin(u * 8) * math.cos(v * 5), grosor=0.04, curva=0.3)
        o.location = (0, 0, k * 0.25); sac.append(o)
    parte('Cisternas cis (reciben desde el RE)', sac[:3], '#f2a73f', 1, 0.4)
    parte('Cisternas trans (despachan hacia afuera)', sac[3:], '#e0832a', 1, 0.4)
    ves = []
    for i in range(14):
        a = random.uniform(-0.95, 0.95); y = random.uniform(-0.45, 0.45); z = random.uniform(-0.1, 1.3)
        ves.append(esfera(random.uniform(0.045, 0.09), loc=(a * (1.05 if a > 0 else 1.05), y, z + 0.05), seg=12, anillos=8))
    parte('Vesículas de transporte', ves, '#f7d38c', 0.95, 0.35)
    cerrar('golgi')
golgi()

# Lisosoma: vesícula con enzimas digestivas
def liso():
    s = esfera(1, seg=48, anillos=24); ruido(s, 0.01, 0.8)
    parte('Membrana del lisosoma', s, '#9bd17b', 0.42, 0.3, corte=True)
    g = [esfera(random.uniform(0.07, 0.14), loc=tuple(Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))).normalized() * random.uniform(0, .6)), seg=12, anillos=8) for _ in range(16)]
    parte('Enzimas digestivas', g, '#3c6e22', 1, 0.5)
    cerrar('lisosoma')
liso()

# Centriolos: dos cilindros de 9 tripletes de microtúbulos, en ángulo recto
def centriolo():
    def uno(rot, loc):
        objs = []; rueda = []
        for k in range(9):
            a = k * 2 * math.pi / 9
            t = (-math.sin(a), math.cos(a)); n = (math.cos(a), math.sin(a))
            inc = math.radians(40)
            for j in range(3):   # A (completo), B y C (incompletos), alineados con una inclinación de unos 40°
                d = 0.05 * j
                x = 0.27 * n[0] + d * (math.cos(inc) * t[0] + math.sin(inc) * n[0]); y = 0.27 * n[1] + d * (math.cos(inc) * t[1] + math.sin(inc) * n[1])
                objs.append(cilindro(0.026 if j == 0 else 0.022, 1.0, loc=(x, y, 0), seg=10))
            rueda.append(cilindro(0.008, 0.25, loc=(0.135 * n[0], 0.135 * n[1], -0.45), rot=(0, 0, 0), seg=6))
            rueda[-1].rotation_euler = (math.pi / 2, 0, a + math.pi / 2)
        hub = cilindro(0.04, 0.05, loc=(0, 0, -0.45), seg=12)
        em = nuevo(bpy.data.meshes.new('vacio'), 'grupo')
        for o in objs + rueda + [hub]: o.parent = em
        em.rotation_euler = Euler(rot); em.location = loc
        bpy.context.view_layer.update()
        return objs, rueda + [hub]
    a1, r1 = uno((0, 0, 0), (0, 0, 0))
    b1, r2 = uno((math.pi / 2, 0, 0), (0, 0.66, 0.0))
    parte('Tripletes de microtúbulos (centriolo 1)', a1, '#e3b33a', 1, 0.4)
    parte('Tripletes de microtúbulos (centriolo 2)', b1, '#c9961d', 1, 0.4)
    parte('Rueda de carreta (base de cada centriolo)', r1 + r2, '#8a6508', 1, 0.5)
    cerrar('centriolo')
centriolo()

# Vacuola: vesícula grande con agua y solutos
def vacu():
    s = esfera(1, seg=48, anillos=24); ruido(s, 0.012, 0.9)
    parte('Tonoplasto (membrana de la vacuola)', s, '#8ec9ee', 0.38, 0.2, corte=True)
    d = [esfera(random.uniform(0.03, 0.06), loc=tuple(Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))).normalized() * random.uniform(0.1, .85)), seg=8, anillos=6) for _ in range(26)]
    parte('Agua, sales y nutrientes disueltos', d, '#2e7db5', 0.9, 0.3)
    cerrar('vacuola')
vacu()

# Cloroplasto: doble membrana, grana (pilas de tilacoides) y lamelas
def cloro():
    s1 = esfera(1, (1.0, 0.55, 0.45), seg=56, anillos=28)
    parte('Membrana externa', s1, '#7ccf5a', 0.36, 0.3, corte=True)
    s2 = esfera(0.94, (1.0, 0.55, 0.45), seg=56, anillos=28)
    parte('Membrana interna', s2, '#4aa02d', 0.5, 0.3, corte=True)
    grana = []; lam = []
    cen = [(-0.55, 0.12, 0.05), (-0.2, -0.15, 0.12), (0.15, 0.1, -0.1), (0.5, -0.05, 0.08), (-0.35, 0.05, -0.18), (0.35, -0.2, -0.05), (0.0, 0.2, 0.1)]
    for (cx, cy, cz) in cen:
        for k in range(9):
            grana.append(cilindro(0.115, 0.02, loc=(cx, cy + (k - 4) * 0.032, cz), rot=(math.pi / 2, 0, 0), seg=18))
    parte('Grana: pilas de tilacoides (aquí está la clorofila)', grana, '#1f7d2a', 1, 0.4)
    for i in range(len(cen) - 1):
        a = cen[i]; b = cen[i + 1]
        lam.append(tubo([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.03, (a[2] + b[2]) / 2 + 0.05), b], 0.014, res=6))
    parte('Lamelas del estroma', lam, '#2fa23a', 1, 0.4)
    ad = toro(0.07, 0.01, loc=(0.2, 0.28, -0.1), rot=(1.2, 0.3, 0), seg=24, seg2=6)
    alm = esfera(0.09, loc=(-0.7, -0.18, -0.08), seg=14, anillos=8)
    parte('ADN del cloroplasto', ad, '#fff3a6', 1, 0.4, brillo=0.25)
    parte('Gránulo de almidón', alm, '#f5f1d8', 1, 0.5)
    cerrar('cloroplasto')
cloro()

# Ribosoma: subunidades mayor y menor con ARNm y proteína naciente
def ribo():
    g = esfera(0.5, (1.0, 0.78, 0.8), loc=(0, 0, -0.18), seg=32, anillos=16); ruido(g, 0.04, 0.3)
    parte('Subunidad mayor', g, '#e2693f', 1, 0.5)
    p = esfera(0.35, (1.0, 0.55, 0.85), loc=(0.05, 0, 0.25), seg=32, anillos=16); ruido(p, 0.04, 0.3)
    parte('Subunidad menor', p, '#f2c14e', 1, 0.5)
    arn = tubo([(-0.95, 0.0, 0.05), (-0.4, 0.03, 0.12), (0.0, 0.0, 0.05), (0.45, 0.02, 0.12), (0.95, 0.0, 0.05)], 0.022, res=6)
    parte('ARN mensajero (que lee el ribosoma)', arn, '#4a90e2', 1, 0.4)
    prot = [esfera(0.05, loc=(-0.15 - i * 0.12, -0.02 + 0.03 * math.sin(i), -0.5 - i * 0.07), seg=10, anillos=8) for i in range(8)]
    parte('Proteína que se está fabricando', prot, '#3dbf88', 1, 0.4)
    cerrar('ribosoma')
ribo()

# Membrana celular: bicapa de fosfolípidos con proteína de canal
def membrana():
    cab = []; col = []; cab2 = []; col2 = []
    rr = random.Random(2)
    for i in range(12):
        for j in range(7):
            x = (i - 5.5) * 0.15 + (0.065 if j % 2 else 0); y = (j - 3) * 0.14
            if abs(x) < 0.17 and abs(y) < 0.17: continue   # espacio de la proteína
            for s, (L, Lc) in enumerate([(1, (cab, col)), (-1, (cab2, col2))]):
                z0 = s and -1 or 1
            # capa superior
            cab.append(esfera(0.06, loc=(x, y, 0.25), seg=8, anillos=6))
            for dx in (-0.018, 0.018):
                col.append(cilindro(0.016, 0.21, loc=(x + dx, y, 0.135), seg=6))
            # capa inferior
            cab2.append(esfera(0.06, loc=(x + 0.02, y, -0.25), seg=8, anillos=6))
            for dx in (-0.018, 0.018):
                col2.append(cilindro(0.016, 0.21, loc=(x + 0.02 + dx, y, -0.135), seg=6))
    chol = []
    for (x, y) in [(-.62, .2), (-.18, -.3), (.3, .18), (.7, -.2), (-.45, -.38), (.05, .35), (.52, .38)]:
        chol.append(cilindro(0.028, 0.2, loc=(x, y, 0.14), seg=8)); chol.append(esfera(0.04, loc=(x, y, 0.25), seg=8, anillos=6))
    parte('Colesterol (en las células animales)', chol, '#d97706', 1, 0.5)
    parte('Cabezas hidrofílicas (cara externa)', cab, '#f2c14e', 1, 0.4)
    parte('Cabezas hidrofílicas (cara interna, hacia el citoplasma)', cab2, '#f2c14e', 1, 0.4)
    parte('Colas hidrofóbicas', col + col2, '#e9b44c', 1, 0.5)
    can = []
    for k in range(8):   # 8 hélices en anillo: queda un poro (lumen) vacío en el centro
        a = k * math.pi / 4
        can.append(cilindro(0.045, 0.74, loc=(0.15 * math.cos(a), 0.15 * math.sin(a), 0), seg=10))
    parte('Proteína de canal (con poro central)', can, '#3a7bd5', 0.95, 0.35)
    gl = []
    for (x, y) in [(0.55, 0.2), (-0.45, -0.3), (0.2, -0.5), (-0.6, 0.35)]:
        pts = [(x, y, 0.3), (x + 0.03, y + 0.04, 0.42), (x - 0.03, y + 0.1, 0.52), (x + 0.04, y + 0.16, 0.62)]
        gl.append(tubo(pts, 0.012, res=6))
        for p in pts[1:]: gl.append(esfera(0.03, loc=p, seg=8, anillos=6))
    parte('Glucoproteínas / glucolípidos', gl, '#e46aa0', 1, 0.4)
    cerrar('membrana')
membrana()

# Pared celular vegetal: capas cruzadas de microfibrillas de celulosa
def pared():
    capas = []
    for L in range(4):
        ang = L * math.pi / 4
        fib_ = []
        for k in range(17):
            off = (k - 8) * 0.115
            c = cilindro(0.032, 2.0, seg=10)
            c.rotation_euler = (0, math.pi / 2, ang)
            c.location = (-off * math.sin(ang), off * math.cos(ang), L * 0.09)
            fib_.append(c)
        capas += fib_
        parte('Capa %d de microfibrillas de celulosa' % (L + 1), fib_, ['#d8b27a', '#c99a5b', '#dec08a', '#bf8e4f'][L], 1, 0.6)
    cerrar('pared')
pared()

# Nucleoide bacteriano: ADN circular enrollado
def nucleoide():
    pts = pasea(36, (0.7, 0.45, 0.45), 0.55, semilla=90)
    t = tubo(pts, 0.04, cerrado=True, res=8)
    parte('Cromosoma circular (ADN)', t, '#8b5cc7', 1, 0.4)
    cerrar('nucleoide')
nucleoide()

def plasmido():
    t = [toro(0.5, 0.06, rot=(0, 0, 0), seg=40, seg2=10), toro(0.32, 0.045, loc=(0.9, 0.1, 0), rot=(0.9, 0.4, 0), seg=40, seg2=10)]
    parte('ADN circular extra', t, '#b07ae8', 1, 0.4)
    cerrar('plasmido')
plasmido()

# Flagelo: filamento helicoidal con motor basal
def flagelo():
    pts = []
    for i in range(60):
        t = i / 59
        pts.append((t * 4.0, 0.07 * math.sin(t * 22) * min(1, t * 4), 0.07 * math.cos(t * 22) * min(1, t * 4)))
    f = tubo(pts, 0.045, res=8)
    parte('Filamento', f, '#9a7b52', 1, 0.5)
    base = [cilindro(0.04, 0.5, loc=(-0.1, 0, 0), rot=(0, math.pi / 2, 0), seg=12),
            toro(0.1, 0.03, loc=(-0.25, 0, 0), rot=(0, math.pi / 2, 0)), toro(0.1, 0.03, loc=(-0.05, 0, 0), rot=(0, math.pi / 2, 0)),
            toro(0.16, 0.025, loc=(-0.35, 0, 0), rot=(0, math.pi / 2, 0))]
    parte('Cuerpo basal (motor)', base, '#5f4a2c', 1, 0.5)
    cerrar('flagelo')
flagelo()

def pili():
    pl = []
    for k in range(7):
        a = (k - 3) * 0.28
        pts = [(0, 0, 0), (0.4 * math.cos(a), 0.4 * math.sin(a), 0.03 * k), (0.8 * math.cos(a), 0.8 * math.sin(a) + 0.03 * math.sin(k), 0.02)]
        pl.append(tubo(pts, 0.022, res=6))
    parte('Pili (fimbrias)', pl, '#a98b62', 1, 0.5)
    cerrar('pili')
pili()

with open(SALIDA, 'w', encoding='utf-8') as f:
    f.write('/* GENERADO por herramientas/blender/organelos.py (Blender): no editar a mano.\n   Organelos 3D de «Las partes de la célula». Mallas cuantizadas (int16 ÷ 20000, extensión máxima 1) en base64. */\n')
    f.write('window.CEL3D_DATOS=' + json.dumps(ORG, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('OK', SALIDA)
