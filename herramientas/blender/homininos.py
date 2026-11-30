"""Cráneos de homininos reales (escaneos con licencia CC BY) para BioNom (Blender 4.x, sin interfaz).
Uso:  blender -b -P herramientas/blender/homininos.py -- <carpeta con sahel.obj afarensis.obj …> homi3d-datos.js
Los escaneos originales (Sketchfab, CC BY; ver CREDITOS más abajo) se convierten a .obj con trimesh (los .glb necesitan numpy, que Blender
no trae). Blender los une en una malla, los orienta (cara hacia +x, arriba +z), los centra, los escala a una longitud máxima de 20 cm
(escala relativa NO conservada: la capacidad craneana va en el rótulo), los simplifica con el modificador Decimate y los exporta
(int16 ÷ 1000 → cm, base64). Se descartan las texturas: se pinta con un solo color de hueso."""
import bpy, bmesh, sys, os, math, json, base64, struct
from mathutils import Matrix, Euler, Vector

args = sys.argv[sys.argv.index('--') + 1:]
CARP, SAL = args[0], args[1]
OBJETIVO = 22000      # triángulos por cráneo

# Matriz de orientación 3×3 de cada escaneo (filas = nuevos ejes x, y, z): lleva el cráneo a «cara hacia +x, arriba +z».
# Se calculó con el eje de simetría (componentes principales) y revisando 4 orientaciones por cráneo a ojo; está en rot.json junto a los .obj.
ROT = json.load(open(os.path.join(CARP, 'rot.json')))

CREDITOS = {
  'sahel': ('geronimo0232', 'Sahelanthropus tchadensis', 'https://sketchfab.com/3d-models/sahelanthropus-tchadensis-92212fd959e348e9bc95b60733270cb4'),
  'afarensis': ('Museo de Historia Natural de la Universitat de València', 'Australopithecus afarensis skull (cast)', 'https://sketchfab.com/3d-models/australopithecus-afarensis-skull-cast-b23a6d2543ed4bd79ff327551ea77d10'),
  'habilis': ('Museo de Historia Natural de la Universitat de València', 'Homo habilis (recreation)', 'https://sketchfab.com/3d-models/homo-habilis-recreation-db15d3dbfee849acb314c46a9a31c4ed'),
  'erectus': ('Museo de Historia Natural de la Universitat de València', 'Homo erectus skull (recreation)', 'https://sketchfab.com/3d-models/homo-erectus-skull-recreation-809bc537e5a648c9bc355f4b1541578d'),
  'neander': ('Museo de Historia Natural de la Universitat de València', 'Homo neanderthalensis skull (cast)', 'https://sketchfab.com/3d-models/homo-neanderthalensis-skull-cast-a1ffe02b7e2f42ff972953484f3212d3'),
  'sapiens': ('SusanElaineJones', 'Human skull SU39 from CT scan', 'https://sketchfab.com/3d-models/human-skull-su39-from-ct-scan-e375b7b910d14547854ac7d1b2a5e1ed'),
}
SALIDA = {}
for n in ['sahel', 'afarensis', 'habilis', 'erectus', 'neander', 'sapiens']:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.obj_import(filepath=os.path.join(CARP, n + '.obj'))
    ms = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in ms: o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    if len(ms) > 1: bpy.ops.object.join()
    o = bpy.context.object
    # soldar vértices duplicados y quitar escombros sueltos
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(o.data); bm.free()
    # orientación
    M = Matrix(ROT[n])
    for v in o.data.vertices: v.co = M @ v.co
    # centrar y escalar a 20 cm de longitud máxima
    vs = [v.co.copy() for v in o.data.vertices]
    mn = [min(v[i] for v in vs) for i in range(3)]; mx = [max(v[i] for v in vs) for i in range(3)]
    c = [(mn[i] + mx[i]) / 2 for i in range(3)]; ext = max(mx[i] - mn[i] for i in range(3))
    k = 20.0 / ext
    for v in o.data.vertices: v.co = Vector(((v.co.x - c[0]) * k, (v.co.y - c[1]) * k, (v.co.z - c[2]) * k))
    # simplificar
    n0 = len(o.data.polygons)
    if n0 > OBJETIVO:
        d = o.modifiers.new('dec', 'DECIMATE'); d.ratio = OBJETIVO / n0
        bpy.ops.object.modifier_apply(modifier='dec')
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    V = [tuple(v.co) for v in bm.verts]; F = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free()
    pos = bytearray()
    for v in V:
        for q in range(3): pos += struct.pack('<h', max(-32767, min(32767, int(round(v[q] * 1000)))))
    idx = bytearray()
    for f in F:
        for i in f: idx += struct.pack('<H', i)
    if len(V) > 65000: raise SystemExit('Demasiados vértices en ' + n)
    SALIDA[n] = {'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode(), 'nv': len(V), 'nt': len(F),
                 'autor': CREDITOS[n][0], 'titulo': CREDITOS[n][1], 'url': CREDITOS[n][2], 'lic': 'CC BY 4.0'}
    print(n, 'caras', n0, '→', len(F), 'vértices', len(V))
with open(SAL, 'w', encoding='utf-8') as f:
    f.write('/* GENERADO por herramientas/blender/homininos.py (Blender): no editar a mano.\n   Cráneos de homininos: escaneos CC BY de terceros (autor, título y enlace en cada entrada), simplificados y orientados (cara hacia +x, arriba +z).\n   Unidades: cm (int16 ÷ 1000), longitud máxima 20 cm (escala relativa no conservada); base64. */\n')
    f.write('window.HOMI3D_DATOS=' + json.dumps(SALIDA, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('OK', SAL)
