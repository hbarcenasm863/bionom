"""Piezas 3D de la división celular para BioNom (Blender 4.x o el módulo `bpy`, sin interfaz).
Uso:  blender -b -P herramientas/blender/division.py -- division3d-datos.js
      (o:  pip install bpy  y  python herramientas/blender/division.py division3d-datos.js)

Cada pieza se modela con bmesh y lleva «claves de forma» (shape keys) de Blender, que division3d.js usa como
morfismos para animar la película:
  · cromatida (larga y corta): clave «hilo» = cromatina desenrollada  ↔  base = cromátida condensada (con su
    centrómero estrechado). Dos grupos de caras: cuerpo y punta (la punta se recolorea en el entrecruzamiento).
  · celula: esfera con polos sobre el eje X; clave «partida» = dos células hijas que se tocan en un punto y clave
    «caja» = célula vegetal (cubo de esquinas redondeadas).
  · nucleo, centriolo (par en ángulo recto) y anillo contráctil.
Se exporta como Float32 en base64 (las mallas son pequeñas). Las proporciones imitan las ilustraciones de los libros."""
import bpy, bmesh, math, random, json, base64, struct, sys
from mathutils import Vector

SALIDA = (sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else (sys.argv[1] if len(sys.argv) > 1 else 'division3d-datos.js'))
random.seed(7)
M = 10          # vértices por anillo


def b64f(lista):
    a = [c for v in lista for c in v]
    return base64.b64encode(struct.pack('<%df' % len(a), *a)).decode()


def b64i(lista):
    return base64.b64encode(struct.pack('<%dH' % len(lista), *lista)).decode()


def revolucion(N, anillo_fn, nombre):
    """Malla de N+1 anillos entre dos polos. anillo_fn(i) -> (centro, normal u, binormal v, radio) para el anillo i.
    Devuelve el objeto de Blender, y el índice del primer polígono de cada anillo (para armar grupos)."""
    me = bpy.data.meshes.new(nombre)
    bm = bmesh.new()
    verts = []
    c0, u0, v0, r0 = anillo_fn(0)
    polo0 = bm.verts.new(c0)
    anillos = []
    for i in range(1, N):
        c, u, v, r = anillo_fn(i)
        anillos.append([bm.verts.new(Vector(c) + (math.cos(2 * math.pi * j / M) * Vector(u) + math.sin(2 * math.pi * j / M) * Vector(v)) * r) for j in range(M)])
    c1, u1, v1, r1 = anillo_fn(N)
    polo1 = bm.verts.new(c1)
    primera = []
    for j in range(M):
        primera.append(len(bm.faces)); bm.faces.new((polo0, anillos[0][j], anillos[0][(j + 1) % M]))
    for i in range(len(anillos) - 1):
        for j in range(M):
            bm.faces.new((anillos[i][j], anillos[i + 1][j], anillos[i + 1][(j + 1) % M], anillos[i][(j + 1) % M]))
    for j in range(M):
        bm.faces.new((polo1, anillos[-1][(j + 1) % M], anillos[-1][j]))
    bm.normal_update()
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(nombre, me); bpy.context.collection.objects.link(o)
    return o


def con_clave(o, nombre, fn):
    """Agrega una clave de forma: fn(indice, coordenada_base) -> nueva coordenada."""
    o.shape_key_add(name='Basis')
    k = o.shape_key_add(name=nombre)
    for i, d in enumerate(k.data):
        d.co = fn(i, Vector(o.data.vertices[i].co))
    return k


def exportar(o, claves=(), grupos=None):
    me = o.data
    me.calc_loop_triangles()
    tris = []
    for t in me.loop_triangles:
        tris.append((t.polygon_index, tuple(t.vertices)))
    tris.sort(key=lambda x: x[0])
    base = [tuple(v.co) for v in me.vertices]
    res = {'p': b64f(base), 'i': b64i([v for _, t in tris for v in t]), 'n': len(base)}
    for nom in claves:
        k = o.data.shape_keys.key_blocks[nom]
        res['m_' + nom] = b64f([tuple(d.co) for d in k.data])
    if grupos:
        # grupos = lista de (polígono_inicial_del_grupo, material); se convierte a rangos de índices
        out = []
        for g, (pol, mat) in enumerate(grupos):
            fin = grupos[g + 1][0] if g + 1 < len(grupos) else len(me.polygons)
            n_ini = sum(1 for p, _ in tris if p < pol)
            n_fin = sum(1 for p, _ in tris if p < fin)
            out.append([n_ini * 3, (n_fin - n_ini) * 3, mat])
        res['g'] = out
    return res


# ───────────────────────── cromátida ─────────────────────────
NR = 44   # anillos de la cromátida


def cromatida(largo, nombre, semilla):
    rr = random.Random(semilla)
    R0 = 0.115
    # trayecto del «hilo»: curva suave y enredada dentro de una esfera de radio ~0.8
    fases = [[rr.uniform(0, 6.28) for _ in range(3)] for _ in range(3)]
    frec = [(3.1, 5.3, 7.7), (4.3, 6.1, 8.9), (2.7, 5.9, 9.7)]
    amp = (0.62, 0.30, 0.14)

    def camino(s):
        p = [0, 0, 0]
        for ax in range(3):
            for k in range(3):
                p[ax] += amp[k] * math.sin(frec[ax][k] * s + fases[ax][k])
        return Vector(p)

    def barra(i):
        s = i / NR
        return Vector((0, (s - 0.5) * largo, 0))

    def radio_barra(i):
        s = i / NR
        x = abs(2 * s - 1)
        r = R0 * max(0.0, 1 - x ** 6) ** 0.5
        return r * (1 - 0.30 * math.exp(-((s - 0.5) / 0.035) ** 2))

    def marco_barra(i):
        return Vector((1, 0, 0)), Vector((0, 0, 1))

    def anillo(i):
        return barra(i), *marco_barra(i), radio_barra(i)

    o = revolucion(NR, anillo, nombre)
    # marcos del hilo por transporte paralelo
    pts = [camino(i / NR * 2.0) for i in range(NR + 1)]
    marcos = []
    T = (pts[1] - pts[0]).normalized()
    N = T.cross(Vector((0.3, 0.9, 0.2))).normalized()
    for i in range(NR + 1):
        j = min(i + 1, NR); k = max(i - 1, 0)
        Ti = (pts[j] - pts[k]).normalized()
        N = (N - Ti * N.dot(Ti)).normalized()
        marcos.append((N.copy(), Ti.cross(N).normalized()))

    def indice_anillo(vi):
        if vi == 0: return 0
        if vi == 1 + M * (NR - 1): return NR
        return 1 + (vi - 1) // M

    def hilo(vi, co):
        i = indice_anillo(vi)
        if i == 0 or i == NR:
            return pts[i]
        j = (vi - 1) % M
        N, B = marcos[i]
        rh = R0 * 0.36 * (0.9 + 0.2 * math.sin(i * 0.9))
        return pts[i] + (math.cos(2 * math.pi * j / M) * N + math.sin(2 * math.pi * j / M) * B) * rh

    con_clave(o, 'hilo', hilo)
    # grupos: cuerpo (anillos 0..0.7·NR) y punta (el resto)
    iT = int(0.7 * NR)
    # polígonos: M de abanico + M·(NR-2) cuadriláteros + M de abanico
    pol_punta = M + M * (iT - 1)
    return exportar(o, ['hilo'], [(0, 0), (pol_punta, 1)])


# ───────────────────────── célula (esfera con polos sobre X) ─────────────────────────
NC = 36


def celula():
    def anillo(i):
        a = math.pi * i / NC
        return Vector((-math.cos(a), 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)), math.sin(a)

    o = revolucion(NC, anillo, 'celula')

    def indice(vi):
        if vi == 0: return 0
        if vi == 1 + M * (NC - 1): return NC
        return 1 + (vi - 1) // M

    def partida(vi, co):
        # dos esferas hijas (radio 0.5 en x, 0.8 en y y z) que se tocan en el centro: el mismo eje, de un polo a otro
        i = indice(vi)
        a = math.pi * i / NC
        if i == NC // 2:
            return Vector((0, 0, 0))
        izq = a < math.pi / 2
        psi = (a * 2) if izq else (a * 2 - math.pi)       # 0..π en cada hija
        c = -0.5 if izq else 0.5
        if i == 0: return Vector((-1, 0, 0))
        if i == NC: return Vector((1, 0, 0))
        j = (vi - 1) % M
        ang = 2 * math.pi * j / M
        ex = c + (-0.5 * math.cos(psi) if izq else -0.5 * math.cos(psi))
        r = 0.8 * math.sin(psi)
        return Vector((ex, math.cos(ang) * r, math.sin(ang) * r))

    con_clave(o, 'partida', partida)

    def caja(vi, co):
        # célula vegetal: la esfera se aplana hacia un cubo de esquinas redondeadas (mezcla entre cubo y esfera)
        m = max(abs(co.x), abs(co.y), abs(co.z))
        if m < 1e-6: return co.copy()
        return co * ((1 - 0.55) + 0.55 * (co.length / m))

    k2 = o.shape_key_add(name='caja')
    for i, d in enumerate(k2.data):
        d.co = caja(i, Vector(o.data.vertices[i].co))
    return exportar(o, ['partida', 'caja'])


def esfera_unitaria(nombre='nucleo', N=24):
    def anillo(i):
        a = math.pi * i / N
        return Vector((0, 0, -math.cos(a))), Vector((1, 0, 0)), Vector((0, 1, 0)), math.sin(a)
    return exportar(revolucion(N, anillo, nombre))


def centriolo():
    """Par de centriolos en ángulo recto (cilindros con base cerrada), cada uno de 9 «tripletes» sugeridos por surcos."""
    partes = []
    for k in range(2):
        N = 12

        def anillo(i, k=k):
            s = i / N
            x = abs(2 * s - 1)
            r = 0.09 * max(0.0, 1 - x ** 14) ** 0.5 * (1 + 0.12 * math.cos(9 * 2 * math.pi * 0))   # cilindro redondeado
            c = Vector((0, 0, (s - 0.5) * 0.5))
            return c, Vector((1, 0, 0)), Vector((0, 1, 0)), r
        o = revolucion(N, anillo, 'cen%d' % k)
        partes.append(exportar(o))
    return partes


def anillo_contractil():
    seg, seg2 = 40, 10
    me = bpy.data.meshes.new('anillo')
    bm = bmesh.new()
    R, r = 1.0, 0.07
    ring = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        fila = []
        for j in range(seg2):
            b = 2 * math.pi * j / seg2
            rad = R + r * math.cos(b)
            fila.append(bm.verts.new((r * math.sin(b), rad * math.cos(a), rad * math.sin(a))))
        ring.append(fila)
    for i in range(seg):
        for j in range(seg2):
            bm.faces.new((ring[i][j], ring[(i + 1) % seg][j], ring[(i + 1) % seg][(j + 1) % seg2], ring[i][(j + 1) % seg2]))
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('anillo', me); bpy.context.collection.objects.link(o)
    return exportar(o)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    datos = {
        'cromL': cromatida(1.45, 'cromL', 3),
        'cromS': cromatida(1.0, 'cromS', 9),
        'celula': celula(),
        'nucleo': esfera_unitaria(),
        'centriolo': centriolo(),
        'anillo': anillo_contractil(),
    }
    with open(SALIDA, 'w', encoding='utf8') as f:
        f.write('/* GENERADO por herramientas/blender/division.py (Blender): no editar a mano.\n   Piezas 3D de la mitosis y la meiosis (Float32 en base64; claves de forma «hilo» y «partida»). */\n')
        f.write('window.DIV3D_DATOS=' + json.dumps(datos, separators=(',', ':')) + ';\n')
    print('escrito', SALIDA, sum(len(json.dumps(v)) for v in datos.values()) // 1024, 'KB')


main()
