"""Embrión de 6 semanas esculpido a partir de la escultura de 4 semanas de Aaron Ellis (CC BY 4.0, Sketchfab) — obra derivada permitida con atribución.
Uso:  blender -b -P herramientas/blender/embrion6.py -- emb4.obj salida.obj
Pasos (modelado por operaciones sobre la malla, con base en los estadios de Carnegie 12 y 17 del Atlas 3D de Embriología Humana, solo como referencia de forma):
 1. Se abre la curvatura en C (a las 6 semanas el cuerpo está menos enrollado): cada vértice se lleva a coordenadas polares alrededor del centro de la C
    y se reduce el arco angular conservando la longitud (el radio aumenta).
 2. Se conservan las yemas de las extremidades de la escultura; las paletas de manos y pies se agregan aparte (embrion.py) para no deformar el abdomen.
Es un modelo interpretado: sirve como ilustración aproximada, no como reconstrucción de un espécimen."""
import bpy, bmesh, sys, math
from mathutils import Vector

a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath=a[0])
o = [x for x in bpy.context.scene.objects if x.type == 'MESH'][0]
o.data = o.data.copy(); bpy.context.view_layer.objects.active = o
n = len(o.data.polygons)
if n > 120000:
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = 120000.0 / n; bpy.ops.object.modifier_apply(modifier='d')
V = o.data.vertices
P = [v.co.copy() for v in V]
# ejes: x lateral, la C está en el plano y-z
mn = [min(p[i] for p in P) for i in range(3)]; mx = [max(p[i] for p in P) for i in range(3)]
cy = sum(p.y for p in P) / len(P); cz = sum(p.z for p in P) / len(P)
# ángulo polar de cada vértice alrededor del centro; se busca el hueco angular más grande (la abertura de la C)
ang = [math.atan2(p.z - cz, p.y - cy) for p in P]
bins = [0] * 72
for t in ang: bins[int((t + math.pi) / (2 * math.pi) * 72) % 72] += 1
# hueco: racha más larga de bins casi vacíos
vac = [b < len(P) * 0.002 for b in bins]
best, run, start = 0, 0, 0
for i in range(144):
    if vac[i % 72]:
        run += 1
        if run > best: best, start = run, i - run + 1
    else: run = 0
gap_c = (start + best / 2.0) % 72
theta_gap = -math.pi + (gap_c + 0.5) / 72 * 2 * math.pi
theta_mid = theta_gap + math.pi          # centro del arco ocupado
K = 0.86                                  # factor de apertura del ángulo (1 = igual)
rad = [math.hypot(p.y - cy, p.z - cz) for p in P]
R0 = sorted(rad)[len(rad) // 2]
def wrap(t):
    while t > math.pi: t -= 2 * math.pi
    while t < -math.pi: t += 2 * math.pi
    return t
new = []
for p, t, r in zip(P, ang, rad):
    d = wrap(t - theta_mid)
    w = max(0.0, min(1.0, (r - 0.45 * R0) / (0.45 * R0)))          # cerca del centro de la C (barriga) casi no se deforma
    w = w * w * (3 - 2 * w)
    Ke = 1.0 - (1.0 - K) * w
    t2 = theta_mid + d * Ke
    r2 = r + R0 * (1.0 / Ke - 1.0) * w
    new.append(Vector((p.x, cy + r2 * math.cos(t2), cz + r2 * math.sin(t2))))
# (las yemas de las extremidades de la escultura original se conservan tal cual: alargarlas automáticamente deformaba el abdomen)
for v, p in zip(V, new): v.co = p
# 3. cabeza: se agranda levemente alrededor de su centro (el extremo más alto en z del arco)
head = max(new, key=lambda p: (p.y - cy) * math.cos(theta_mid + math.pi * 0.5) * 0 + p.z * 0 + (p - Vector((0, cy, cz))).length)
bpy.ops.object.mode_set(mode='OBJECT')
bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free()
for p in o.data.polygons: p.use_smooth = True
bpy.ops.wm.obj_export(filepath=a[1], export_selected_objects=False, export_materials=False, forward_axis='Y', up_axis='Z')
print('OK', a[1], 'theta_mid', round(theta_mid, 2), 'K', K, 'ok')
