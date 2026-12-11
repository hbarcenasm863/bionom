"""Corazón de mamífero en 3D para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/corazon.py -- corazon3d-datos.js
Vista frontal (como en un libro): +x es el lado IZQUIERDO del paciente (a la derecha de quien mira), +y arriba, +z hacia quien mira.
Se modelan, cada una como malla propia:
  cámaras   aurícula derecha, aurícula izquierda, ventrículo derecho, ventrículo izquierdo (lumen) y la pared de cada
            ventrículo (la del izquierdo es la más gruesa, unas tres veces la del derecho)
  vasos     vena cava superior e inferior, tronco y ramas de la arteria pulmonar, aorta (con arco y descendente),
            cuatro venas pulmonares
  pulmones  dos masas translúcidas (solo de referencia)
Además se exportan los recorridos de la sangre (curvas suaves) para animar las partículas: cada recorrido trae los
índices donde la sangre pasa por el pulmón y por el cuerpo (ahí cambia de azul a rojo y de rojo a azul).
Proporciones didácticas, no a escala clínica."""
import bpy, bmesh, math, struct, base64, json, sys
from mathutils import Vector

SALIDA = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'corazon3d-datos.js'
ESC = 12000.0                      # vértices como enteros de 16 bits: valor / 12000

bpy.ops.wm.read_factory_settings(use_empty=True)

def V(*a): return Vector(a)

def elipsoide(c, r, seg=40, rings=22, torsion=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0)
    for v in bm.verts:
        p = v.co.copy()
        if torsion:                                   # forma de la cámara: más ancha arriba, punta abajo
            p = torsion(p)
        v.co = V(c[0] + p.x * r[0], c[1] + p.y * r[1], c[2] + p.z * r[2])
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    return bm

def ventriculo(p, lado):
    # punta (ápex) hacia abajo y un poco a la izquierda del paciente; techo más ancho
    k = max(0.0, min(1.0, (p.y + 1.0) / 2.0))                             # 0 abajo, 1 arriba
    ancho = 0.42 + 0.58 * (k ** 0.6)
    return V(p.x * ancho + 0.10 * (1 - k) * lado, p.y, p.z * (0.55 + 0.45 * k))

def catmull(pts, n=10):
    out = []
    P = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for j in range(n):
            t = j / n; t2 = t * t; t3 = t2 * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(pts[-1])
    return out

def tubo(ptos, r0, r1=None, lados=18, n=8):
    """Tubo que sigue una curva suave; el radio pasa de r0 a r1."""
    if r1 is None: r1 = r0
    c = catmull([Vector(p) for p in ptos], n)
    bm = bmesh.new()
    anillos = []
    for i, p in enumerate(c):
        t = c[min(i + 1, len(c) - 1)] - c[max(i - 1, 0)]
        t.normalize()
        a = V(0, 0, 1) if abs(t.z) < 0.9 else V(1, 0, 0)
        u = t.cross(a); u.normalize(); w = t.cross(u)
        r = r0 + (r1 - r0) * i / (len(c) - 1)
        anillos.append([bm.verts.new(p + (u * math.cos(2 * math.pi * k / lados) + w * math.sin(2 * math.pi * k / lados)) * r) for k in range(lados)])
    for i in range(len(anillos) - 1):
        for k in range(lados):
            bm.faces.new((anillos[i][k], anillos[i][(k + 1) % lados], anillos[i + 1][(k + 1) % lados], anillos[i + 1][k]))
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    return bm

def paquete(bm):
    bm.verts.ensure_lookup_table()
    pos = bytearray()
    for v in bm.verts:
        for k in (v.co.x, v.co.y, v.co.z):
            pos += struct.pack('<h', max(-32767, min(32767, int(round(k * ESC)))))
    idx = bytearray()
    for f in bm.faces:
        for v in f.verts: idx += struct.pack('<H', v.index)
    return {'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode(), 'n': len(bm.verts)}

# ───────────────────────── cámaras (centro, radios) ─────────────────────────
AD = (V(-0.80, 0.55, -0.10), (0.50, 0.55, 0.46))
AI = (V(0.80, 0.62, -0.38), (0.50, 0.44, 0.40))
VD = (V(-0.42, -0.60, 0.30), (0.62, 0.82, 0.48))
VI = (V(0.48, -0.66, -0.06), (0.60, 0.98, 0.58))
parts = {}
def agrega(clave, bm, sangre, nombre, anclaje, grupo):
    d = paquete(bm); d.update({'s': sangre, 'nom': nombre, 'a': [round(anclaje[0], 3), round(anclaje[1], 3), round(anclaje[2], 3)], 'g': grupo})
    parts[clave] = d

agrega('AD', elipsoide(*AD), 'pobre', 'Aurícula derecha', AD[0] + V(-0.15, 0.1, 0.45), 'cam')
agrega('AI', elipsoide(*AI), 'rica', 'Aurícula izquierda', AI[0] + V(0.2, 0.1, 0.0), 'cam')
agrega('VD', elipsoide(VD[0], VD[1], torsion=lambda p: ventriculo(p, -1)), 'pobre', 'Ventrículo derecho', VD[0] + V(-0.25, -0.1, 0.5), 'cam')
agrega('VI', elipsoide(VI[0], VI[1], torsion=lambda p: ventriculo(p, 1)), 'rica', 'Ventrículo izquierdo', VI[0] + V(0.3, -0.2, 0.5), 'cam')
# paredes musculares: la del ventrículo izquierdo es la más gruesa
def pared(c, r, grosor, lado):
    return elipsoide(c, (r[0] + grosor, r[1] + grosor, r[2] + grosor), torsion=lambda p: ventriculo(p, lado))
agrega('PD', pared(VD[0], VD[1], 0.07, -1), 'musculo', 'Pared del ventrículo derecho (delgada)', VD[0] + V(-0.7, -0.5, 0.1), 'pared')
agrega('PI', pared(VI[0], VI[1], 0.21, 1), 'musculo', 'Pared del ventrículo izquierdo (la más gruesa)', VI[0] + V(0.85, -0.5, 0.1), 'pared')

# ───────────────────────── vasos ─────────────────────────
trazos = {
 'cavaSup': ([V(-0.95, 2.35, -0.15), V(-0.92, 1.7, -0.14), V(-0.86, 1.05, -0.12)], 0.17, 0.17, 'pobre', 'Vena cava superior', V(-1.0, 1.9, -0.1)),
 'cavaInf': ([V(-1.10, -1.95, -0.45), V(-1.05, -1.0, -0.38), V(-0.95, -0.2, -0.25), V(-0.85, 0.2, -0.15)], 0.18, 0.18, 'pobre', 'Vena cava inferior', V(-1.15, -1.1, -0.3)),
 'pulmTronco': ([V(-0.28, 0.0, 0.5), V(-0.18, 0.55, 0.52), V(-0.02, 1.05, 0.40), V(0.12, 1.4, 0.25)], 0.16, 0.16, 'pobre', 'Arteria pulmonar', V(-0.25, 0.75, 0.6)),
 'pulmIzq': ([V(0.12, 1.4, 0.25), V(0.6, 1.62, 0.15), V(1.15, 1.7, 0.0), V(1.55, 1.62, -0.05)], 0.12, 0.10, 'pobre', 'Arteria pulmonar izquierda', V(0.9, 1.9, 0.1)),
 'pulmDer': ([V(0.12, 1.4, 0.25), V(-0.3, 1.58, 0.0), V(-0.95, 1.72, -0.2), V(-1.5, 1.7, -0.25)], 0.12, 0.10, 'pobre', 'Arteria pulmonar derecha', V(-0.9, 1.95, -0.1)),
 'aorta': ([V(0.30, 0.25, 0.05), V(0.28, 1.0, 0.0), V(0.35, 1.7, -0.05), V(0.75, 2.2, -0.25), V(1.2, 1.9, -0.5), V(1.25, 1.0, -0.6), V(1.2, -0.4, -0.62), V(1.15, -1.95, -0.62)], 0.21, 0.19, 'rica', 'Aorta', V(0.45, 2.2, -0.1)),
 'venPulmIzqS': ([V(1.75, 1.0, -0.5), V(1.45, 0.88, -0.45), V(1.15, 0.78, -0.4)], 0.09, 0.09, 'rica', 'Venas pulmonares', V(1.6, 1.15, -0.45)),
 'venPulmIzqI': ([V(1.75, 0.45, -0.5), V(1.45, 0.52, -0.45), V(1.15, 0.58, -0.4)], 0.09, 0.09, 'rica', 'Venas pulmonares', V(1.6, 0.3, -0.45)),
 'venPulmDerS': ([V(-1.55, 1.15, -0.75), V(-0.7, 1.0, -0.7), V(0.2, 0.82, -0.55), V(0.55, 0.74, -0.48)], 0.09, 0.09, 'rica', 'Venas pulmonares', V(-1.2, 1.3, -0.75)),
 'venPulmDerI': ([V(-1.55, 0.55, -0.75), V(-0.7, 0.62, -0.7), V(0.2, 0.6, -0.55), V(0.55, 0.62, -0.48)], 0.09, 0.09, 'rica', 'Venas pulmonares', V(-1.2, 0.4, -0.75)),
}
for k, (pts, r0, r1, s, nom, anc) in trazos.items():
    agrega(k, tubo(pts, r0, r1), s, nom, anc, 'vaso')

# pulmones (referencia, translúcidos)
def pulmon(c, lado):
    return elipsoide(c, (0.75, 1.15, 0.6), torsion=lambda p: V(p.x * (1 - 0.18 * p.y), p.y, p.z))
agrega('pulmIzq', pulmon(V(2.25, 1.2, -0.3), 1), 'pulmon', 'Pulmón izquierdo', V(2.35, 2.0, -0.3), 'pulmon')
agrega('pulmDer', pulmon(V(-2.25, 1.35, -0.45), -1), 'pulmon', 'Pulmón derecho', V(-2.4, 2.1, -0.45), 'pulmon')

# ───────────────────────── recorridos de la sangre ─────────────────────────
# Cada recorrido: puntos de control; 'pulmon' y 'cuerpo' son los puntos (índice de control) por donde la sangre pasa
# por el pulmón / el cuerpo. Se suaviza con Catmull-Rom y se cuentan los índices resultantes.
def recorrido(ctrl, i_pulm, i_cuerpo, n=8):
    c = catmull(ctrl, n)
    return {'pts': [[round(p.x, 3), round(p.y, 3), round(p.z, 3)] for p in c], 'pul': i_pulm * n, 'cue': i_cuerpo * n}

# A: cava inferior, pulmón izquierdo   B: cava superior, pulmón derecho
A = [V(-1.10, -1.95, -0.45), V(-1.05, -1.0, -0.38), V(-0.95, -0.2, -0.25),
     V(-0.82, 0.45, -0.10), V(-0.72, 0.55, -0.02),                          # aurícula derecha
     V(-0.45, -0.1, 0.25), V(-0.40, -0.55, 0.32),                           # ventrículo derecho
     V(-0.28, 0.0, 0.5), V(-0.18, 0.55, 0.52), V(-0.02, 1.05, 0.40), V(0.12, 1.4, 0.25),
     V(0.6, 1.62, 0.15), V(1.15, 1.7, 0.0), V(1.7, 1.55, -0.2),             # arteria pulmonar izquierda -> pulmón
     V(2.2, 1.0, -0.4),                                                     # dentro del pulmón (índice 14)
     V(1.75, 0.85, -0.5), V(1.45, 0.8, -0.45), V(1.15, 0.7, -0.4),          # venas pulmonares
     V(0.85, 0.62, -0.38),                                                  # aurícula izquierda
     V(0.62, 0.0, -0.15), V(0.50, -0.6, -0.06),                             # ventrículo izquierdo
     V(0.30, 0.25, 0.05), V(0.28, 1.0, 0.0), V(0.35, 1.7, -0.05), V(0.75, 2.2, -0.25), V(1.2, 1.9, -0.5),
     V(1.25, 1.0, -0.6), V(1.2, -0.4, -0.62), V(1.15, -1.5, -0.62),        # aorta descendente -> cuerpo (índice 28)
     V(0.0, -2.1, -0.55), V(-1.10, -1.95, -0.45)]                           # vuelta a la cava inferior
B = [V(-0.95, 2.35, -0.15), V(-0.92, 1.7, -0.14), V(-0.86, 1.05, -0.12),
     V(-0.78, 0.6, -0.08), V(-0.68, 0.45, 0.0),
     V(-0.45, -0.1, 0.25), V(-0.40, -0.55, 0.32),
     V(-0.28, 0.0, 0.5), V(-0.18, 0.55, 0.52), V(-0.02, 1.05, 0.40), V(0.12, 1.4, 0.25),
     V(-0.3, 1.58, 0.0), V(-0.95, 1.72, -0.2), V(-1.7, 1.6, -0.3),
     V(-2.2, 1.2, -0.5),                                                    # dentro del pulmón derecho (índice 14)
     V(-1.55, 1.1, -0.75), V(-0.7, 1.0, -0.7), V(0.2, 0.82, -0.55),
     V(0.85, 0.62, -0.38),
     V(0.62, 0.0, -0.15), V(0.50, -0.6, -0.06),
     V(0.30, 0.25, 0.05), V(0.28, 1.0, 0.0), V(0.35, 1.7, -0.05), V(0.45, 2.3, -0.1),   # sube a la cabeza (cuerpo, índice 24)
     V(-0.2, 2.9, -0.2), V(-0.95, 2.8, -0.2), V(-0.95, 2.35, -0.15)]

datos = {'esc': ESC, 'partes': parts,
         'rutas': [recorrido(A, 14, 28), recorrido(B, 14, 24)]}
with open(SALIDA, 'w') as f:
    f.write('/* Generado por herramientas/blender/corazon.py (Blender). No editar a mano. */\nwindow.CORAZON3D_DATOS=' + json.dumps(datos, separators=(',', ':')) + ';\n')
print('corazon3d: %d partes, %d recorridos -> %s' % (len(parts), 2, SALIDA))
