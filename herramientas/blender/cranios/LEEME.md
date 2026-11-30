# Cráneos de homininos (licencia CC BY)

Fuentes (Sketchfab, descarga permitida, CC BY 4.0). Los .glb originales NO están en el repositorio (pesan 75 MB); se vuelven a bajar con la API de Sketchfab (hace falta un token propio) o desde cada enlace:

| Archivo | Modelo | Autor | Enlace |
|---|---|---|---|
| sahel | Sahelanthropus tchadensis | geronimo0232 | https://sketchfab.com/3d-models/sahelanthropus-tchadensis-92212fd959e348e9bc95b60733270cb4 |
| afarensis | Australopithecus afarensis skull (cast) | Museo de Historia Natural de la Universitat de València | https://sketchfab.com/3d-models/australopithecus-afarensis-skull-cast-b23a6d2543ed4bd79ff327551ea77d10 |
| habilis | Homo habilis (recreation) | Museo de Historia Natural de la Universitat de València | https://sketchfab.com/3d-models/homo-habilis-recreation-db15d3dbfee849acb314c46a9a31c4ed |
| erectus | Homo erectus skull (recreation) | Museo de Historia Natural de la Universitat de València | https://sketchfab.com/3d-models/homo-erectus-skull-recreation-809bc537e5a648c9bc355f4b1541578d |
| neander | Homo neanderthalensis skull (cast) | Museo de Historia Natural de la Universitat de València | https://sketchfab.com/3d-models/homo-neanderthalensis-skull-cast-a1ffe02b7e2f42ff972953484f3212d3 |
| sapiens | Human skull SU39 from CT scan | SusanElaineJones | https://sketchfab.com/3d-models/human-skull-su39-from-ct-scan-e375b7b910d14547854ac7d1b2a5e1ed |

Pasos: bajar los .glb → convertir a .obj con `trimesh` (`pip install trimesh`; Blender no trae numpy) → `blender -b -P herramientas/blender/homininos.py -- <carpeta con los .obj y rot.json> homi3d-datos.js`.
`rot.json` (en esta carpeta) tiene la matriz de orientación de cada escaneo. Se descartaron las versiones CC BY-NC (Sahelanthropus y H. sapiens del museo de València).
