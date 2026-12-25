"""Material del laboratorio virtual (IonNom, ChromaNom y BioNom, el mismo archivo en los tres).
Blender 5.x sin interfaz (pip install bpy):   python3 herramientas/blender/laboratorio_glb.py <salida.glb>
Convenciones del guion del docente:
  · Cada objeto es un Empty con su nombre en PascalCase con guion bajo (Bureta_50mL, Erlenmeyer_250mL…).
  · El líquido de cada recipiente es la malla Liq_<Recipiente>, con el origen en la base. Como un matraz no es un
    cilindro, además se guarda el perfil interior (propiedad «perfil») y la capacidad («cap», mL): lab3d.js corta el
    líquido a la altura que corresponde al volumen real, no solo lo estira.
  · Los puntos de enganche son Empties Socket_<Lugar>_<Recipiente>.
  · Materiales Mat_…; Mat_Tinte y Mat_Etiqueta los colorea la página.
Escala: 1 unidad ≈ 10 cm (algo reducida en los objetos muy altos para que quepan en la pantalla)."""
import bpy, sys, math, json
from mathutils import Vector
SAL = sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context.scene.collection
PI = math.pi

def mat(n, col, rug=.5, met=0, alfa=1):
    m = bpy.data.materials.get(n)
    if m: return m
    m = bpy.data.materials.new(n); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*[((c/255+.055)/1.055)**2.4 if c > 10 else c/255/12.92 for c in col], 1)
    b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = met; b.inputs['Alpha'].default_value = alfa
    if alfa < 1:
        m.surface_render_method = 'BLENDED'
        b.inputs['IOR'].default_value = 1.47
    return m
VID = mat('Mat_Vidrio_Lab', (214, 232, 242), .05, 0, .24)
AMB = mat('Mat_Vidrio_Ambar', (146, 74, 18), .08, 0, .72)
LIQ = mat('Mat_Liq', (190, 220, 240), .08, 0, .45)
MET = mat('Mat_Metal', (190, 198, 206), .28, .95)
OSC = mat('Mat_Metal_Oscuro', (70, 78, 88), .4, .8)
NEG = mat('Mat_Negro', (32, 38, 46), .55)
GRI = mat('Mat_Gris', (120, 132, 146), .5)
BLA = mat('Mat_Blanco', (238, 242, 246), .45)
MAD = mat('Mat_Madera', (190, 138, 84), .7)
CAU = mat('Mat_Caucho', (170, 52, 44), .75)
TEF = mat('Mat_Teflon', (28, 92, 150), .4)
CER = mat('Mat_Ceramica', (236, 232, 222), .35)
TIN = mat('Mat_Tinte', (255, 255, 255), .35)
ETI = mat('Mat_Etiqueta', (250, 250, 250), .7)
PAN = mat('Mat_Pantalla', (14, 34, 48), .3)
VER = mat('Mat_Verde', (30, 122, 88), .5)
AZU = mat('Mat_Azul', (36, 92, 150), .5)

def raiz(n, **pr):
    e = bpy.data.objects.new(n, None); C.objects.link(e)
    for k, v in pr.items(): e[k] = json.dumps(v) if isinstance(v, (list, dict)) else v
    global R; R = e
    return e
def malla(n, vs, fs, m, suave=True, pos=(0, 0, 0), rot=(0, 0, 0), padre=None):
    me = bpy.data.meshes.new(n); me.from_pydata(vs, [], fs); me.materials.append(m); me.validate(); me.update()
    if suave:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(n, me); C.objects.link(o); o.parent = padre or R; o.location = pos; o.rotation_euler = rot
    if suave:
        md = o.modifiers.new('a', 'EDGE_SPLIT'); md.split_angle = math.radians(38)
    return o
k = [0]
def nom(b='p'): k[0] += 1; return f'{R.name}_{b}{k[0]}'
def torno(prof, m, n=None, seg=36, pos=(0, 0, 0), rot=(0, 0, 0), padre=None):
    """Perfil [(radio, altura)…] girado alrededor de Z."""
    vs, fs = [], []
    for r, z in prof:
        for i in range(seg): a = 2*PI*i/seg; vs.append((max(r, 1e-4)*math.cos(a), max(r, 1e-4)*math.sin(a), z))
    for j in range(len(prof)-1):
        for i in range(seg):
            a, b = j*seg+i, j*seg+(i+1) % seg; fs.append((a, b, b+seg, a+seg))
    return malla(n or nom(), vs, fs, m, True, pos, rot, padre)
def cil(r, h, m, pos=(0, 0, 0), rot=(0, 0, 0), r2=None, seg=28, n=None, padre=None, bis=.0):
    r2 = r if r2 is None else r2; b = bis
    P = [(0, 0), (r-b, 0), (r, b), (r2, h-b), (r2-b, h), (0, h)] if b else [(0, 0), (r, 0), (r2, h), (0, h)]
    return torno(P, m, n, seg, pos, rot, padre)
def aro(R1, r, m, pos=(0, 0, 0), rot=(0, 0, 0), seg=36, n=None):
    return torno([(R1+r*math.cos(2*PI*i/10), r*math.sin(2*PI*i/10)) for i in range(11)], m, n, seg, pos, rot)
def bola(r, m, pos=(0, 0, 0), esc=1, n=None):
    return torno([(r*math.sin(PI*i/14), -r*esc*math.cos(PI*i/14)) for i in range(15)], m, n, 24, pos)
def caja(x, y, z, m, pos=(0, 0, 0), rot=(0, 0, 0), b=.03, n=None, padre=None):
    """Caja apoyada en pos, con aristas redondeadas."""
    import bmesh
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x*x, v.co.y*y, (v.co.z+.5)*z))
    if b: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(b, x*.45, y*.45, z*.45), segments=2, affect='EDGES', profile=.7)
    me = bpy.data.meshes.new(n or nom()); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o = bpy.data.objects.new(me.name, me); C.objects.link(o); o.parent = padre or R; o.location = pos; o.rotation_euler = rot
    return o
def tubo(pts, r, m, seg=10, n=None):
    """Varilla o manguera que sigue los puntos."""
    P = [Vector(p) for p in pts]; vs, fs = [], []; ref = None
    for i, p in enumerate(P):
        t = (P[min(i+1, len(P)-1)]-P[max(i-1, 0)]).normalized()
        if ref is None: ref = t.orthogonal().normalized()
        u = (ref-t*ref.dot(t)).normalized(); w = t.cross(u); ref = u
        for j in range(seg): a = 2*PI*j/seg; vs.append(p+u*r*math.cos(a)+w*r*math.sin(a))
    for i in range(len(P)-1):
        for j in range(seg): a, b = i*seg+j, i*seg+(j+1) % seg; fs.append((a, b, b+seg, a+seg))
    fs += [tuple(range(seg))[::-1], tuple(range((len(P)-1)*seg, len(P)*seg))]
    return malla(n or nom(), vs, fs, m)
def arco(cx, cz, r, a0, a1, y=0, n=10): return [(cx+r*math.cos(a0+(a1-a0)*i/n), y, cz+r*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
def socket(n, pos):
    e = bpy.data.objects.new(n, None); C.objects.link(e); e.parent = R; e.location = pos
def liquido(per, frac=.5):
    """Liq_<Recipiente>: origen en la base (0,0,z0)."""
    z0 = per[0][1]; zt = z0+(per[-1][1]-z0)*frac; Q = [(0, 0)]
    for (a, z1), (b, z2) in zip(per, per[1:]):
        if z1 >= zt: break
        Q.append((a, z1-z0)); 
        if z2 >= zt: t = (zt-z1)/(z2-z1); Q.append((a+(b-a)*t, zt-z0)); break
    Q.append((0, Q[-1][1])); torno(Q, LIQ, 'Liq_'+R.name, 32, (0, 0, z0))
def vidrio(n, ext, per, cap, etq=None, m=None, borde=.022, frac=.5, **x):
    """Recipiente: ext = perfil exterior; per = perfil interior; cap = mL hasta el tope del perfil interior."""
    raiz(n, perfil=[[round(a, 4), round(b, 4)] for a, b in per], cap=cap, boca=ext[-1][1], radio=max(a for a, _ in ext), **x)
    if etq: R['etiqueta'] = json.dumps(etq)
    torno([(0, ext[0][1])]+ext, m or VID, n+'_vidrio', 40); liquido(per, frac)
    if borde: aro(ext[-1][0], borde, m or VID, (0, 0, ext[-1][1]), n=n+'_borde')
    socket('Socket_Boca_'+n, (0, 0, ext[-1][1]))
def redondo(r, z0, n=8): return [(r*math.sin(PI/2*i/n), z0+r-r*math.cos(PI/2*i/n)) for i in range(n+1)]

# ── vidrio ──
vidrio('Erlenmeyer_250mL', [(.5, 0), (.55, .05), (.54, .1), (.2, .98), (.2, 1.28), (.23, 1.32)], [(.5, .03), (.525, .06), (.51, .11), (.18, .98), (.18, 1.28)], 300)
vidrio('Vaso_250mL', [(.4, 0), (.45, .05), (.45, .98), (.48, 1.02)], [(.4, .03), (.43, .06), (.43, .98)], 290)
vidrio('Vaso_Grande', [(.72, 0), (.78, .06), (.78, 1.1), (.82, 1.15)], [(.72, .03), (.755, .07), (.755, 1.1)], 1000)
vidrio('Tubo_Ensayo', redondo(.14, 0)+[(.14, 1.2), (.165, 1.23)], [(a, b+.018) for a, b in redondo(.122, 0)]+[(.122, 1.2)], 20)
vidrio('Balon_Aforado', [(.36, 0), (.5, .1), (.56, .3), (.5, .52), (.3, .7), (.11, .85), (.1, 1.75), (.125, 1.79)], [(.35, .03), (.48, .12), (.535, .3), (.48, .5), (.28, .68), (.09, .85), (.085, 1.4), (.085, 1.75)], 260, marca=1.4)
aro(.102, .008, CAU, (0, 0, 1.4), n='Marca_Aforo')
vidrio('Balon_Destilacion', [(a, b) for a, b in [(.55*math.sin(PI*i/16), .55-.55*math.cos(PI*i/16)) for i in range(1, 14)]]+[(.2, 1.1), (.18, 1.5), (.2, 1.53)], [(.52*math.sin(PI*i/16), .55-.52*math.cos(PI*i/16)) for i in range(0, 14)]+[(.17, 1.1), (.16, 1.5)], 300)
vidrio('Probeta_100mL', [(.2, .08), (.215, .1), (.215, 1.95), (.24, 1.98)], [(.18, .1), (.195, .12), (.195, 1.8)], 100)
torno([(0, 0), (.38, 0), (.4, .03), (.38, .06), (.2, .1), (0, .1)], TEF, 'Probeta_base', 6)
vidrio('Caja_Petri', [(.5, 0), (.52, .02), (.52, .16)], [(.48, .015), (.5, .03), (.5, .15)], 40, borde=.012)
vidrio('Vidrio_Reloj', [(.1, 0), (.25, .025), (.4, .09)], [(.1, .012), (.25, .037), (.38, .09)], 15, borde=.01)
vidrio('Frasco', [(.3, 0), (.34, .04), (.34, .72), (.27, .86), (.16, .95), (.16, 1.1), (.18, 1.12)], [(.29, .03), (.315, .06), (.315, .7), (.25, .84)], 250, {'r': .347, 'z0': .16, 'z1': .62}, frac=.8)
cil(.2, .16, NEG, (0, 0, 1.08), n='Tapa_Frasco', bis=.02)
vidrio('Frasco_Ambar', [(.3, 0), (.34, .04), (.34, .72), (.27, .86), (.16, .95), (.16, 1.1), (.18, 1.12)], [(.29, .03), (.315, .06), (.315, .7), (.25, .84)], 250, {'r': .347, 'z0': .16, 'z1': .62}, AMB, frac=.8)
cil(.2, .16, NEG, (0, 0, 1.08), n='Tapa_Ambar', bis=.02)
vidrio('Gotero', [(.2, 0), (.23, .03), (.23, .46), (.12, .58), (.12, .64)], [(.2, .02), (.21, .05), (.21, .44)], 30, {'r': .236, 'z0': .08, 'z1': .4}, AMB, frac=.8)
torno([(0, .6), (.14, .6), (.14, .72), (.08, .74), (.09, .86), (.07, .98), (0, 1.01)], NEG, 'Perilla_Gotero')
# Polvo o sólido en frasco de boca ancha
raiz('Frasco_Solido', boca=.9, radio=.32, etiqueta={'r': .327, 'z0': .14, 'z1': .52})
torno([(0, 0), (.3, 0), (.32, .03), (.32, .68), (.27, .76), (.27, .82)], VID, 'Frasco_Solido_vidrio', 40)
torno([(0, .02), (.29, .02), (.3, .05), (.3, .42), (.2, .5), (0, .55)], TIN, 'Solido_Frasco')
cil(.3, .14, NEG, (0, 0, .78), n='Tapa_Solido', bis=.03)
# Bureta y soporte
vidrio('Bureta_50mL', [(.035, .02), (.045, .3), (.05, .42), (.1, .52), (.1, 3.1), (.125, 3.15)], [(.085, .5), (.088, .52), (.088, 2.98)], 50, borde=.015)
cil(.055, .36, TEF, (-.18, 0, .36), (0, PI/2, 0), n='Llave_Cuerpo')
e0 = R; lla = bpy.data.objects.new('Llave_Bureta', None); C.objects.link(lla); lla.parent = R; lla.location = (.2, 0, .36)
caja(.05, .34, .07, TEF, (0.02, 0, -.035), b=.02, n='Llave_Bureta_aleta', padre=lla)
socket('Socket_Punta_Bureta', (0, 0, 0))
raiz('Soporte_Universal', radio=.7, boca=4.6)
caja(1.5, .95, .1, OSC, b=.04, n='Base_Soporte'); cil(.045, 4.6, MET, (0, 0, .1), n='Varilla_Soporte')
raiz('Pinza_Bureta', radio=.5, boca=.2)
caja(.2, .16, .2, OSC, (0, 0, -.1), n='Nuez'); cil(.03, .52, MET, (0, 0, 0), (0, PI/2, 0), n='Brazo_Pinza')
tubo(arco(.7, 0, .13, PI*.95, PI*.08) , .028, CAU, n='Dedo_1').rotation_euler = (PI/2, 0, 0)
tubo(arco(.7, 0, .13, -PI*.95, -PI*.08), .028, CAU, n='Dedo_2').rotation_euler = (PI/2, 0, 0)
socket('Socket_Pinza_Soporte', (.7, 0, 0))
# Pipetas y goteros sueltos
vidrio('Pipeta_Volumetrica_20mL', [(.02, 0), (.035, .3), (.035, .95), (.1, 1.08), (.1, 1.45), (.035, 1.58), (.035, 2.2)], [(.015, .02), (.028, .3), (.028, .95), (.088, 1.09), (.088, 1.44), (.028, 1.57), (.028, 1.75)], 20, borde=0)
torno([(0, 2.1), (.05, 2.1), (.06, 2.25), (.2, 2.4), (.23, 2.6), (.16, 2.8), (.06, 2.86), (0, 2.87)], CAU, 'Pera_Succion')
raiz('Gradilla', radio=1.1, boca=.8)
for z in (.05, .72): caja(2.1, .5, .07, MAD, (0, 0, z), n=nom('tabla'))
for x in (-1.0, 1.0): caja(.09, .5, .82, MAD, (x, 0, 0), n=nom('lado'))
for i in range(6): aro(.155, .022, OSC, (-.8+.32*i, 0, .79), n=nom('hueco')); socket(f'Socket_Gradilla_{i+1}', (-.8+.32*i, 0, .13))
# Calor
raiz('Plancha_Calentamiento', radio=.95, boca=.46)
caja(1.6, 1.4, .34, BLA, b=.07, n='Cuerpo_Plancha'); cil(.66, .07, OSC, (0, 0, .34), n='Placa_Caliente', bis=.02)
cil(.09, .07, NEG, (.45, -.7, .17), (PI/2, 0, 0), n='Perilla_Plancha'); caja(.42, .02, .15, PAN, (-.35, -.705, .1), b=.0, n='Pantalla_Plancha')
socket('Socket_Plancha', (0, 0, .41))
raiz('Mechero_Bunsen', radio=.4, boca=1.1)
torno([(0, 0), (.38, 0), (.4, .05), (.3, .1), (.1, .14), (.1, .22), (0, .22)], OSC, 'Base_Mechero'); cil(.075, .9, MET, (0, 0, .2), n='Tubo_Mechero'); cil(.1, .15, OSC, (0, 0, .28), n='Collar_Aire')
tubo([(0, 0, .16), (.25, .1, .16), (.45, .3, .1), (.6, .6, .05)], .045, CAU, n='Manguera_Gas'); socket('Socket_Llama', (0, 0, 1.1))
raiz('Tripode', radio=.6, boca=1.62)
aro(.5, .035, OSC, (0, 0, 1.55), n='Aro_Tripode')
for i in range(3): a = 2*PI*i/3+PI/2; tubo([(.5*math.cos(a), .5*math.sin(a), 1.55), (.62*math.cos(a), .62*math.sin(a), 0)], .03, OSC, n=nom('pata'))
caja(1.0, 1.0, .02, GRI, (0, 0, 1.585), b=0, n='Malla_Calor'); cil(.34, .012, BLA, (0, 0, 1.605), n='Disco_Ceramico'); socket('Socket_Tripode', (0, 0, 1.62))
raiz('Crisol', radio=.3, boca=.42, perfil=[[.13, .03], [.2, .1], [.26, .38]], cap=30)
torno([(0, 0), (.15, 0), (.16, .03), (.24, .12), (.3, .42), (.275, .42), (.21, .12), (.13, .04), (0, .04)], CER, 'Crisol_cuerpo')
raiz('Solido_Monton', radio=.2, boca=.12); torno([(0, 0), (.2, 0), (.185, .03), (.11, .085), (.04, .115), (0, .12)], TIN, 'Monton')
raiz('Pinzas_Madera', radio=.5, boca=.2)
for s in (-1, 1): caja(1.5, .09, .1, MAD, (0, s*.065, 0), (0, 0, s*.035), b=.02, n=nom('brazo'))
aro(.1, .018, MET, (.1, 0, .05), n='Resorte'); 
raiz('Pinzas_Crisol', radio=.6, boca=.2)
for s in (-1, 1): tubo([(-.8, s*.16, .05), (-.1, 0, .05), (.5, -s*.09, .05), (.72, -s*.17, .05), (.8, -s*.06, .02)], .024, MET, n=nom('brazo'))
raiz('Asa_Nicrom', radio=.4, boca=.1)
cil(.035, .62, NEG, (-.62, 0, .05), (0, PI/2, 0), n='Mango_Asa'); tubo([(0, 0, .05), (.52, 0, .05)], .009, MET, n='Alambre'); aro(.045, .009, MET, (.565, 0, .05), n='Aro_Asa')
raiz('Espatula', radio=.4, boca=.1); caja(.8, .07, .025, MET, b=.01, n='Mango_Espatula'); caja(.3, .15, .02, MET, (.5, 0, 0), b=.01, n='Pala_Espatula')
raiz('Varilla_Vidrio', radio=.1, boca=1.6); cil(.025, 1.6, VID, n='Varilla')
# Instrumentos
raiz('Termometro', radio=.1, boca=1.9, perfil=[[.016, .1], [.016, 1.75]], cap=1)
cil(.036, 1.85, VID, (0, 0, .05), n='Termometro_vidrio'); bola(.045, CAU, (0, 0, .05), n='Bulbo'); torno([(0, 0), (.014, 0), (.014, 1), (0, 1)], CAU, 'Liq_Termometro', 10, (0, 0, .06)); bola(.05, CAU, (0, 0, 1.9), n='Tope_Termometro')
raiz('Balanza', radio=.8, boca=.52)
caja(1.4, 1.5, .26, BLA, b=.06, n='Cuerpo_Balanza'); cil(.12, .12, GRI, (0, .15, .24), n='Eje_Plato'); cil(.52, .045, MET, (0, .15, .35), n='Plato_Balanza', bis=.015)
caja(.72, .03, .17, PAN, (-.12, -.76, .05), b=0, n='Pantalla'); cil(.055, .04, VER, (.45, -.75, .13), (PI/2, 0, 0), n='Boton_Tara'); socket('Socket_Plato', (0, .15, .395))
raiz('Voltimetro', radio=.6, boca=1.0)
caja(.9, .32, 1.15, NEG, b=.07, n='Cuerpo_Voltimetro'); caja(.7, .02, .34, PAN, (0, -.165, .7), b=0, n='Pantalla'); cil(.16, .05, GRI, (0, -.15, .38), (PI/2, 0, 0), n='Selector')
for x, m in ((-.25, NEG), (.25, CAU)): cil(.05, .06, m, (x, -.14, .12), (PI/2, 0, 0), n=nom('borne'))
raiz('PH_Metro', radio=.3, boca=1.5)
caja(.34, .16, .85, VER, (0, 0, .7), b=.05, n='Cuerpo_PH'); caja(.26, .02, .2, PAN, (0, -.085, 1.22), b=0, n='Pantalla'); cil(.055, .62, NEG, (0, 0, .1), n='Electrodo_PH'); bola(.055, VID, (0, 0, .1), n='Bulbo_PH')
raiz('Sensor_Bombillo', radio=.4, boca=1.9)
caja(.46, .3, .34, NEG, (0, 0, .95), b=.05, n='Caja_Sensor'); cil(.13, .12, MET, (0, 0, 1.28), n='Portalampara'); torno([(.09, 1.4), (.12, 1.48), (.22, 1.62), (.22, 1.76), (.14, 1.88), (0, 1.92)], VID, 'Bombillo'); bola(.07, TIN, (0, 0, 1.64), n='Filamento')
for x in (-.1, .1): cil(.022, .95, OSC, (x, 0, .02), n=nom('electrodo'))
raiz('Jeringa', radio=1.2, boca=.6, perfil=[[.2, 0], [.2, 1.5]], cap=60)
torno([(.05, -.2), (.05, 0), (.215, .02), (.215, 1.62), (.3, 1.62), (.3, 1.67), (.215, 1.67)], VID, 'Jeringa_cuerpo', pos=(-.7, 0, .42), rot=(0, PI/2, 0))
em = bpy.data.objects.new('Embolo', None); C.objects.link(em); em.parent = R; em.location = (-.7, 0, .42)
cil(.2, .12, NEG, (0, 0, 0), (0, PI/2, 0), n='Embolo_caucho', padre=em); cil(.05, 1.7, BLA, (.1, 0, 0), (0, PI/2, 0), n='Embolo_vastago', padre=em); cil(.26, .06, BLA, (1.78, 0, 0), (0, PI/2, 0), n='Embolo_tope', padre=em)
for x in (-.45, .65): caja(.12, .5, .26, GRI, (x, 0, 0), b=.03, n=nom('apoyo'))
raiz('Manometro', radio=.5, boca=1.1)
caja(.8, .45, .1, OSC, n='Base_Manometro'); cil(.06, .3, MET, (0, 0, .1), n='Cuello'); cil(.44, .16, BLA, (0, .08, .75), (PI/2, 0, 0), n='Caja_Manometro'); caja(.56, .02, .24, PAN, (0, -.085, .63), b=0, n='Pantalla')
# Electroquímica y otros
raiz('Lamina_Metal', radio=.2, boca=1.3); caja(.26, .035, 1.3, TIN, b=.008, n='Lamina')
raiz('Puente_Salino', radio=.8, boca=.8)
tubo([(-.72, 0, -.55), (-.72, 0, .2)]+arco(-.5, .2, .22, PI, PI/2)+arco(.5, .2, .22, PI/2, 0)+[(.72, 0, -.55)], .075, VID, 14, 'Puente_vidrio'); tubo([(-.72, 0, -.5), (-.72, 0, .2)]+arco(-.5, .2, .22, PI, PI/2)+arco(.5, .2, .22, PI/2, 0)+[(.72, 0, -.5)], .058, CER, 12, 'Puente_gel')
raiz('Cinta_Metal', radio=.25, boca=.1); tubo([(-.25, 0, .03), (-.12, .03, .05), (0, 0, .03), (.12, -.03, .05), (.25, 0, .03)], .022, TIN, 6, 'Cinta')
raiz('Trozo', radio=.12, boca=.1)
import random; random.seed(4)
for i in range(5): caja(.09, .07, .05, TIN, (random.uniform(-.09, .09), random.uniform(-.07, .07), .012*i), (random.random()*.5, random.random()*.4, random.random()*3), b=.015, n=nom('gr'))
raiz('Globo', radio=.4, boca=.8); torno([(.16, 0), (.17, .05), (.1, .12), (.2, .3), (.36, .55), (.36, .75), (.24, .95), (0, 1.03)], CAU, 'Globo_goma')
raiz('Papel_pH', radio=.3, boca=.1); caja(.5, .32, .1, VER, b=.02, n='Caja_Papel'); caja(.46, .08, .01, TIN, (.1, 0, .1), b=0, n='Tira')
raiz('Condensador', radio=1.3, boca=.6)
torno([(.05, 0), (.05, .2), (.16, .26), (.16, 1.75), (.05, 1.82), (.05, 2.1)], VID, 'Camisa', 28); torno([(.045, 0), (.045, 2.1)], VID, 'Tubo_interno', 18)
for z, x in ((.4, .2), (1.6, .2)): cil(.035, .2, VID, (.14, 0, z), (0, PI/2, 0), n=nom('toma'))
torno([(0, .28), (.148, .28), (.148, 1.73), (0, 1.73)], LIQ, 'Liq_Condensador', 24)
raiz('Tubo_Desprendimiento', radio=1, boca=1); cil(.13, .16, CAU, (0, 0, -.1), r2=.15, n='Tapon'); tubo([(0, 0, -.05), (0, 0, .2)]+arco(.2, .2, .2, PI, PI/2)+arco(.9, .2, .2, PI/2, 0)+[(1.1, 0, -.95)], .032, VID, 12, 'Tubo_curvo')
raiz('Polarimetro', radio=1.5, boca=1.3)
caja(2.6, .8, .12, OSC, n='Base_Polarimetro')
for x in (-1.0, .95): caja(.16, .3, .55, OSC, (x, 0, .1), n=nom('poste'))
cil(.2, .3, NEG, (-1.25, 0, .82), (0, PI/2, 0), n='Lampara'); cil(.17, 1.7, GRI, (-.85, 0, .82), (0, PI/2, 0), n='Canal'); an = cil(.34, .1, MET, (.85, 0, .82), (0, PI/2, 0), n='Disco_Analizador', bis=.02); cil(.11, .3, NEG, (.95, 0, .82), (0, PI/2, 0), n='Ocular')
raiz('Celda_Polarimetro', radio=.5, boca=.2); cil(.085, 1.0, VID, (-.5, 0, .1), (0, PI/2, 0), n='Celda_vidrio'); cil(.07, .96, LIQ, (-.48, 0, .1), (0, PI/2, 0), n='Liq_Celda')
for x in (-.52, .44): cil(.1, .08, MET, (x, 0, .1), (0, PI/2, 0), n=nom('tapa'))
# Seguridad y descarte
raiz('EPP_Gafas', radio=.45, boca=.3)
for x in (-.2, .2): torno([(0, 0), (.16, 0), (.16, .03), (0, .03)], VID, nom('lente'), 24, (x, -.05, .2), (PI/2-.15, 0, 0)); aro(.165, .025, AZU, (x, -.05, .2), (PI/2-.15, 0, 0), n=nom('marco'))
tubo([(-.05, -.06, .22), (0, -.08, .25), (.05, -.06, .22)], .022, AZU, n='Puente_Gafas')
for s in (-1, 1): tubo([(s*.36, -.05, .22), (s*.4, .3, .2), (s*.37, .55, .08)], .022, AZU, n=nom('pata'))
raiz('EPP_Bata', radio=.5, boca=.4)
caja(.95, .7, .1, BLA, b=.05, n='Bata_1'); caja(.9, .64, .1, BLA, (0, -.01, .1), b=.05, n='Bata_2'); caja(.86, .6, .1, BLA, (0, -.02, .2), b=.05, n='Bata_3')
for s in (-1, 1): caja(.12, .4, .03, GRI, (s*.1, -.12, .295), (0, 0, s*.35), b=.01, n=nom('solapa'))
for i in range(3): cil(.025, .02, NEG, (0, .02+.1*i, .3), n=nom('boton'))
raiz('Contenedor_Residuos', radio=.5, boca=1.0, etiqueta={'r': .435, 'z0': .25, 'z1': .75})
torno([(0, 0), (.38, 0), (.4, .04), (.43, .9), (.46, .92), (.46, 1.0), (.41, 1.0), (.38, .1), (0, .08)], TIN, 'Bidon'); socket('Socket_Residuos', (0, 0, 1.0))
raiz('Lavabo', radio=.8, boca=.8)
caja(1.5, 1.1, .1, MET, n='Fondo_Lavabo')
for y in (-.5, .5): caja(1.5, .1, .42, MET, (0, y, 0), n=nom('pared'))
for x in (-.7, .7): caja(.1, 1.1, .42, MET, (x, 0, 0), n=nom('pared'))
tubo([(0, .5, .35), (0, .5, 1.0)]+[(0, .5-.25+.25*math.cos(a), 1.0+.25*math.sin(a)) for a in [PI*i/8 for i in range(9)]]+[(0, 0, .85)], .045, MET, n='Grifo')
raiz('Agua_Lavador', radio=.3, boca=1.1, etiqueta={'r': .307, 'z0': .2, 'z1': .55})
torno([(0, 0), (.28, 0), (.3, .04), (.3, .72), (.14, .84), (.14, .94), (0, .94)], TIN, 'Frasco_Lavador'); cil(.16, .1, AZU, (0, 0, .9), n='Tapa_Lavador'); tubo([(0, 0, 1.0), (0, 0, 1.12), (.12, 0, 1.2), (.38, 0, 1.12)], .025, AZU, n='Pico_Lavador')
raiz('Fosforos', radio=.25, boca=.15); caja(.44, .28, .11, CAU, b=.01, n='Caja_Fosforos'); tubo([(-.1, .02, .125), (.28, .06, .125)], .012, MAD, 6, 'Fosforo'); bola(.022, NEG, (.29, .06, .125), n='Cabeza_Fosforo')
raiz('Lamina_Plastico', radio=.12, boca=.06); caja(.2, .15, .04, TIN, (0, 0, 0), b=.012, n='Plastico')
raiz('Embudo_Separacion', radio=.4, boca=1.6, perfil=[[.03, .35], [.3, .75], [.34, .95], [.25, 1.2], [.1, 1.38]], cap=150)
torno([(.03, 0), (.03, .3), (.05, .34), (.32, .74), (.36, .95), (.27, 1.21), (.11, 1.4), (.11, 1.52)], VID, 'Embudo_vidrio'); cil(.05, .3, TEF, (-.15, 0, .28), (0, PI/2, 0), n='Llave_Embudo'); cil(.1, .12, TEF, (0, 0, 1.48), n='Tapon_Embudo'); liquido([(.03, .35), (.3, .75), (.34, .95), (.25, 1.2)], .6)

# Calorimetría, electrólisis, cromatografía, punto de fusión y colorimetría
vidrio('Vaso_Icopor', [(.3, 0), (.32, .02), (.44, .95), (.47, .95)], [(.27, .05), (.4, .95)], 250, m=mat('Mat_Icopor', (246, 247, 244), .9), borde=.03)
raiz('Bloque_Metal', radio=.16, boca=.4); cil(.15, .34, TIN, bis=.02, n='Bloque'); aro(.05, .014, MET, (0, 0, .4), (PI/2, 0, 0), 18, n='Gancho')
raiz('Fuente_DC', radio=.7, boca=.8)
caja(1.2, .6, .78, GRI, b=.05, n='Caja_Fuente'); caja(.62, .02, .28, PAN, (-.2, -.305, .4), b=0, n='Pantalla')
cil(.09, .07, NEG, (.38, -.3, .55), (PI/2, 0, 0), n='Perilla'); cil(.05, .07, NEG, (-.3, -.3, .18), (PI/2, 0, 0), n='Borne_menos'); cil(.05, .07, CAU, (.1, -.3, .18), (PI/2, 0, 0), n='Borne_mas')
raiz('Placa', radio=.35, boca=1.62); caja(.62, .03, 1.6, TIN, b=.004, n='Placa_silica'); caja(.6, .004, .012, GRI, (0, -.018, .2), b=0, n='Linea_origen')
raiz('Mancha', radio=.05, boca=.05); cil(.045, .008, TIN, (0, -.02, 0), (PI/2, 0, 0), n='Pigmento')
raiz('Camara', radio=.5, boca=2.0, perfil=[[.46, .04], [.46, 1.9]], cap=800)
torno([(0, 0), (.48, 0), (.5, .03), (.5, 1.95)], VID, 'Camara_vidrio', 40); aro(.5, .022, VID, (0, 0, 1.95), n='Camara_borde'); liquido([(.46, .04), (.46, 1.9)], .06)
raiz('Aparato_Fusion', radio=.8, boca=1.3)
caja(1.1, .8, .5, GRI, b=.06, n='Base_Fusion'); caja(.5, .02, .24, PAN, (-.18, -.405, .14), b=0, n='Pantalla'); cil(.08, .07, NEG, (.34, -.4, .26), (PI/2, 0, 0), n='Perilla_Fusion')
cil(.24, .42, OSC, (0, .05, .5), n='Bloque_calefactor'); cil(.13, .5, NEG, (0, -.05, .72), (PI/2+.35, 0, 0), n='Ocular_Fusion'); socket('Socket_Capilar', (0, .1, .92))
raiz('Capilar', radio=.2, boca=.8); cil(.045, .8, VID, n='Capilar_vidrio'); cil(.036, .16, TIN, (0, 0, .02), n='Muestra_Capilar')
raiz('Colorimetro', radio=.7, boca=.8)
caja(1.2, .9, .45, BLA, b=.06, n='Caja_Colorimetro'); caja(.7, .02, .26, PAN, (-.12, -.455, .1), b=0, n='Pantalla'); cil(.17, .1, NEG, (.2, .1, .45), n='Portaceldas'); socket('Socket_Celda', (.2, .1, .5))

# Biología y metales alcalinos
raiz('Perla', radio=.1, boca=.16); bola(.08, TIN, (0, 0, .08), n='Perla_metal')
raiz('Cilindro_Papa', radio=.12, boca=.46); cil(.1, .44, TIN, bis=.012, n='Papa')
raiz('Elodea', radio=.2, boca=1.0)
VEG = mat('Mat_Hoja', (58, 140, 62), .5)
tubo([(0, 0, 0), (.02, .01, .3), (-.02, 0, .6), (.01, 0, .92)], .018, VEG, 8, 'Tallo_Elodea')
for i in range(11):
    for j in range(4):
        a = j*PI/2+i*.6; z = .06+.08*i; ca, sa = math.cos(a), math.sin(a); L_ = .17-.006*i
        malla(nom('hoja'), [(0, 0, z), (ca*L_*.5-sa*.028, sa*L_*.5+ca*.028, z+.05), (ca*L_, sa*L_, z+.05), (ca*L_*.5+sa*.028, sa*L_*.5-ca*.028, z+.05), (ca*L_*.5, sa*L_*.5, z+.036)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (4, 1, 0), (4, 2, 1), (4, 3, 2), (4, 0, 3)], VEG, True)
raiz('Lampara_LED', radio=.4, boca=1.75)
cil(.34, .08, NEG, bis=.02, n='Base_LED'); tubo([(0, .1, .06), (0, .12, 1.0), (0, .05, 1.45), (0, -.12, 1.6)], .03, MET, n='Brazo_LED')
torno([(.08, 0), (.1, .02), (.3, .34), (.31, .36), (.28, .34), (.07, .03)], AZU, 'Pantalla_LED', 32, (0, -.16, 1.72), (PI*.72, 0, 0)); bola(.11, TIN, (0, -.32, 1.5), n='Foco_LED')
raiz('Microscopio', radio=.6, boca=1.9)
caja(.8, .95, .16, GRI, b=.05, n='Base_Micro'); caja(.24, .22, 1.15, BLA, (0, .32, .14), b=.05, n='Brazo_Micro'); caja(.6, .56, .06, NEG, (0, -.05, .62), b=.015, n='Platina')
cil(.09, .16, NEG, (0, -.05, .18), n='Luz_Micro'); caja(.3, .5, .2, BLA, (0, .1, 1.2), b=.05, n='Cabeza_Micro'); cil(.13, .07, OSC, (0, -.08, 1.12), n='Revolver')
for a in (-.5, .5): cil(.04, .22, MET, (a*.12, -.08, .92), (0, a*.5, 0), n=nom('objetivo'))
cil(.075, .42, NEG, (0, -.02, 1.34), (.45, 0, 0), n='Ocular_Micro'); cil(.11, .1, NEG, (.13, .32, .42), (0, PI/2, 0), n='Macro_Micro'); socket('Socket_Platina', (0, -.05, .69))
raiz('Portaobjetos', radio=.3, boca=.04); caja(.56, .2, .018, VID, b=0, n='Portaobjetos_vidrio'); caja(.16, .14, .008, TIN, (0, 0, .018), b=0, n='Muestra_Porta')
raiz('Disco_Papel', radio=.05, boca=.02); cil(.045, .012, TIN, n='Disco')
raiz('Halo', radio=.1, boca=.02); cil(.1, .004, TIN, seg=40, n='Halo_claro')
raiz('Fresa', radio=.16, boca=.34)
torno([(0, 0), (.05, .02), (.12, .12), (.155, .22), (.14, .3), (.07, .335), (0, .335)], TIN, 'Fresa_fruto', 24)
for i in range(6):
    a = i*PI/3; malla(nom('sepalo'), [(0, 0, .345), (math.cos(a-.35)*.07, math.sin(a-.35)*.07, .345), (math.cos(a)*.15, math.sin(a)*.15, .32), (math.cos(a+.35)*.07, math.sin(a+.35)*.07, .345)], [(0, 1, 2, 3), (3, 2, 1, 0)], VEG, False)
# Embudo con papel de filtro o con tela, sobre su propio soporte
raiz('Embudo_Filtro', radio=.5, boca=1.72, perfil=[[.03, 1.12], [.36, 1.6]], cap=60)
torno([(.05, .74), (.05, 1.08), (.42, 1.68), (.44, 1.68), (.44, 1.7)], VID, 'Embudo_Filtro_vidrio', 36); torno([(.004, 1.1), (.38, 1.62)], mat('Mat_Papel', (246, 243, 232), .9), 'Papel_Filtro', 36); liquido([(.03, 1.12), (.36, 1.6)], .3)
aro(.3, .02, MET, (0, 0, 1.46), n='Aro_Embudo'); tubo([(0, .3, 1.46), (0, .62, 1.46)], .02, MET, n='Brazo_Embudo'); tubo([(0, .62, 0), (0, .62, 1.75)], .03, MET, n='Varilla_Embudo'); caja(.6, .4, .06, OSC, (0, .6, 0), b=.02, n='Base_Embudo')
# Columna para ver cómo pasa el agua por un suelo
raiz('Columna_Suelo', radio=.36, boca=1.75, perfil=[[.26, .72], [.26, 1.7]], cap=260)
torno([(.05, .56), (.05, .66), (.27, .7), (.29, .72), (.29, 1.72)], VID, 'Columna_vidrio', 36); aro(.29, .02, VID, (0, 0, 1.72), n='Columna_borde'); liquido([(.26, .72), (.26, 1.7)], .3); cil(.262, .55, TIN, (0, 0, .72), n='Suelo')
for i in range(3):
    a = PI/2+i*2*PI/3; tubo([(math.cos(a)*.3, math.sin(a)*.3, .95), (math.cos(a)*.42, math.sin(a)*.42, 0)], .022, OSC, n=nom('pata'))
aro(.3, .02, OSC, (0, 0, .95), n='Aro_Columna')

bpy.ops.export_scene.gltf(filepath=SAL, export_format='GLB', export_apply=True, export_extras=True, export_yup=True, export_texcoords=False, export_animations=False, export_cameras=False, export_lights=False)
tri = sum(len(p.vertices)-2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons)
print('objetos', sum(1 for o in bpy.data.objects if o.type == 'EMPTY' and not o.parent), 'triángulos', tri)
