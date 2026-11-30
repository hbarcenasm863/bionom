# Embrión de 4 semanas (CC BY)

Modelo: «Human Embryo 4 Week», de Aaron Ellis (aellis43), 2014, Sketchfab, CC BY 4.0: https://sketchfab.com/3d-models/human-embryo-4-week-ab17a7cde30047c9897753a0440ef770
Escultura digital hecha «por observación» (Sculptris). El .glb original (9 MB) no está en el repositorio. Pasos: bajar el .glb → convertir a .obj con `trimesh` → `blender -b -P herramientas/blender/embrion.py -- embrion3d-datos.js ruta/emb4.obj` (Blender lo simplifica a ≈ 62 000 triángulos y le agrega el saco amniótico).
Otros candidatos revisados y NO usados: «Human Fetus» (bcxrlab) y «Fetus in womb» (Medical Animations), CC BY pero no mejoran los modelos propios; «Embryology 1.1 / 1.2» (Dr. Bee), diagramas con rótulos; «Trilaminar Embryonic Disc» (moh3li.web), demasiado tosco. Los modelos del 3D Atlas of Human Embryology son CC BY-NC-ND: no se pueden adaptar.

## Embrión de 6 semanas (adaptación)
`herramientas/blender/embrion6.py` abre la curvatura en C de la escultura anterior (obra derivada permitida por CC BY, con atribución): `blender -b -P herramientas/blender/embrion6.py -- emb4.obj emb6.obj` y luego `... embrion.py -- embrion3d-datos.js emb4.obj emb6.obj`. Se intentó alargar las yemas de las extremidades automáticamente, pero deformaba el abdomen y se quitó. Limitación: no tiene paletas ni ojos pigmentados.
