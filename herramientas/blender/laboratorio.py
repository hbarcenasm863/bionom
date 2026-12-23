"""Experimentos de laboratorio en 3D para BioNom (Blender, sin interfaz).
Uso:  python herramientas/blender/laboratorio.py [escena …]        (con «pip install bpy»)
      blender -b -P herramientas/blender/laboratorio.py -- [escena …]
Sin nombres genera todas. Cada escena sale en su propio archivo lab3d/<escena>.js para que cada página
descargue solo lo suyo. Las piezas se escriben con «y» hacia arriba, igual que en three.js.
Cada pieza es una malla {e: escala, i: índices, p: [forma0, forma1…]}; las que traen varias formas
(cuello de cisne, globo, tallo, placa) usan los mismos vértices y lab3d.js pasa de una a otra."""
import bpy, bmesh, math, struct, base64, json, os, random, sys
from mathutils import Vector, Matrix

pi = math.pi
V = Vector

# ───────────── utilidades ─────────────
def torno(perfil, seg=40, desde=0.0, hasta=2 * pi):
    """Superficie de revolución alrededor de «y»; perfil = [(radio, altura)…]."""
    bm = bmesh.new(); cerrado = abs(hasta - desde - 2 * pi) < 1e-6
    n = seg if cerrado else seg + 1
    anillos = []
    for r, y in perfil:
        if r < 1e-6: anillos.append([bm.verts.new((0, y, 0))])
        else: anillos.append([bm.verts.new((r * math.cos(desde + (hasta - desde) * k / seg), y, r * math.sin(desde + (hasta - desde) * k / seg))) for k in range(n)])
    for a, b in zip(anillos, anillos[1:]):
        for k in range(seg):
            k2 = (k + 1) % n
            if len(a) == 1 and len(b) == 1: continue
            if len(a) == 1: bm.faces.new((a[0], b[k], b[k2]))
            elif len(b) == 1: bm.faces.new((a[k], b[0], a[k2]))
            else: bm.faces.new((a[k], b[k], b[k2], a[k2]))
    return bm

def suave(P, n):
    """Curva Catmull-Rom por los puntos P, con n puntos por tramo."""
    P = [V(p) for p in P]; Q = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]; out = []
    for i in range(1, len(Q) - 2):
        a, b, c, d = Q[i - 1:i + 3]
        for k in range(n):
            t = k / n
            out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [P[-1]]

def tubo(pts, r, seg=14, tapas=False):
    """Tubo por una línea de puntos; r = número o función de t (0 a 1)."""
    bm = bmesh.new(); pts = [V(p) for p in pts]; n = len(pts); an = []
    tan = [(pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized() for i in range(n)]
    ref = V((0, 0, 1)) if abs(tan[0].z) < 0.9 else V((1, 0, 0))
    u = tan[0].cross(ref).normalized()
    for i in range(n):
        u = (u - tan[i] * u.dot(tan[i])).normalized(); w = tan[i].cross(u)
        rr = r(i / (n - 1)) if callable(r) else r
        an.append([bm.verts.new(pts[i] + (u * math.cos(2 * pi * k / seg) + w * math.sin(2 * pi * k / seg)) * rr) for k in range(seg)])
    for a, b in zip(an, an[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    if tapas: bm.faces.new(an[0][::-1]); bm.faces.new(an[-1])
    return bm

def modificar(bm, *mods):
    """Aplica modificadores de Blender [(tipo, {atributos})…] y devuelve la malla resultante."""
    me = bpy.data.meshes.new('m'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('o', me); bpy.context.scene.collection.objects.link(ob)
    for tipo, at in mods:
        m = ob.modifiers.new(tipo, tipo)
        for k, v in at.items(): setattr(m, k, v)
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); ev = ob.evaluated_get(dg)
    out = bmesh.new(); out.from_mesh(ev.to_mesh()); ev.to_mesh_clear(); bpy.data.objects.remove(ob)
    return out

def caja(dx, dy, dz, bisel=0.04, seg=3):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bmesh.ops.scale(bm, vec=(dx, dy, dz), verts=bm.verts)
    return modificar(bm, ('BEVEL', dict(width=bisel, segments=seg))) if bisel else bm

def silueta(P, ancho, bisel=0.04):
    """Extruye un contorno plano (x,y) a lo largo de z y le redondea los bordes."""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, -ancho / 2)) for x, y in P])
    g = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, ancho), verts=[v for v in g['geom'] if isinstance(v, bmesh.types.BMVert)])
    return modificar(bm, ('BEVEL', dict(width=bisel, segments=2, limit_method='ANGLE', angle_limit=0.6)))

def esfera(r=1.0, u=20, v=12, esc=(1, 1, 1), pos=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=r)
    bmesh.ops.scale(bm, vec=esc, verts=bm.verts); bmesh.ops.translate(bm, vec=pos, verts=bm.verts); return bm

def mover(bm, pos=(0, 0, 0), rot=None, esc=None):
    M = Matrix.Translation(pos)
    if rot: M = M @ Matrix.Rotation(rot[1], 4, rot[0])
    if esc: M = M @ Matrix.Diagonal((*esc, 1))
    bm.transform(M); return bm

def unir(*bms):
    out = bmesh.new(); me = bpy.data.meshes.new('u')
    for b in bms:
        b.to_mesh(me); out.from_mesh(me); b.free()
    return out

def cilindro(r, h, seg=32, bisel=0.02):
    b = min(bisel, r * .5, h * .5)
    return torno([(0, 0), (r - b, 0), (r, b), (r, h - b), (r - b, h), (0, h)], seg)

def perilla(r, h, dientes, hondo):
    """Perilla estriada (eje en z), como las de un microscopio."""
    bm = bmesh.new(); n = dientes * 4; an = []
    for y, k in ((0, .94), (.12 * h, 1), (.88 * h, 1), (h, .92)):
        an.append([bm.verts.new((k * (r - (hondo if j % 4 in (2, 3) else 0)) * math.cos(2 * pi * j / n), k * (r - (hondo if j % 4 in (2, 3) else 0)) * math.sin(2 * pi * j / n), y)) for j in range(n)])
    for a, b in zip(an, an[1:]):
        for j in range(n): bm.faces.new((a[j], a[(j + 1) % n], b[(j + 1) % n], b[j]))
    bm.faces.new(an[0][::-1]); bm.faces.new(an[-1]); return bm

def hoja(largo, ancho, caida=0.35, n=8):
    """Hoja con nervio hundido, acostada hacia +x."""
    bm = bmesh.new(); F = []
    for i in range(n + 1):
        t = i / n; w = ancho * math.sin(pi * min(1, t ** .8)) ** .8 if 0 < t < 1 else 0.004
        y = largo * (.28 * math.sin(t * pi * .55) - caida * t * t)
        F.append([bm.verts.new((largo * t, y + .22 * abs(s) * w, s * w)) for s in (-1, -.5, 0, .5, 1)])
    for a, b in zip(F, F[1:]):
        for k in range(4): bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    return modificar(bm, ('SUBSURF', dict(levels=1, render_levels=1)))

def organico(bms, voxel, suaviza=6, reduce=0.5):
    return modificar(unir(*bms), ('REMESH', dict(mode='VOXEL', voxel_size=voxel)), ('SMOOTH', dict(factor=.5, iterations=suaviza)), ('DECIMATE', dict(ratio=reduce)))

def b64(b): return base64.b64encode(bytes(b)).decode()
def pieza(bm, *formas, partir=True):
    """Triangula, separa las aristas vivas (para que se vean filos) y empaca."""
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]) if partir else None
    if partir and not formas:
        ar = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.7]
        if ar: bmesh.ops.split_edges(bm, edges=ar)
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.verts.ensure_lookup_table(); bm.verts.index_update()
    P = [[v.co.copy() for v in bm.verts]] + [[v.co.copy() for v in f.verts] for f in formas]
    assert len(P[0]) < 65536 and all(len(q) == len(P[0]) for q in P)
    e = 32000 / max(abs(c) for q in P for v in q for c in v)
    idx = bytearray()
    for f in bm.faces: idx += struct.pack('<3H', *[v.index for v in f.verts])
    return {'e': round(e, 3), 'i': b64(idx), 'p': [b64(b''.join(struct.pack('<3h', *[int(round(c * e)) for c in v]) for v in q)) for q in P]}

# ───────────── piezas comunes ─────────────
def matraz(r, cuello, alto, y0=0.0):
    """Perfil de un matraz de fondo redondo: esfera de radio r y cuello."""
    a0 = math.asin(cuello / r); P = [(r * math.sin(a), y0 + r - r * math.cos(a)) for a in [k * (pi - a0 * 1.35) / 22 for k in range(23)]]
    yb = P[-1][1]; P += [(cuello * 1.08, yb + .05 * r), (cuello, yb + .16 * r), (cuello, yb + alto)]
    return P
def liquido(r, nivel, y0=0.0, m=.955):
    """Líquido dentro de una esfera de radio r, lleno hasta «nivel» (fracción del diámetro)."""
    q = r * m; am = math.acos(1 - 2 * nivel); P = [(q * math.sin(a), y0 + r - q * math.cos(a)) for a in [k * am / 14 for k in range(15)]]
    return P + [(0, P[-1][1])]
def mechero():
    return {'mec_base': pieza(torno([(0, 0), (.36, 0), (.38, .03), (.36, .08), (.14, .13), (.1, .16), (0, .16)], 32)),
            'mec_tubo': pieza(unir(torno([(.075, .14), (.075, .72), (.055, .72), (.055, .5)], 20), torno([(.1, .22), (.115, .25), (.115, .36), (.1, .39)], 20),
                              tubo([(-.08, .2, 0), (-.3, .2, 0), (-.42, .19, 0)], .035, 10)))}
def llama():
    f = lambda a, b: torno([(0, 0), (.055 * a, .03 * b), (.095 * a, .14 * b), (.085 * a, .26 * b), (.045 * a, .42 * b), (.012 * a, .54 * b), (0, .58 * b)], 16)
    return pieza(f(1, 1), f(.8, 1.25), partir=False)
def tripode(h, r):
    pat = [tubo([(r * .8 * math.cos(a), h, r * .8 * math.sin(a)), (r * 1.15 * math.cos(a), 0, r * 1.15 * math.sin(a))], .022, 8, True) for a in (pi / 2, pi / 2 + 2.094, pi / 2 + 4.189)]
    an = tubo([(r * .82 * math.cos(2 * pi * k / 36), h, r * .82 * math.sin(2 * pi * k / 36)) for k in range(37)], .026, 8)
    return pieza(unir(an, *pat))
def mesa(dx, dz): return pieza(mover(caja(dx, .1, dz, .03), (0, -.05, 0)))
def maceta():
    return {'maceta': pieza(torno([(0, 0), (.24, 0), (.26, .02), (.34, .42), (.38, .42), (.39, .52), (.35, .52), (.33, .46), (0, .46)], 32)),
            'tierra': pieza(mover(esfera(.335, 24, 8, (1, .12, 1)), (0, .46, 0)))}

# ───────────── escenas ─────────────
def e_microscopio():
    d = {}
    # base en forma de herradura redondeada, con columna y brazo en «C»
    d['base'] = pieza(silueta([(-1.05, 0), (1.05, 0), (1.05, .2), (.9, .3), (-.6, .34), (-1.05, .34)], 1.35, .07))
    d['brazo'] = pieza(silueta([(-.98, .3), (-.42, .3), (-.5, .75), (-.62, 1.2), (-.64, 1.75), (-.5, 2.25), (-.1, 2.55), (.36, 2.62), (.36, 2.98), (-.2, 2.98), (-.68, 2.78), (-1.0, 2.35), (-1.12, 1.8), (-1.1, 1.1)], .44, .07))
    # cabezal y tubo ocular inclinado
    cab = unir(mover(cilindro(.34, .42, 36, .06), (.12, 2.9, 0)))
    d['cabezal'] = pieza(cab)
    dirn = V((-.62, .78, 0)).normalized(); o = V((.05, 3.2, 0)); q = V((0, 1, 0)).rotation_difference(dirn).to_matrix().to_4x4()
    t = torno([(.0, 0), (.2, 0), (.2, .1), (.155, .14), (.155, .72), (0, .72)], 32); t.transform(Matrix.Translation(o) @ q); d['tubo'] = pieza(t)
    t = torno([(.0, .72), (.19, .72), (.2, .75), (.2, .98), (.17, 1.03), (.12, 1.03), (.11, .99), (0, .99)], 32); t.transform(Matrix.Translation(o) @ q); d['ocular'] = pieza(t)
    # revólver: disco cuyo eje local es -y (hacia abajo); los objetivos se cuelgan en lab3d.js
    d['revolver'] = pieza(unir(torno([(0, .16), (.2, .16), (.3, .1), (.32, 0), (.29, -.1), (.12, -.15), (0, -.15)], 40), perilla_aro(.325, .07)))
    # objetivos: origen en la rosca, apuntan hacia -y. Largos distintos y aro de color aparte (parfocales)
    for n, L, p in ((4, .52, .1), (10, .74, .075), (40, .9, .05), (100, .915, .038)):
        d['obj%d' % n] = pieza(torno([(0, .02), (.115, .02), (.125, -.02), (.125, -.3), (.135, -.31), (.135, -L * .72), (.11, -L * .8), (p + .03, -L * .95), (p, -L), (p * .7, -L), (p * .6, -L + .02), (0, -L + .02)], 28))
        d['aro%d' % n] = pieza(torno([(.1262, -.2), (.13, -.2), (.13, -.27), (.1262, -.27)], 28))
    # platina (se mueve): placa con agujero, pinzas, carro y condensador con diafragma
    b = caja(1.36, .07, 1.2, .02); cil = cilindro(.13, .4, 28, .001); mover(cil, (0, -.2, 0))
    d['platina'] = pieza(booleana(b, cil))
    d['soporte'] = pieza(unir(mover(caja(.34, .22, .4, .04), (-.78, -.13, 0)), mover(caja(.16, .3, .3, .03), (-.68, -.12, 0))))
    cl = lambda s: tubo(suave([(-.5, .045, s * .42), (-.45, .1, s * .42), (-.2, .075, s * .36), (.05, .068, s * .32), (.12, .085, s * .31)], 6), .018, 8, True)
    d['pinzas'] = pieza(unir(cl(1), cl(-1), mover(cilindro(.045, .07, 16), (-.5, .035, .42)), mover(cilindro(.045, .07, 16), (-.5, .035, -.42))))
    d['condensador'] = pieza(unir(torno([(0, -.05), (.1, -.05), (.17, -.12), (.17, -.26), (.21, -.27), (.21, -.34), (.15, -.35), (0, -.35)], 32)))
    d['palanca'] = pieza(unir(tubo([(.18, -.305, 0), (.42, -.305, 0)], .016, 8, True), esfera(.035, 12, 8, pos=(.43, -.305, 0))))
    # lámpara
    d['lampara'] = pieza(torno([(0, .3), (.26, .3), (.27, .33), (.25, .42), (.2, .44), (.19, .42), (0, .42)], 32))
    d['lente'] = pieza(mover(esfera(.19, 24, 10, (1, .3, 1)), (0, .42, 0)))
    # tornillos: macrométrico grande y estriado; micrométrico pequeño, en el mismo eje
    d['macro'] = pieza(unir(perilla(.27, .16, 26, .018)))
    d['micro'] = pieza(unir(perilla(.145, .13, 20, .012)))
    d['marca'] = pieza(caja(.022, .09, .012, .004, 1))
    # lámina con laminilla, entera y rota en pedazos
    lam = lambda: caja(.95, .022, .32, .004, 1)
    d['lamina'] = pieza(lam()); d['laminilla'] = pieza(caja(.27, .008, .27, .002, 1)); d['muestra'] = pieza(mover(esfera(.1, 20, 6, (1, .05, .9)), (0, .013, 0)))
    ped = []; random.seed(4)
    for k, (a0, a1) in enumerate(((.2, 1.5), (1.5, 2.9), (2.9, 4.1), (4.1, 5.3), (5.3, 6.483))):
        c = lam()
        for a, s in ((a0, 1), (a1, -1)):
            bmesh.ops.bisect_plane(c, geom=c.verts[:] + c.edges[:] + c.faces[:], plane_co=(.01, 0, .01), plane_no=(-math.sin(a) * s, 0, math.cos(a) * s), clear_inner=True)
            bmesh.ops.holes_fill(c, edges=c.edges[:])
        m = (a0 + a1) / 2; mover(c, (.035 * math.cos(m), .012 + .015 * random.random(), .035 * math.sin(m)), (V((math.sin(m), 0, -math.cos(m))), .09 * (random.random() - .2)))
        ped.append(c)
    d['rota'] = pieza(unir(*ped))
    d['haz'] = pieza(torno([(.12, 0), (.055, 1)], 28), partir=False)
    return d
def perilla_aro(r, h):
    bm = bmesh.new(); n = 120; an = []
    for y in (-h, h): an.append([bm.verts.new(((r + (.012 if j % 4 < 2 else 0)) * math.cos(2 * pi * j / n), y, (r + (.012 if j % 4 < 2 else 0)) * math.sin(2 * pi * j / n))) for j in range(n)])
    for j in range(n): bm.faces.new((an[0][j], an[1][j], an[1][(j + 1) % n], an[0][(j + 1) % n]))
    return bm
def booleana(a, b):
    obs = []
    for x in (a, b):
        bmesh.ops.recalc_face_normals(x, faces=x.faces[:]); me = bpy.data.meshes.new('b'); x.to_mesh(me); x.free(); o = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(o); obs.append(o)
    m = obs[0].modifiers.new('b', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = obs[1]; m.solver = 'EXACT'
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); ev = obs[0].evaluated_get(dg); out = bmesh.new(); out.from_mesh(ev.to_mesh()); ev.to_mesh_clear()
    for o in obs: bpy.data.objects.remove(o)
    return out

CISNE = [(0, 0), (.16, .02), (.34, 1.05), (.52, 2.15), (.7, 1.95), (.84, .9), (1, .62)]   # (posición, ángulo desde la vertical)
def linea_cisne(u, L=2.7, n=56):
    def ang(s):
        for (a, x), (b, y) in zip(CISNE, CISNE[1:]):
            if s <= b: t = (s - a) / (b - a); t = t * t * (3 - 2 * t); return x + (y - x) * t
        return CISNE[-1][1]
    p = V((0, 0, 0)); out = [p.copy()]
    for k in range(n):
        a = ang((k + .5) / n) * u; p = p + V((math.sin(a), math.cos(a), 0)) * (L / n); out.append(p.copy())
    return out
def e_pasteur():
    d = {**mechero(), 'llama': llama(), 'tripode': tripode(.98, .5), 'mesa': mesa(5.0, 2.2)}
    P = matraz(.8, .15, .22); d['matraz'] = pieza(torno(P, 48), partir=False)
    d['caldo'] = pieza(torno(liquido(.8, .5), 40))
    rad = lambda t: .15 - .075 * min(1, t / .3)          # el cuello se adelgaza al estirarlo con calor
    F = [tubo(linea_cisne(u), rad, 16) for u in (0, .25, .5, .75, 1)]; d['cuello'] = pieza(F[0], *F[1:], partir=False)
    d['cuello_y'] = P[-1][1]
    Q = linea_cisne(1); d['curva'] = [[round(c, 3) for c in q[:2]] for q in Q]
    return d

def planta():
    ta = [tubo(suave([(0, 0, 0), (.02, .3, .01), (-.02, .62, 0), (.01, .95, .02)], 6), lambda t: .032 - .014 * t, 10, True)]; h = []
    for y, a, L in ((.2, .3, .42), (.28, 2.5, .44), (.4, 4.4, .42), (.52, 1.3, .4), (.62, 3.4, .38), (.74, 5.3, .33), (.84, .6, .28), (.9, 2.4, .24), (.94, 4.3, .2)):
        x = hoja(L, L * .24); mover(x, (0, 0, 0), (V((0, 0, 1)), .45)); mover(x, (0, y, 0), (V((0, 1, 0)), a)); h.append(x)
    return ta, h
def e_priestley():
    ta, h = planta()
    d = {'mesa': mesa(4.2, 2.3), 'plato': pieza(torno([(0, 0), (1.5, 0), (1.53, .04), (1.5, .09), (0, .09)], 64)), **maceta(), 'tallo': pieza(unir(*ta)), 'hojas': pieza(unir(*h))}
    d['campana'] = pieza(torno([(1.4, 0), (1.4, .05), (1.33, .08), (1.33, 1.25)] + [(1.33 * math.cos(a), 1.25 + .95 * math.sin(a)) for a in [k * pi / 2 / 14 for k in range(1, 14)]] + [(.12, 2.2), (.09, 2.26), (.17, 2.34), (.19, 2.43), (.13, 2.53), (0, 2.56)], 56), partir=False)
    d['vela'] = pieza(torno([(0, 0), (.25, 0), (.27, .05), (.2, .06), (.13, .06), (.13, .62), (.1, .65), (.05, .62), (0, .62)], 28))
    d['pabilo'] = pieza(tubo([(0, .6, 0), (.005, .68, 0), (.015, .73, 0)], .012, 6, True)); d['llama'] = llama()
    # ratón: esferas fundidas con remallado de Blender
    cuerpo = [esfera(.2, 20, 12, (1.35, .92, .95), (-.05, .2, 0)), esfera(.17, 20, 12, (1.1, 1, 1), (-.16, .19, 0)), esfera(.12, 16, 10, (1.25, 1, .95), (.24, .25, 0)), esfera(.06, 12, 8, (1.4, .9, .9), (.37, .22, 0))]
    cuerpo += [esfera(.05, 10, 8, (1.5, .55, .8), (x, .03, z)) for x, z in ((.16, .1), (.16, -.1), (-.18, .14), (-.18, -.14))]
    d['raton'] = pieza(organico(cuerpo, .022, 5, .45))
    d['orejas'] = pieza(unir(*[mover(esfera(.075, 14, 8, (.22, 1, .9)), (.19, .385, s * .085), (V((0, 1, 0)), s * .5)) for s in (1, -1)]))
    d['cola'] = pieza(tubo(suave([(-.33, .15, 0), (-.46, .07, .05), (-.6, .04, .14), (-.68, .04, .28)], 6), lambda t: .024 - .018 * t, 8, True))
    d['ojos'] = pieza(unir(*[esfera(.018, 10, 8, pos=(.32, .285, s * .078)) for s in (1, -1)])); d['nariz'] = pieza(esfera(.02, 10, 8, pos=(.448, .222, 0)))
    return d

def e_miller():
    d = {**mechero(), 'llama': llama(), 'mesa': mesa(5.4, 1.9)}
    fx, fy, fr = -1.35, 1.05, .52; sx, sy, sr = 1.15, 3.3, .62
    hervidor = mover(torno(matraz(fr, .11, .12), 40), (fx, fy, 0)); esf = mover(esfera(sr, 40, 24), (sx, sy, 0))
    d['hervidor'] = pieza(hervidor, partir=False); d['esfera'] = pieza(esf, partir=False)
    d['agua'] = pieza(mover(torno(liquido(fr, .55), 36), (fx, fy, 0)))
    vapor = suave([(fx, fy + 1.1, 0), (fx, 2.3, 0), (fx, 3.0, 0), (fx + .25, 3.3, 0), (fx + .9, 3.3, 0), (sx - sr * .98, 3.3, 0)], 8)
    baja = suave([(sx, sy - sr * .98, 0), (sx, 2.3, 0), (sx, 1.6, 0), (sx, .95, 0), (sx, .55, 0), (sx - .12, .32, 0), (sx - .3, .25, 0), (sx - .48, .32, 0), (sx - .6, .55, 0), (sx - .62, .95, 0), (sx - .85, 1.22, 0), (sx - 1.3, 1.32, 0), (fx + fr * .9, 1.36, 0)], 8)
    d['tubos'] = pieza(unir(tubo(vapor, .07, 14), tubo(baja, .07, 14)), partir=False)
    tr = [p for p in baja if p.y < .72 and p.x > sx - .7]; d['trampa'] = pieza(tubo(tr, .058, 12, True))
    d['camisa'] = pieza(mover(torno([(.075, 0), (.17, .04), (.2, .1), (.2, .98), (.17, 1.04), (.075, 1.08)], 28), (sx, 1.32, 0)), partir=False)
    d['bocas'] = pieza(unir(tubo([(sx + .18, 1.5, 0), (sx + .42, 1.5, 0)], .04, 10), tubo([(sx + .18, 2.2, 0), (sx + .42, 2.2, 0)], .04, 10)))
    d['electrodos'] = pieza(unir(*[tubo([(sx + s * .5, sy + .95, 0), (sx + s * .3, sy + .5, 0), (sx + s * .09, sy + .05, 0)], .022, 8, True) for s in (1, -1)]))
    d['tapones'] = pieza(unir(*[mover(cilindro(.07, .14, 16), (sx + s * .36, sy + .56, 0), (V((0, 0, 1)), -s * .42)) for s in (1, -1)]))
    pie = [mover(caja(.9, .07, .7, .02), (-.1, .035, -.5)), tubo([(-.1, .05, -.5), (-.1, 4.1, -.5)], .03, 10, True), tubo([(-.1, 3.3, -.5), (-.1, 3.3, -.09)], .025, 8, True), tubo([(-.1, 1.75, -.5), (sx, 1.75, -.24)], .025, 8, True), tubo([(-.1, 2.05, -.5), (fx, 2.05, -.08)], .025, 8, True)]
    d['soporte'] = pieza(unir(*pie)); d['tripode'] = pieza(mover(desempaca_tripode(fy, .36), (fx, 0, 0)))
    R = lambda q: [[round(c, 3) for c in p[:2]] for p in q]
    d['ruta'] = R(vapor[::4] + [V((sx - .2, sy + .1, 0)), V((sx, sy - .3, 0))] + baja[::4])
    return d
def desempaca_tripode(h, r):
    pat = [tubo([(r * .8 * math.cos(a), h, r * .8 * math.sin(a)), (r * 1.15 * math.cos(a), 0, r * 1.15 * math.sin(a))], .02, 8, True) for a in (pi / 2, pi / 2 + 2.094, pi / 2 + 4.189)]
    return unir(tubo([(r * .82 * math.cos(2 * pi * k / 32), h + .06, r * .82 * math.sin(2 * pi * k / 32)) for k in range(33)], .024, 8), *pat)

def e_levadura():
    d = {'mesa': mesa(4.0, 2.0)}
    # 1 cm = 0,13 unidades: la botella mide unos 20 cm y el globo se infla a escala
    d['botella'] = pieza(torno([(0, .02), (.36, 0), (.42, .04), (.43, .1), (.43, 1.45), (.41, 1.62), (.33, 1.85), (.2, 2.1), (.155, 2.25), (.155, 2.5), (.18, 2.51), (.18, 2.56), (.145, 2.57)], 48), partir=False)
    d['liquido'] = pieza(torno([(0, .035), (.35, .02), (.4, .06), (.41, .11), (.41, .78), (0, .78)], 40)); d['espuma'] = pieza(torno([(0, .77), (.405, .77), (.407, .8), (.4, .86), (.3, .875), (0, .87)], 40))
    # globo: 4 formas con los mismos vértices, de vacío y caído a inflado; radios .27, .38 y .5 = 2, 2,9 y 3,8 cm a escala
    def globo(k):
        bm = bmesh.new(); an = []; n = 26; seg = 28
        for i in range(n + 1):
            t = i / n
            if t < .16: r, y = .17, -.12 + t / .16 * .16
            else:
                a = (t - .16) / .84 * (pi - .2) + .2
                R = (.24, .27, .38, .5)[k]; r = max(.0, R * math.sin(a)); y = .04 + R * .98 - R * math.cos(a) * (1.0 if k else 1.25)
                if a < .9: r = max(r, .17 * (1 - (a - .2) / .7) + r * (a - .2) / .7)
            an.append([V((r * math.cos(2 * pi * j / seg), y, r * math.sin(2 * pi * j / seg) * (.45 if k == 0 and t > .3 else 1))) for j in range(seg)])
        fl = 1.0 if k == 0 else 0
        for i, A in enumerate(an):
            t = max(0, i / n - .3) / .7
            for v in A:
                if fl: v.x, v.y = v.x + .42 * t * t, v.y - .34 * t * t      # se dobla hacia un lado
        W = [[bm.verts.new(v) for v in A] for A in an]
        for a, b in zip(W, W[1:]):
            for j in range(seg): bm.faces.new((a[j], b[j], b[(j + 1) % seg], a[(j + 1) % seg]))
        return bm
    G = [globo(k) for k in range(4)]; d['globo'] = pieza(G[0], *G[1:], partir=False)
    d['termo'] = pieza(torno([(0, 0), (.06, .02), (.075, .08), (.06, .15), (.045, .18), (.045, 1.95), (.03, 2.0), (0, 2.01)], 20), partir=False)
    d['bulbo'] = pieza(torno([(0, .02), (.045, .035), (.055, .08), (.045, .13), (.016, .16), (.016, .2), (0, .2)], 16)); d['columna'] = pieza(cilindro(.016, 1, 10, .001))
    d['rayas'] = pieza(unir(*[mover(caja(.05 if k % 2 else .08, .008, .01, 0), (.03, .2 + k * .115, .045)) for k in range(15)]))
    d['base_termo'] = pieza(torno([(0, 0), (.2, 0), (.21, .03), (.18, .09), (.08, .1), (.08, .02), (0, .02)], 28)); d['cubo'] = pieza(caja(.2, .2, .2, .02))
    return d

def linea_tallo(u, L=1.5, n=36):
    p = V((0, 0, 0)); out = [p.copy()]
    for k in range(n):
        s = (k + .5) / n; t = max(0, min(1, (s - .28) / .55)); a = 1.05 * u * t * t * (3 - 2 * t); p = p + V((math.sin(a), math.cos(a), 0)) * (L / n); out.append(p.copy())
    return out
def e_fototropismo():
    d = {'mesa': mesa(4.6, 2.0)}
    U = (0, .5, 1); F = [tubo(linea_tallo(u), lambda t: .062 - .018 * t, 14, True) for u in U]; d['tallo'] = pieza(F[0], *F[1:], partir=False)
    d['punta'] = [[round(c, 4) for c in linea_tallo(u)[-1][:2]] + [round(1.05 * u, 4)] for u in U]
    d['linea'] = [[[round(c, 3) for c in p[:2]] for p in linea_tallo(u)[::3]] for u in U]
    d['hojas'] = pieza(unir(*[mover(hoja(.56, .2, .1), (0, 0, 0), (V((0, 1, 0)), a)) for a in (.75, pi + .75)], *[mover(mover(hoja(.26, .07, -.3), (0, 0, 0), (V((0, 0, 1)), .7)), (0, .02, 0), (V((0, 1, 0)), a)) for a in (2.3, pi + 2.3)]))
    d['vaso'] = pieza(torno([(0, .02), (.5, 0), (.53, .03), (.6, 1.12), (.62, 1.15)], 44), partir=False)
    d['tierra'] = pieza(torno([(.0, .04), (.49, .03), (.51, .06), (.575, .98), (.4, 1.0), (.15, 1.03), (0, 1.03)], 40))
    random.seed(3); ra = [tubo(suave([(0, 0, .0), (.02, -.3, .02), (-.02, -.6, 0), (.01, -.84, .01)], 6), lambda t: .042 - .034 * t, 10, True)]
    for k in range(9):
        y = -.14 - .066 * k; a = k * 2.4; L = .3 - .018 * k; ra.append(tubo(suave([(0, y, 0), (L * .5 * math.cos(a), y - .05, L * .5 * math.sin(a)), (L * math.cos(a), y - .16, L * math.sin(a))], 4), lambda t: .015 - .011 * t, 6, True))
    d['raiz'] = pieza(unir(*ra))
    d['lampara'] = pieza(torno([(.0, .3), (.1, .3), (.12, .24), (.16, .14), (.36, -.12), (.35, -.13), (.14, .12), (.0, .14)], 32)); d['bombillo'] = pieza(esfera(.13, 20, 12, (1, 1.15, 1), (0, -.02, 0)))
    return d

def e_reactivos():
    d = {'mesa': mesa(4.4, 2.0)}
    d['tubo'] = pieza(torno([(.21 * math.sin(a), .21 - .21 * math.cos(a)) for a in [k * pi / 2 / 9 for k in range(10)]] + [(.21, 2.05), (.245, 2.08), (.245, 2.12), (.215, 2.13)], 36), partir=False)
    f = lambda h: [(.192 * math.sin(a), .215 - .192 * math.cos(a)) for a in [k * pi / 2 / 9 for k in range(10)]] + [(.192, h), (0, h)]
    d['liquido'] = pieza(torno(f(1.2), 32)); d['capa'] = pieza(torno([(0, 1.0), (.193, 1.0), (.193, 1.2), (0, 1.2)], 32))
    b = caja(3.3, .09, .78, .025)
    for k in range(4): b = booleana(b, mover(cilindro(.262, .4, 32, .001), (-1.2 + .8 * k, -.2, 0)))
    d['bandeja'] = pieza(b); d['gradilla'] = pieza(unir(mover(caja(3.3, .1, .78, .025), (0, .05, 0)), *[mover(caja(.1, 1.45, .78, .025), (s * 1.62, .75, 0)) for s in (1, -1)]))
    d['gotero'] = pieza(torno([(.018, 0), (.022, .02), (.05, .22), (.052, .75), (.075, .78), (.075, .84), (.05, .85)], 20), partir=False); d['reactivo'] = pieza(torno([(0, .02), (.016, .03), (.042, .23), (.043, .55), (0, .55)], 16))
    d['pera'] = pieza(torno([(.06, .8), (.1, .86), (.115, 1.0), (.09, 1.18), (.05, 1.25), (0, 1.27)], 24)); d['gota'] = pieza(torno([(0, -.05), (.035, -.03), (.04, 0), (.02, .045), (0, .085)], 14))
    return d

def e_papa():
    d = {'mesa': mesa(5.8, 1.9)}
    d['vaso'] = pieza(torno([(0, .015), (.33, 0), (.36, .03), (.36, 1.0), (.39, 1.03)], 40), partir=False); d['liquido'] = pieza(torno([(0, .03), (.32, .02), (.345, .05), (.345, .84), (0, .84)], 36))
    random.seed(2); c = cilindro(.13, .52, 28, .015); c = modificar(c, ('SUBSURF', dict(levels=1, render_levels=1, subdivision_type='SIMPLE')))
    for v in c.verts: v.co += V((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))) * .004
    d['papa'] = pieza(c); return d

def e_arteria():
    L = 5.0; a0, a1 = 2.85, 7.63; d = {}      # el corte deja ver por dentro
    def cap(ri, re, x0=0, x1=0):                          # tubo grueso cortado, a lo largo de x
        P = [(ri, -L / 2 - x0), (re, -L / 2 - x0), (re, L / 2 + x1), (ri, L / 2 + x1), (ri, -L / 2 - x0)]; b = torno(P, 44, a0, a1)
        bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); bmesh.ops.holes_fill(b, edges=[e for e in b.edges if e.is_boundary]); b.transform(Matrix.Rotation(-pi / 2, 4, 'Z')); return b
    d['adventicia'] = pieza(cap(1.24, 1.34)); d['media'] = pieza(cap(1.045, 1.24, .14, .14)); d['intima'] = pieza(cap(1.0, 1.045, .24, .24))
    def placa(r):
        b = bmesh.new(); nx, na = 60, 40; S = []
        for cara in (0, 1):
            def q(i, j):
                th = a0 + (a1 - a0) * j / na; a = th + i * .07
                g = 1.0 if cara == 0 else (min(.97, r + .035 * (math.sin(5 * a + i * .5) + math.sin(3 * a - i * .37))) if r < 1 else .9995)
                return b.verts.new((-L / 2 - .24 + (L + .48) * i / nx, -g * math.cos(th), g * math.sin(th)))
            S.append([[q(i, j) for j in range(na + 1)] for i in range(nx + 1)])
        A, B = S
        for i in range(nx):
            for j in range(na): b.faces.new((A[i][j], A[i][j + 1], A[i + 1][j + 1], A[i + 1][j])); b.faces.new((B[i][j], B[i + 1][j], B[i + 1][j + 1], B[i][j + 1]))
            for j in (0, na): b.faces.new((A[i][j], A[i + 1][j], B[i + 1][j], B[i][j]))
        for i in (0, nx):
            for j in range(na): b.faces.new((A[i][j], A[i][j + 1], B[i][j + 1], B[i][j]))
        return b
    d['placa'] = pieza(placa(1), placa(.5), partir=False)
    d['globulo'] = pieza(torno([(0, -.022), (.05, -.03), (.1, -.05), (.14, -.045), (.16, 0), (.14, .045), (.1, .05), (.05, .03), (0, .022)], 20), partir=False)
    return d

def barril(ri, re, h, corte=.8, seg=26):
    """Canal de la membrana: barril con el frente (+z) abierto para que se vea pasar lo que cruza el poro."""
    b = min(.05, (re - ri) * .4); P = [(ri, -h / 2 + b), (ri + b, -h / 2), (re - b, -h / 2), (re, -h / 2 + b), (re * .93, 0), (re, h / 2 - b), (re - b, h / 2), (ri + b, h / 2), (ri, h / 2 - b), (ri * .85, 0), (ri, -h / 2 + b)]
    m = torno(P, seg, pi / 2 + corte, pi / 2 + 2 * pi - corte); bmesh.ops.remove_doubles(m, verts=m.verts, dist=1e-5)
    bmesh.ops.holes_fill(m, edges=[e for e in m.edges if e.is_boundary]); return m

def e_neurona():
    d = {}; R = random.Random(11); cx = -2.15
    # soma y dendritas ramificadas, fundidas con el remallado de Blender
    B = [esfera(.4, 24, 16, (1, .95, .8), (cx, 0, 0)), tubo([(cx + .2, 0, 0), (cx + .45, 0, 0), (cx + .75, 0, 0)], lambda t: .24 - .16 * t, 14, True)]
    def rama(p, a, L, r, niv):
        z = R.uniform(-.35, .35); pts = [p]
        for k in range(4): a += R.uniform(-.28, .28); pts.append(pts[-1] + V((math.cos(a), math.sin(a), z * .6)) * (L / 4))
        B.append(tubo(suave(pts, 4), lambda t: r * (1 - .6 * t), 9, True))
        if niv:
            for s in (1, -1): rama(pts[-1], a + s * R.uniform(.3, .6), L * .62, r * .5, niv - 1)
            rama(pts[2], a + R.choice((1, -1)) * .75, L * .5, r * .4, 0)
    for a in (1.25, 1.95, 2.7, 3.5, 4.25, 5.0): rama(V((cx + .3 * math.cos(a), .3 * math.sin(a), 0)), a, .62, .105, 2)
    d['soma'] = pieza(organico(B, .026, 4, .3)); d['nucleo'] = pieza(esfera(.17, 20, 14, pos=(cx, 0, .05)))
    d['axon'] = pieza(tubo([(-1.55 + .1 * k, 0, 0) for k in range(35)], .075, 14, True))
    # un segmento de mielina (centrado, a lo largo de x), con las vueltas marcadas en los extremos
    P = [(.08, -.29), (.12, -.29), (.125, -.265), (.15, -.265), (.155, -.24), (.18, -.235), (.19, -.18), (.19, .18), (.18, .235), (.155, .24), (.15, .265), (.125, .265), (.12, .29), (.08, .29)]
    m = torno(P, 28); m.transform(Matrix.Rotation(-pi / 2, 4, 'Z')); d['mielina'] = pieza(m)
    T = []
    for y, z in ((.42, .1), (.15, -.18), (-.14, .2), (-.42, -.05)):
        T += [tubo(suave([(1.8, 0, 0), (2.05, y * .35, z * .4), (2.3, y * .85, z), (2.5, y, z)], 6), lambda t: .06 - .025 * t, 10, True), esfera(.095, 14, 10, (1.1, 1, 1), (2.56, y, z))]
    d['terminales'] = pieza(organico(T, .02, 2, .45))
    d['canal'] = pieza(barril(.085, .23, .66)); d['compuerta'] = pieza(esfera(.088, 16, 10, (1, .55, 1)))
    d['bomba'] = pieza(organico([esfera(.27, 18, 12, (1, .95, .9), (0, -.12, 0)), esfera(.2, 16, 10, (1.15, .9, .9), (.06, .2, 0)), esfera(.17, 14, 10, (1, 1, 1), (-.18, -.32, .02)), esfera(.17, 14, 10, (1, 1, 1), (.19, -.33, 0))], .03, 4, .5))
    return d

def e_sinapsis():
    d = {}; a0, a1 = pi / 2 + 1.05, pi / 2 + 2 * pi - 1.05      # el frente queda abierto
    def cascara(P, g=.06):
        """Pared con grosor g a partir del perfil exterior."""
        Q = []
        for i, (r, y) in enumerate(P):
            a, b = P[max(0, i - 1)], P[min(len(P) - 1, i + 1)]; tx, ty = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, ty) or 1; Q.append((max(0.0, r - g * ty / L if ty else r), y + g * tx / L))
        return P, Q
    ext = [(.30, 2.6), (.30, 2.0), (.34, 1.75), (.5, 1.5), (.8, 1.28), (1.05, 1.05), (1.18, .8), (1.2, .58), (1.1, .42), (.95, .36), (.5, .35), (0.0, .35)]
    inte = [(.24, 2.6), (.24, 2.0), (.28, 1.79), (.46, 1.56), (.77, 1.34), (1.0, 1.09), (1.12, .8), (1.14, .6), (1.06, .475), (.93, .42), (.5, .41), (0.0, .41)]
    def pared(e, i):
        # las dos caras del corte se cierran con cuadros entre la pared de afuera y la de adentro
        e = [(max(0, p[0]), p[1]) for p in suave([(r, y, 0) for r, y in e], 4)]; i = [(max(0, p[0]), p[1]) for p in suave([(r, y, 0) for r, y in i], 4)]
        m = torno(e + i[::-1] + [e[0]], 48, a0, a1); n = len(e); k = 2 * n + 1
        for a in (a0, a1):
            pe = [m.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in e]; pi_ = [m.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in i]
            for j in range(n - 1): m.faces.new((pe[j], pe[j + 1], pi_[j + 1], pi_[j]))
        bmesh.ops.remove_doubles(m, verts=m.verts, dist=1e-5); return m
    d['boton'] = pieza(pared(ext, inte))
    e2 = [(0.0, -.2), (.6, -.2), (1.1, -.22), (1.3, -.3), (1.36, -.45), (1.28, -.7), (1.1, -.95), (1.0, -1.3)]; i2 = [(0.0, -.26), (.6, -.26), (1.08, -.28), (1.24, -.345), (1.3, -.46), (1.22, -.68), (1.04, -.93), (.94, -1.3)]
    d['post'] = pieza(pared(e2, i2))
    d['mito'] = pieza(modificar(esfera(.2, 20, 12, (1.5, .8, .8)), ('SUBSURF', dict(levels=0, render_levels=0))))
    d['cresta'] = pieza(unir(*[mover(esfera(.12, 14, 8, (.18, 1, 1)), (x, 0, .05)) for x in (-.16, -.08, 0, .08, .16)]))
    d['vesicula'] = pieza(esfera(.135, 18, 12)); d['receptor'] = pieza(barril(.05, .14, .3, .85, 20)); d['compuerta'] = pieza(esfera(.055, 12, 8, (1, .55, 1)))
    d['bloqueo'] = pieza(caja(.13, .1, .13, .025, 2))
    return d

def e_nefrona():
    d = {}; C = V((-1.55, 1.55, 0)); R = random.Random(5)
    # glomérulo: un solo capilar hecho ovillo (entra y sale por la izquierda)
    ov = [C + V((-.42, .12, 0))]
    for k in range(1, 40):
        t = k / 40; a = t * 2 * pi * 5.0; b = t * 2 * pi * 2.0
        ov.append(C + V((.3 * math.cos(b) * (.55 + .45 * math.cos(a)), .3 * math.sin(a), .3 * math.sin(b) * (.55 + .45 * math.cos(a)))))
    ov.append(C + V((-.42, -.12, 0))); g = suave(ov, 4); d['glomerulo'] = pieza(tubo(g, .062, 9))
    af = suave([(-3.0, 2.3, 0), (-2.6, 2.15, 0), (-2.2, 1.85, 0), tuple(C + V((-.42, .12, 0)))], 8); d['aferente'] = pieza(tubo(af, lambda t: .13 - .045 * t, 14, True))
    # cápsula de Bowman: copa transparente alrededor del ovillo, con salida al túbulo por la derecha
    P = [(.10, -.60), (.13, -.55), (.24, -.49), (.38, -.36), (.49, -.17), (.52, .02), (.48, .22), (.37, .38), (.22, .46)]
    m = torno(P, 40); m.transform(Matrix.Translation(C) @ Matrix.Rotation(pi / 2, 4, 'Z')); d['capsula'] = pieza(m, partir=False)
    prox = [(-1.0, 1.55, 0), (-.8, 1.6, .05), (-.72, 1.9, .1), (-.5, 2.05, 0), (-.38, 1.8, -.12), (-.5, 1.5, -.05), (-.38, 1.22, .1), (-.1, 1.3, .12), (.0, 1.62, 0), (.18, 1.72, -.08), (.3, 1.45, 0), (.25, 1.05, 0)]
    asa = [(.22, .5, 0), (.22, -.3, 0), (.22, -1.1, 0), (.27, -1.5, 0), (.45, -1.68, 0), (.63, -1.5, 0), (.68, -1.1, 0), (.68, -.3, 0), (.68, .6, 0)]
    dist = [(.68, 1.15, 0), (.6, 1.5, .1), (.72, 1.85, .05), (.98, 1.9, -.05), (1.08, 1.6, -.08), (1.2, 1.35, 0), (1.42, 1.45, .05), (1.58, 1.35, 0)]
    col = [(1.62, .9, 0), (1.62, 0, 0), (1.62, -1.0, 0), (1.62, -2.1, 0)]
    todo = suave(prox + asa + dist + col, 6); n1 = 6 * len(prox); n2 = n1 + 6 * len(asa); n3 = n2 + 6 * len(dist)
    d['proximal'] = pieza(tubo(todo[:n1 + 1], .115, 16), partir=False); d['asa'] = pieza(tubo(todo[n1:n2 + 1], lambda t: .115 - .045 * math.sin(pi * min(1, t * 1.5)) ** .7 if t < .66 else .115, 16), partir=False)
    d['distal'] = pieza(tubo(todo[n2:n3 + 1], .115, 16), partir=False); d['colector'] = pieza(tubo([(1.62, 1.95, 0), (1.62, 1.6, 0)] + todo[n3:], lambda t: .15 + .03 * t, 18), partir=False)
    # capilares que acompañan al túbulo y recogen lo que se reabsorbe
    q = [tuple(C + V((-.42, -.12, 0))), (-2.15, 1.05, -.1), (-1.6, .75, -.2), (-1.0, .95, -.25), (-.85, 1.3, -.3), (-.95, 1.85, -.3), (-.6, 2.3, -.25), (-.2, 2.0, -.3), (-.2, 1.5, -.35), (-.12, 1.0, -.3), (-.03, .4, -.2), (-.03, -.4, -.2), (-.02, -1.2, -.2), (.1, -1.75, -.2), (.45, -1.98, -.2), (.82, -1.75, -.2), (.93, -1.2, -.2), (.93, -.4, -.2), (.93, .5, -.2), (.95, 1.1, -.3), (1.3, 1.75, -.3), (1.25, 2.15, -.2), (1.7, 2.35, -.1), (2.5, 2.4, 0)]
    cp = suave(q, 6); h = 6 * 12; d['capilar1'] = pieza(tubo(cp[:h + 1], .065, 11, True)); d['capilar2'] = pieza(tubo(cp[h:], lambda t: .065 + .06 * max(0, t * 2 - 1), 12, True))
    r = lambda L, k=1: [[round(c, 3) for c in p] for p in L[::k]]
    d['ruta'] = r(todo, 2); d['sangre'] = r(cp, 2); d['ovillo'] = r(af, 3) + r(g, 3); d['marcas'] = [round(x / (len(todo) - 1), 3) for x in (n1, n2, n3)]
    d['globulo'] = pieza(torno([(0, -.022), (.05, -.03), (.1, -.05), (.14, -.045), (.16, 0), (.14, .045), (.1, .05), (.05, .03), (0, .022)], 16), partir=False)
    return d

def cascaron(e, i, a0, a1, seg=40):
    """Pared gruesa abierta por el frente: perfil de afuera (e) y de adentro (i), con el corte cerrado."""
    e = [(max(0, p[0]), p[1]) for p in suave([(r, y, 0) for r, y in e], 3)]; i = [(max(0, p[0]), p[1]) for p in suave([(r, y, 0) for r, y in i], 3)]
    m = torno(e + i[::-1] + [e[0]], seg, a0, a1)
    for a in (a0, a1):
        A = [[m.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in L] for L in (e, i)]
        for j in range(len(e) - 1): m.faces.new((A[0][j], A[0][j + 1], A[1][j + 1], A[1][j]))
    bmesh.ops.remove_doubles(m, verts=m.verts, dist=1e-5); return m

def petalo(tubo_=False, n=22, m=10):
    """Pétalo hacia +x. Forma abierta (abejas) o en tubo (colibríes), con los mismos vértices."""
    bm = bmesh.new(); F = []
    for i in range(n + 1):
        t = i / n; w = .13 + .62 * math.sin(pi * min(1, t ** .75 * .93)) ** 1.1
        if t > .72: w *= math.sqrt(max(.004, 1 - ((t - .72) / .28) ** 2))
        if tubo_: r = .3 + .3 * sm_(t / .35) + .55 * max(0, t - .8) / .2 * .8; y = .05 + 1.95 * t - .25 * max(0, t - .85) / .15
        else: r = .26 + 1.6 * t ** 1.15; y = .05 + 1.25 * math.sin(t * 1.75) - .1 * t
        F.append([])
        for j in range(m + 1):
            s = 2 * j / m - 1; f = s * min(.66 if tubo_ else .74, w / max(r, .3)); on = .035 * math.sin(s * 9 + 1) * t * t
            F[-1].append(bm.verts.new((r * math.cos(f), y + (0 if tubo_ else .16 * s * s * t) + on, r * math.sin(f))))
    for a, b in zip(F, F[1:]):
        for k in range(m): bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    return bm
def sm_(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)

def flor_():
    d = {}; a0, a1 = pi / 2 + .8, pi / 2 + 2 * pi - .8
    d['petalo'] = pieza(petalo(), petalo(True))
    bm = bmesh.new(); F = []
    for i in range(9):
        t = i / 8; w = .17 * math.sin(pi * (.22 + .78 * t)) ** .8 if t < 1 else .004
        F.append([bm.verts.new((.24 + .75 * t, .02 - .32 * t * t + .1 * math.sin(t * 3) + .25 * s * s * w, s * w)) for s in (-1, -.5, 0, .5, 1)])
    for a, b in zip(F, F[1:]):
        for k in range(4): bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    d['sepalo'] = pieza(bm)
    d['pedunculo'] = pieza(unir(tubo(suave([(.12, -1.5, 0), (.05, -1.0, 0), (0, -.5, 0), (0, -.1, 0)], 6), .075, 14, True), torno([(0, -.32), (.09, -.3), (.2, -.14), (.32, -.02), (.3, .05), (0, .07)], 28)))
    d['ovario'] = pieza(cascaron([(0, .04), (.22, .06), (.35, .22), (.37, .42), (.28, .68), (.13, .86), (.085, .95)], [(0, .11), (.17, .13), (.28, .25), (.3, .42), (.22, .64), (.08, .82), (.045, .95)], a0, a1))
    d['estilo'] = pieza(cascaron([(.085, .95), (.075, 1.3), (.075, 1.8), (.09, 2.1)], [(.045, .95), (.042, 1.3), (.042, 1.8), (.05, 2.1)], a0, a1, 24))
    d['estigma'] = pieza(organico([esfera(.105, 14, 10, (1, .7, 1), (.12 * math.cos(a), 2.16, .12 * math.sin(a))) for a in (pi / 6, 5 * pi / 6, 3 * pi / 2)] + [torno([(.05, 2.06), (.1, 2.06), (.13, 2.14), (.1, 2.2), (.05, 2.18), (.05, 2.06)], 20)], .022, 3, .6))
    d['ovulo'] = pieza(esfera(.075, 14, 10, (1, 1.25, 1)))
    d['filamento'] = pieza(tubo(suave([(.36, .06, 0), (.42, .5, 0), (.55, 1.05, 0), (.68, 1.5, 0)], 6), .026, 10, True))
    d['antera'] = pieza(organico([esfera(.085, 14, 10, (.8, 1.7, .8), (.69, 1.6, z)) for z in (-.055, .055)], .02, 2, .6))
    d['nectario'] = pieza(esfera(.07, 14, 10, (1, .7, 1)))
    return d
def e_flor(): return flor_()
def e_polinizacion():
    d = flor_()
    # abeja mirando hacia +x
    d['ab_cuerpo'] = pieza(unir(esfera(.2, 20, 14, (1.05, .95, .95)), esfera(.25, 20, 14, (1.35, .85, .85), (-.44, -.04, 0))))
    fr = []
    for x, r in ((-.3, .2), (-.45, .213), (-.6, .182)):
        t = torno([(r * .8, -.035), (r + .008, -.035), (r + .012, 0), (r + .004, .035), (r * .8, .035)], 26); t.transform(Matrix.Translation((x, -.04, 0)) @ Matrix.Rotation(pi / 2, 4, 'Z')); fr.append(t)
    patas = [tubo(suave([(x, -.14, z * .1), (x + dx * .5, -.24, z * .24), (x + dx, -.42, z * .22)], 4), .018, 7, True) for x, dx in ((.1, .12), (0, 0), (-.1, -.12)) for z in (1, -1)]
    ant = [tubo(suave([(.36, .06, z * .05), (.46, .17, z * .1), (.56, .14, z * .13)], 4), .012, 7, True) for z in (1, -1)]
    d['ab_oscuro'] = pieza(unir(*fr, *patas, *ant, esfera(.135, 16, 12, (.85, 1.05, 1), (.27, 0, 0))))
    ala = lambda L, w: mover(esfera(1, 20, 8, (L / 2, .008, w / 2)), (0, 0, L / 2), ('Y', -pi / 2))
    d['ab_ala'] = pieza(unir(ala(.55, .2), mover(ala(.38, .15), (-.1, -.01, .0), ('Y', -.45))))
    # colibrí mirando hacia +x
    d['co_cuerpo'] = pieza(organico([esfera(.2, 18, 14, (1.5, 1, .95), (-.3, -.12, 0)), esfera(.155, 16, 12, (1.1, 1, 1), (.1, .12, 0)), esfera(.14, 14, 10, (1.2, 1, .9), (-.08, .02, 0)), esfera(.1, 14, 10, (1.8, .8, .8), (-.62, -.24, 0))], .028, 5, .5))
    d['co_pico'] = pieza(tubo([(.24, .11, 0), (.5, .08, 0), (.8, .02, 0)], lambda t: .026 - .018 * t, 9, True))
    d['co_gola'] = pieza(esfera(.115, 16, 10, (1.25, .85, .95), (.07, .035, 0)))
    d['co_cola'] = pieza(unir(*[mover(mover(esfera(1, 14, 8, (.28, .012, .055)), (-.27, 0, 0)), (-.72, -.3, 0), ('Y', a)) for a in (-.3, -.15, 0, .15, .3)]))
    bm = bmesh.new(); P = [(.1, 0), (.12, .3), (.05, .62), (-.1, .88), (-.2, .84), (-.24, .5), (-.2, .2), (-.12, 0)]
    f = bm.faces.new([bm.verts.new((x, 0, z)) for x, z in P]); d['co_ala'] = pieza(bm, partir=False)
    d['ojo'] = pieza(esfera(.028, 10, 8)); d['fruto'] = pieza(esfera(.1, 12, 10)); return d

def e_inmune():
    d = {}; R = random.Random(3)
    # piel: capas de células aplanadas arriba y altas abajo; un bloque por cada lado de la herida
    def bloque(s):
        B = []
        for f, (h, w) in enumerate(((.09, .5), (.11, .42), (.15, .34), (.19, .3), (.24, .25))):
            y = 1.32 - sum((.09, .11, .15, .19, .24)[:f]) - h / 2; x = 0; k = 0
            while x < 3.3:
                c = w * R.uniform(.9, 1.1) * (.55 if k == 0 and f % 2 else 1); k += 1
                if True:
                    for z in (-.42, 0, .42): B.append(mover(caja(c * .95, h * .92, .4, min(h, .16) * .3, 1), (s * (x + c / 2), y + R.uniform(-.008, .008), z + R.uniform(-.02, .02))))
                x += c
        return unir(*B)
    d['piel_i'] = pieza(bloque(-1)); d['piel_d'] = pieza(bloque(1))
    a0, a1 = pi / 2 + 1.0, pi / 2 + 2 * pi - 1.0
    v = torno([(.4, -3.4), (.4, 3.4), (.34, 3.4), (.34, -3.4), (.4, -3.4)], 36, a0, a1)
    for a in (a0, a1): v.faces.new([v.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in ((.4, -3.4), (.4, 3.4), (.34, 3.4), (.34, -3.4))])
    v.transform(Matrix.Rotation(-pi / 2, 4, 'Z')); d['vaso'] = pieza(v)
    d['bacteria'] = pieza(unir(mover(torno([(0, -.17), (.05, -.16), (.075, -.12), (.08, 0), (.075, .12), (.05, .16), (0, .17)], 14), rot=('Z', pi / 2)), *[tubo(suave([(-.15, y, z), (-.24, y * 2 + .03, z), (-.33, y * 2 - .03, z * 2), (-.43, y * 3 + .02, z * 2)], 4), .009, 5) for y, z in ((.02, .02), (-.02, -.02))]), partir=False)
    bola = lambda r, n, a: [esfera(r, 20, 14)] + [esfera(r * a, 12, 8, pos=tuple(V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized() * r * .86)) for _ in range(n)]
    d['neutrofilo'] = pieza(organico(bola(.27, 26, .24), .03, 3, .5)); d['nucleo_n'] = pieza(organico([esfera(.09, 12, 10, pos=p) for p in ((-.11, .05, .02), (0, -.07, .05), (.11, .05, 0))] + [tubo([(-.11, .05, .02), (0, -.07, .05), (.11, .05, 0)], .035, 8, True)], .02, 2, .6))
    B = bola(.4, 22, .24)
    for a in (.5, -.5, 2.3, 3.6, -1.6): B.append(tubo(suave([(.3 * math.cos(a), .3 * math.sin(a), 0), (.5 * math.cos(a + .1), .5 * math.sin(a + .1), .05), (.66 * math.cos(a + .25), .66 * math.sin(a + .25), .1)], 4), lambda t: .13 - .08 * t, 10, True))
    d['macrofago'] = pieza(organico(B, .035, 5, .45)); d['nucleo_m'] = pieza(modificar(esfera(.17, 16, 12, (1.25, .85, .8)), ('SMOOTH', dict(factor=.1, iterations=1))))
    d['linfocito'] = pieza(organico(bola(.23, 34, .13), .024, 2, .5)); d['nucleo_l'] = pieza(esfera(.165, 18, 12))
    d['celula'] = pieza(organico([caja(.8, .62, .6, .16, 3)], .045, 4, .6)); d['nucleo_c'] = pieza(esfera(.15, 16, 12))
    d['anticuerpo'] = pieza(unir(tubo([(0, -.11, 0), (0, 0, 0)], .02, 8, True), *[tubo([(0, 0, 0), (s * .075, .095, 0)], .02, 8, True) for s in (1, -1)]))
    d['virus'] = pieza(unir(esfera(.07, 12, 8), *[mover(esfera(.018, 7, 5), tuple(V((math.sin(b) * math.cos(a), math.cos(b), math.sin(b) * math.sin(a))) * .09)) for a, b in [(k * 2.4, math.acos(1 - 2 * (k + .5) / 16)) for k in range(16)]]))
    d['globulo'] = pieza(torno([(0, -.022), (.05, -.03), (.1, -.05), (.14, -.045), (.16, 0), (.14, .045), (.1, .05), (.05, .03), (0, .022)], 16), partir=False)
    return d

# ───────────── respiración celular ─────────────
MIT = dict(x=1.2, a=2.6, b=1.35, c=1.0, ai=2.4, bi=1.15)          # centro y medidas de la mitocondria
CRESTAS = [(1.35, 1, -.32), (2.0, -1, .32), (2.65, 1, -.32)]        # (x, 1 cuelga de arriba / -1 sube, altura de la punta)
def supr(x, a, b, e=2.7): return b * max(0, 1 - abs(x / a) ** e) ** (1 / e)
def medio_ovalo(a, b, c, n=64, m=14, e=2.7):
    """Rejilla de la mitad de atrás (z ≤ 0) de una cápsula ovalada."""
    F = []
    for j in range(m + 1):
        f = pi / 2 * j / m; r, z = math.cos(f), -c * math.sin(f)
        F.append([V((a * r * math.copysign(abs(math.cos(t)) ** (2 / e), math.cos(t)), b * r * math.copysign(abs(math.sin(t)) ** (2 / e), math.sin(t)), z)) for t in [2 * pi * k / n for k in range(n)]])
    return F
def coser(bm, F, cierra=True):
    G = [[bm.verts.new(p) for p in f] for f in F]
    for a, b in zip(G, G[1:]):
        for k in range(len(a) if cierra else len(a) - 1):
            k2 = (k + 1) % len(a)
            try: bm.faces.new((a[k], a[k2], b[k2], b[k]))
            except ValueError: pass
    return G
def contorno_interno(w=.19):
    """Línea de la membrana interna, plegada en crestas (en el plano del corte)."""
    a, b = MIT['ai'], MIT['bi']; P = []
    for lado in (1, -1):
        cr = sorted([(x - MIT['x'], t) for x, d, t in CRESTAS if d == lado], reverse=lado < 0)
        xs = [a * -math.cos(pi * k / 60) * lado for k in range(60)]; i = 0; L = []
        for x in xs:
            if i < len(cr) and (x - (cr[i][0] - lado * w)) * lado > -.03:
                cx, t = cr[i]; y0 = lado * supr(cx - lado * w, a, b); yt = t + lado * w
                for k in range(9): L.append((cx - lado * w, y0 + (yt - y0) * k / 8))
                for k in range(1, 10): L.append((cx - lado * w * math.cos(pi * k / 10), yt - lado * w * math.sin(pi * k / 10)))
                y1 = lado * supr(cx + lado * w, a, b)
                for k in range(9): L.append((cx + lado * w, yt + (y1 - yt) * k / 8))
                i += 1; salta = cx + lado * w
            elif not (i and (x - (cr[i - 1][0] + lado * w)) * lado < .03): L.append((x, lado * supr(x, a, b)))
        P += L
    for _ in range(2): P = [q for i in range(len(P)) for q in ((P[i][0] * .75 + P[(i + 1) % len(P)][0] * .25, P[i][1] * .75 + P[(i + 1) % len(P)][1] * .25), (P[i][0] * .25 + P[(i + 1) % len(P)][0] * .75, P[i][1] * .25 + P[(i + 1) % len(P)][1] * .75))]
    return P

def e_respiracion():
    d = {}; m = MIT
    bm = bmesh.new(); A = medio_ovalo(m['a'], m['b'], m['c']); B = medio_ovalo(m['a'] - .07, m['b'] - .07, m['c'] - .07)
    coser(bm, B[::-1] + A); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.002); d['externa'] = pieza(mover(bm, (m['x'], 0, 0)))
    P = contorno_interno(); n = len(P); t = .032; F = []
    N = []
    for i in range(n):
        dx, dy = P[(i + 1) % n][0] - P[i - 1][0], P[(i + 1) % n][1] - P[i - 1][1]; l = math.hypot(dx, dy) or 1; N.append((-dy / l, dx / l))
    def anillo(s, k):
        out = []
        for (x, y), (nx, ny) in zip(P, N):
            f = 1 - abs(x / m['ai']) ** 2.7 - abs(y / m['bi']) ** 2.7
            out.append(V((x + nx * t * k, y + ny * t * k, -s * .86 * max(0, f) ** .5)))
        return out
    bm = bmesh.new(); coser(bm, [anillo(s, 1) for s in (1, .66, .33, 0)] + [anillo(s, -1) for s in (0, .33, .66, 1)]); d['interna'] = pieza(mover(bm, (m['x'], 0, 0)))
    bm = bmesh.new(); coser(bm, medio_ovalo(m['ai'], m['bi'], .86)); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.002); d['matriz'] = pieza(mover(bm, (m['x'], 0, 0)), partir=False)
    L = []
    for x, s, y in CRESTAS:
        w = .165; y0 = s * (supr(x - m['x'], m['ai'], m['bi']) + .06); bm = bmesh.new()
        q = [(x - w, y0), (x + w, y0)] + [(x + w * math.cos(pi * k / 10), y + s * .19 - s * w * math.sin(pi * k / 10)) for k in range(11)]
        bm.faces.new([bm.verts.new((a, b, -.24)) for a, b in q]); L.append(bm)
    d['ranura'] = pieza(unir(*L), partir=False)
    # complejos de la cadena (cuatro formas distintas, atravesados en la membrana; el lado de la matriz queda en −x)
    R = random.Random(5)
    def bulto(L, vox=.022): return organico([esfera(r, 14, 10, pos=p) for r, p in L], vox, 3, .5)
    d['c1'] = pieza(bulto([(.085, (0, .04, 0)), (.085, (0, -.05, 0)), (.08, (.06, 0, 0)), (.075, (-.1, .06, .02)), (.08, (-.17, .09, 0)), (.06, (-.22, .13, .03))]))
    d['c2'] = pieza(bulto([(.06, (0, 0, 0)), (.075, (-.07, .02, 0)), (.055, (-.12, -.03, .02))]))
    d['c3'] = pieza(bulto([(.08, (0, .05, 0)), (.08, (0, -.05, 0)), (.07, (-.1, .06, 0)), (.07, (-.1, -.06, 0)), (.05, (.09, 0, .02))]))
    d['c4'] = pieza(bulto([(.09, (0, .02, 0)), (.07, (.06, -.04, 0)), (.075, (-.08, -.03, .02)), (.06, (-.02, .09, 0))]))
    # ATP sintasa: base en la membrana y tallo (giran) y cabeza de seis piezas (quieta), hacia −y
    d['rotor'] = pieza(unir(*[mover(cilindro(.032, .15, 10, .012), (.075 * math.cos(a), -.075, .075 * math.sin(a))) for a in [2 * pi * k / 10 for k in range(10)]], tubo([(0, -.05, 0), (.012, -.2, 0), (-.008, -.42, 0)], .03, 10, True), mover(esfera(.045, 10, 8, (1.5, .7, 1)), (.03, -.1, 0))))
    d['cabeza'] = pieza(organico([esfera(.1, 14, 10, (1, 1.25, 1), (.105 * math.cos(a), -.36, .105 * math.sin(a))) for a in [2 * pi * k / 6 for k in range(6)]], .02, 1, .5))
    d['estator'] = pieza(tubo(suave([(.13, .04, 0), (.17, -.12, 0), (.23, -.3, 0), (.16, -.5, 0)], 5), .02, 8, True))
    # rueda del ciclo de Krebs, con tres flechas
    L = []
    for k in range(3):
        a = 2 * pi * k / 3; L.append(tubo([(.4 * math.cos(a - q), .4 * math.sin(a - q), 0) for q in [.25 + 1.5 * j / 16 for j in range(17)]], .035, 10, True))
        L.append(mover(mover(torno([(0, .15), (.09, 0), (0, 0)], 16), rot=('Z', pi)), (.4 * math.cos(a - 1.72), .4 * math.sin(a - 1.72), 0), ('Z', a - 1.72)))
    d['rueda'] = pieza(unir(*L))
    # ATP: cuerpo y tres fosfatos; transportador de electrones
    d['atp'] = pieza(unir(mover(torno([(0, -.03), (.075, -.03), (.09, 0), (.075, .03), (0, .03)], 6), (-.1, 0, 0), ('X', pi / 2)), mover(torno([(0, -.025), (.05, -.025), (.06, 0), (.05, .025), (0, .025)], 5), (0, .02, 0), ('X', pi / 2))))
    d['fosfatos'] = pieza(unir(*[esfera(.04, 12, 8, pos=(.075 + .07 * k, .02 + .012 * (k % 2), 0)) for k in range(3)]))
    d['carro'] = pieza(caja(.26, .13, .12, .05, 4))
    # puerta (proteína de la membrana) por donde pasan la glucosa y el piruvato
    puerta = lambda h, r: torno([(r * .55, -h), (r, -h * .9), (r * .85, 0), (r, h * .9), (r * .55, h), (r * .42, 0), (r * .55, -h)], 18, pi * .0, pi)
    def acostada(b): b.transform(Matrix.Rotation(pi / 2, 4, 'Z')); return b
    d['puerta'] = pieza(mover(acostada(puerta(.17, .2)), esc=(1, 1, -1)))
    return d

# ───────────── del gen a la proteína ─────────────
def e_dogma():
    d = {}; R = random.Random(11)
    def nube_(n, e, r, z0=None, sem=3):
        q = random.Random(sem); L = []
        for k in range(n):
            f = math.acos(1 - 2 * (k + .5) / n); a = k * 2.39996; j = 1 + q.uniform(-.06, .06)
            L.append(esfera(r * q.uniform(.8, 1.2), 12, 8, pos=(e[0] * j * math.sin(f) * math.cos(a), e[1] * j * math.cos(f), e[2] * j * math.sin(f) * math.sin(a))))
        return L
    def plana(bm, z=0):
        for v in bm.verts:
            if v.co.z > z: v.co.z = z
        return bm
    d['base'] = pieza(caja(1, 1, 1, .14, 2))
    # helicasa: anillo de seis piezas alrededor de la hebra (eje x)
    d['helicasa'] = pieza(organico([esfera(.17, 16, 12, (1.3, 1, 1), (0, .27 * math.cos(a), .27 * math.sin(a))) for a in [2 * pi * k / 6 for k in range(6)]] + [esfera(.1, 12, 8, pos=(.17, .3 * math.cos(a + .3), .3 * math.sin(a + .3))) for a in [2 * pi * k / 6 for k in range(6)]], .03, 2, .4))
    # ADN polimerasa: forma de mano (palma atrás, dedos y pulgar a los lados), abierta hacia el frente
    d['polimerasa'] = pieza(organico([esfera(.26, 16, 12, (1.1, 1.15, .7), (0, 0, -.3)), esfera(.16, 14, 10, pos=(.24, .16, -.1)), esfera(.14, 14, 10, pos=(.27, .02, .02)), esfera(.12, 12, 8, pos=(.25, .24, .08)), esfera(.15, 14, 10, pos=(-.25, .1, -.1)), esfera(.13, 12, 8, pos=(-.27, .2, .05)), esfera(.15, 12, 8, pos=(0, -.27, -.16))], .032, 4, .45))
    d['arnpol'] = pieza(organico([esfera(.55, 18, 14, (1, 1.05, .6), (0, 0, -.42))] + [mover(b, (0, 0, -.38)) for b in nube_(24, (.52, .58, .28), .16, sem=4)] + [esfera(.42, 14, 10, (1, 1.1, .6), (0, 0, -.42))], .045, 4, .4))
    # envoltura nuclear: dos membranas unidas en el borde del poro, y el poro de ocho piezas; corte por la mitad (z ≤ 0)
    pf = [(3.9, .1), (.62, .1), (.5, .07), (.45, 0), (.5, -.07), (.62, -.1), (3.9, -.1), (3.9, -.05), (.64, -.05), (.55, 0), (.64, .05), (3.9, .05), (3.9, .1)]
    bm = torno(pf, 48, pi, 2 * pi)
    for v in bm.verts: v.co.z = max(v.co.z, -1.3)
    for i0 in (0, 1):
        s = -1 if i0 == 0 else 1
        for y in (.075, -.075):
            bm.faces.new([bm.verts.new((s * a, y + b, .001)) for a, b in ((.6, -.026), (3.9, -.026), (3.9, .026), (.6, .026))])
    d['envoltura'] = pieza(bm)
    L = []
    for k in range(5):
        a = pi + pi * k / 4
        for y in (.15, -.15): L.append(esfera(.1, 12, 8, (1, .8, 1), (.42 * math.cos(a), y, .42 * math.sin(a) - .02)))
        L.append(esfera(.075, 12, 8, (1, 1.6, 1), (.35 * math.cos(a), 0, .35 * math.sin(a) - .02)))
    d['poro'] = pieza(organico(L, .028, 2, .5))
    # ribosoma: subunidades abiertas por el frente para ver los ARNt
    g = nube_(70, (1.32, .98, .55), .22, sem=8) + [esfera(1, 24, 16, (1.3, .95, .5))] + [esfera(.24, 14, 10, pos=(-1.25, .75, -.25)), esfera(.2, 14, 10, pos=(1.35, .6, -.3)), esfera(.28, 14, 10, pos=(0, 1.08, -.25))]
    d['grande'] = pieza(plana(organico(g, .065, 3, .4)))
    p_ = nube_(46, (1.2, .24, .42), .17, sem=9) + [esfera(1, 24, 16, (1.2, .24, .4))] + [esfera(.22, 14, 10, pos=(-1.2, .1, -.1))]
    d['pequena'] = pieza(plana(organico(p_, .05, 3, .4)))
    # ARNt en forma de L: anticodón abajo (y = 0) y brazo aceptor arriba
    def helice(a, b, r, vueltas, n=30, fase=0):
        a, b = V(a), V(b); z = (b - a).normalized(); u = z.cross(V((0, 0, 1))).normalized(); w = z.cross(u)
        return [a + (b - a) * k / n + (u * math.cos(fase + 2 * pi * vueltas * k / n) + w * math.sin(fase + 2 * pi * vueltas * k / n)) * r for k in range(n + 1)]
    L = []
    for f in (0, pi): L += [tubo(helice((0, .16, 0), (0, .78, 0), .085, 1.15, 26, f), .033, 8, True)]
    for k in range(6): y = .22 + .1 * k; a = 2 * pi * 1.15 * (y - .16) / .62; L.append(tubo([(-.08 * math.sin(a), y, .08 * math.cos(a)), (.08 * math.sin(a), y, -.08 * math.cos(a))], .016, 6))
    L.append(tubo(suave([(-.085, .17, 0), (-.17, .08, 0), (-.2, .02, 0), (0, .0, -.05), (.2, .02, 0), (.17, .08, 0), (.085, .17, 0)], 5), .032, 8, True))
    for s in (-1, 1): L.append(tubo(suave([(s * .06, .76, 0), (s * .2, .74, .02), (s * .27, .82, .02), (s * .2, .9, .02), (s * .06, .86, 0)], 5), .032, 8, True))
    L.append(tubo(suave([(.0, .76, 0), (.03, .9, .03), (.08, .99, .02), (.1, 1.08, 0)], 5), .033, 8, True)); L.append(tubo(suave([(0, .78, 0), (-.05, .88, -.03), (.04, .97, -.03)], 5), .033, 8, True))
    d['arnt'] = pieza(unir(*L))
    d['factor'] = pieza(organico([esfera(.17, 14, 10, pos=(0, .2, 0)), esfera(.19, 14, 10, pos=(0, .45, 0)), esfera(.15, 14, 10, pos=(-.08, .7, 0)), esfera(.09, 12, 8, pos=(.06, .08, 0))], .03, 3, .5))
    d['capucha'] = pieza(torno([(0, .13), (.07, .11), (.11, .04), (.12, -.05), (.12, -.11), (.095, -.11), (.095, -.03), (0, .02)], 24))
    return d

# ───────────── sistema reproductor (esquema de frente; las piezas huecas van cortadas en z = 0) ─────────────
RX = lambda x, y, z=0: ((x - 200) / 70, (165 - y) / 70, z)          # del dibujo plano a unidades 3D
def pared(contorno, z0, prof, grosor, cortes=6):
    """Órgano hueco cortado de frente: contorno derecho [(x,y)…] de arriba abajo, girado media vuelta por detrás."""
    bm = bmesh.new(); seg = 28; n = len(contorno); dentro = []
    for i, (x, y) in enumerate(contorno):                            # contorno de adentro: corrido según la perpendicular
        (x0, y0), (x1, y1) = contorno[max(i - 1, 0)], contorno[min(i + 1, n - 1)]; l = math.hypot(x1 - x0, y1 - y0) or 1
        dentro.append((0, y - grosor) if i == 0 and x < .05 else (max(.004, x + (y1 - y0) / l * grosor), y - (x1 - x0) / l * grosor))
    def capa(d):
        out = []
        for k in range(seg + 1):
            a = pi * k / seg; out.append([V((max(.001, x) * math.cos(a), y, z0 - max(.001, x) * prof * math.sin(a))) for x, y in (dentro if d else contorno)])
        return out
    A, B = capa(0), capa(grosor)
    for L, inv in ((A, 0), (B, 1)):
        G = [[bm.verts.new(q) for q in f] for f in L]
        for a, b in zip(G, G[1:]):
            for i in range(len(a) - 1): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]) if not inv else (a[i], b[i], b[i + 1], a[i + 1]))
        if not inv: GA = G
        else: GB = G
    for k in (0, seg):
        for i in range(len(contorno) - 1): bm.faces.new((GA[k][i], GA[k][i + 1], GB[k][i + 1], GB[k][i]))
    for k in range(seg): bm.faces.new((GA[k][0], GA[k + 1][0], GB[k + 1][0], GB[k][0])); bm.faces.new((GA[k][-1], GB[k][-1], GB[k + 1][-1], GA[k + 1][-1]))
    return bm
def perfil2(P, n=6): return [(p.x, p.y) for p in suave([(x, y, 0) for x, y in P], n)]
def dos(f): return unir(f(1), f(-1))

def e_reproductor():
    d = {}; R = random.Random(3)
    # ── femenino ──
    ut = perfil2([(.02, 1.28), (.42, 1.2), (.72, .95), (.74, .55), (.55, .0), (.33, -.42), (.27, -.56)])
    d['utero'] = pieza(pared(ut, 0, .62, .235), partir=False)
    en = perfil2([(.02, 1.07), (.28, 1.0), (.46, .86), (.44, .5), (.3, .02), (.13, -.4), (.09, -.54)])
    d['endometrio'] = pieza(pared(en, .012, .6, .085), partir=False)
    d['cuello'] = pieza(pared(perfil2([(.27, -.56), (.3, -.7), (.31, -.86), (.27, -.97), (.2, -1.0)]), 0, .8, .15), partir=False)
    d['vagina'] = pieza(pared(perfil2([(.36, -.84), (.35, -1.1), (.32, -1.5), (.34, -1.95), (.36, -2.08)]), 0, .55, .1), partir=False)
    T = suave([(.62, 1.0, -.12), (1.0, 1.16, -.1), (1.42, 1.1, -.05), (1.78, .8, .02), (1.92, .5, .06)], 8)
    def tr(s): return tubo([V((p.x * s, p.y, p.z)) for p in T], lambda t: .075 + .075 * sm_(t * 1.2), 16)
    d['trompas'] = pieza(dos(tr))
    def fi(s):
        L = []
        for k in range(9):
            a = 2 * pi * k / 9; q = V((1.92 * s, .5, .06)); L.append(tubo(suave([q + V((.12 * math.cos(a), .04, .12 * math.sin(a))), q + V((.2 * math.cos(a) - .02 * s, -.08, .19 * math.sin(a))), q + V((.23 * math.cos(a) - .1 * s, -.21 - .05 * (k % 2), .2 * math.sin(a)))], 4), lambda t: .042 * (1 - .45 * t), 8, True))
        return unir(*L)
    d['fimbrias'] = pieza(dos(fi))
    OV = (1.5, .12, .02)
    d['ovario_e'] = pieza(modificar(esfera(1, 26, 18, (.36, .23, .22), (-OV[0], OV[1], OV[2])), ('SMOOTH', dict(factor=.2, iterations=1))))
    bm = esfera(1, 30, 20, (.36, .23, .22), OV)                     # el ovario derecho del dibujo va cortado, para ver los folículos
    for v in bm.verts: v.co.z = min(v.co.z, .05)
    d['ovario_c'] = pieza(bm)
    d['foliculos'] = pieza(unir(*[esfera(r, 14, 10, (1, 1, .6), (OV[0] + x, OV[1] + y, .05)) for x, y, r in ((-.2, .05, .045), (-.1, -.1, .055), (.05, .1, .05), (-.05, .05, .035), (.14, -.09, .065), (.23, .03, .04))]))
    d['ligamento'] = pieza(dos(lambda s: tubo([(.62 * s, .68, -.16), (.95 * s, .42, -.12), (1.2 * s, .16, -.02)], .035, 8)))
    # ── masculino ──
    d['vejiga'] = pieza(organico([esfera(.55, 20, 14, (1.08, .78, .8), (0, 1.3, .1)), esfera(.2, 12, 10, (1, 1.2, 1), (0, .86, .05))], .06, 5, .4))
    def pr(corte):
        b = organico([esfera(.33, 18, 12, (1.1, .8, .85), (s * .1, .52, 0)) for s in (1, -1)], .035, 4, .6)
        for v in b.verts: v.co.z = min(v.co.z, .04)
        return b
    d['prostata'] = pieza(pr(1))
    def vs(s): return organico([esfera(.12, 12, 8, (1.15, 1, .9), (s * (.2 + .1 * k), .78 + .115 * k + .03 * (k % 2), -.34 - .05 * (k % 2))) for k in range(5)], .036, 2, .45)
    d['vesiculas'] = pieza(dos(vs))
    # conducto deferente: sube del epidídimo, pasa por delante y por encima de la vejiga y baja por detrás hasta la próstata
    DF = suave([(.93, -1.62, -.02), (1.0, -1.1, .05), (1.02, -.4, .16), (1.0, .4, .2), (.92, 1.1, .12), (.74, 1.42, -.2), (.42, 1.22, -.46), (.16, .92, -.42), (.07, .62, -.16), (.02, .5, .03)], 7)
    d['deferentes'] = pieza(dos(lambda s: tubo([V((p.x * s, p.y, p.z)) for p in DF], .045, 10)))
    d['testiculos'] = pieza(dos(lambda s: esfera(1, 24, 16, (.31, .41, .3), (s * .62, -1.42, -.02))))
    d['epididimo'] = pieza(dos(lambda s: tubo(suave([(s * .58, -1.0, .06), (s * .8, -1.06, .07), (s * .93, -1.26, .07), (s * .95, -1.52, .07), (s * .84, -1.8, .07), (s * .93, -1.62, .02)], 6), lambda t: .1 - .045 * t, 12, True)))
    e = organico([esfera(.62, 20, 14, (1.0, 1.02, .85), (s * .62, -1.42, -.05)) for s in (1, -1)] + [esfera(.4, 16, 12, (1, 1, .8), (0, -1.1, -.05))], .08, 5, .4)
    for v in e.verts: v.co.z = min(v.co.z, .0)                         # cortado de frente, para ver los testículos
    d['escroto'] = pieza(e)
    P = perfil2([(.24, .12), (.24, -.4), (.245, -1.0), (.3, -1.16), (.26, -1.36), (.1, -1.48), (.05, -1.5)], 5)
    d['pene'] = pieza(mover(pared(P, 0, .9, .055), (0, 0, .62)), partir=False)
    d['cuerpos'] = pieza(dos(lambda s: tubo(suave([(s * .115, .1, .56), (s * .115, -.5, .56), (s * .115, -1.08, .56)], 6), .068, 12, True)))
    d['uretra'] = pieza(tubo(suave([(0, .86, .05), (0, .5, .06), (0, .22, .18), (0, .05, .44), (0, -.5, .5), (0, -1.1, .5), (0, -1.5, .54)], 7), .036, 12))
    d['curva'] = dict(d=[[round(c, 3) for c in p] for p in DF], t=[[round(c, 3) for c in p] for p in T], u=[[round(c, 3) for c in p] for p in suave([(0, .5, .06), (0, .22, .18), (0, .05, .44), (0, -.5, .51), (0, -1.1, .51), (0, -1.6, .56)], 5)])
    return d

# ───────────── cuadro de Punnett ─────────────
def arveja_():
    b = esfera(1, 26, 18, (1, .97, 1)); return pieza(b)
def e_punnett():
    d = {'arveja': arveja_(), 'ojo': pieza(esfera(1, 12, 8, (.16, .07, .06), (0, .1, .985)))}
    # bandeja: marco con cuatro casillas hundidas (plano x-z) y dos canales para los gametos
    L = [caja(2.7, .12, 2.7, .04)]
    for x in (-1.3, 0, 1.3): L.append(mover(caja(.1, .2, 2.7, .035), (x, .13, 0)))
    for z in (-1.3, 0, 1.3): L.append(mover(caja(2.7, .2, .1, .035), (0, .13, z)))
    d['bandeja'] = pieza(unir(*L))
    d['fondo'] = pieza(caja(1.12, .05, 1.12, .02))
    d['oosfera'] = pieza(esfera(1, 24, 16, (1, 1, 1)))
    d['polen'] = pieza(unir(esfera(.86, 20, 14), *[esfera(.13, 8, 6, pos=tuple(q * .88)) for q in [V((math.sin(b) * math.cos(a), math.cos(b), math.sin(b) * math.sin(a))) for a, b in [(k * 2.39996, math.acos(1 - 2 * (k + .5) / 42)) for k in range(42)]]]))
    return d
def e_cosecha():
    d = {'arveja': arveja_()}
    d['frasco'] = pieza(torno([(0, 0), (.62, 0), (.68, .06), (.68, 1.62), (.6, 1.74), (.6, 1.86), (.64, 1.88), (.64, 1.92), (.56, 1.92), (.56, 1.74), (.64, 1.6), (.64, .08), (.6, .05), (0, .05)], 40))
    d['aro'] = pieza(torno([(.7, -.018), (.73, 0), (.7, .018), (.685, 0), (.7, -.018)], 40)); d['mesa'] = mesa(4.6, 2.0)
    return d

ESCENAS = {k[2:]: f for k, f in list(globals().items()) if k.startswith('e_')}
if __name__ == '__main__':
    arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [a for a in sys.argv[1:] if a in ESCENAS]
    raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lab3d'); os.makedirs(raiz, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for n in arg or ESCENAS:
        with open(os.path.join(raiz, n + '.js'), 'w') as f:
            f.write('/* Generado por herramientas/blender/laboratorio.py (Blender). No editar a mano. */\n(window.LAB3D_DATOS=window.LAB3D_DATOS||{}).%s=%s;\n' % (n, json.dumps(ESCENAS[n](), separators=(',', ':'))))
        print(n, 'listo')
