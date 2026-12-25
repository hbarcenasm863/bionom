# BioNom — Biología por niveles de organización

Sitio web interactivo de biología para bachillerato (6.° a 11.°), hermano de
**ChromaNom** (química orgánica) e **IonNom** (química inorgánica). Todo se
organiza alrededor de un **mapa de los 13 niveles de organización**, del átomo
a la biosfera.

Se publica con GitHub Pages y se puede instalar como aplicación (PWA).

## Módulos

| Archivo | Módulo | Qué tiene |
|---|---|---|
| `index.html` | Mapa de niveles | Mapa interactivo de los 13 niveles con tres ejemplos (tu cuerpo, un frailejón, un jaguar), progreso y reto de ordenar. El átomo enlaza a IonNom y la molécula a ChromaNom. |
| `celula.html` | La célula | Historia y teoría celular, tamaños, tipos, célula interactiva (animal, vegetal, bacteria), transporte de membrana, ósmosis, laboratorio virtual de papas, fotosíntesis y respiración (campana de Priestley), ciclo celular y mitosis, célula y medicina. |
| `reinos.html` | Reinos | Taxonomía, nombre científico, historia de la clasificación, Monera frente a arqueas y eubacterias, cinco reinos, clave dicotómica. |
| `virus.html` | Virus y antibióticos | Subpágina de Reinos: qué es un virus, ciclo, vacunas, simulación de resistencia a los antibióticos, plásmidos y cuándo sirve un antibiótico. |
| `muestreo.html` | Muestreo de biodiversidad | Subpágina de Ecosistemas: cuadrantes, transecto, captura-recaptura, otras técnicas y bitácora. |
| `sistemas.html` | Sistemas | Tejidos, cuerpo humano ilustrado por sistemas (incluye el inmune), recorridos animados, defensas y vacunas, homeostasis, reproducción y desarrollo embrionario. |
| `genetica.html` | Genética | Alelos, Mendel, Punnett para llenar, dihíbrido, meiosis, dominancia incompleta, grupos ABO, daltonismo, herencia poligénica, genealogías, ADN, tipos de ARN, del gen a la proteína paso a paso (replicación, transcripción y traducción), del gen a la proteína, mutaciones, biotecnología y ética. |
| `evolucion.html` | Evolución | Hitos de la biología, Lamarck y Darwin, selección natural con polillas, pinzones, deriva genética, selección artificial, evidencias, evolución humana, endémicas e invasoras, eras geológicas. |
| `ecosistemas.html` | Ecosistemas | Bióticos y abióticos, cadenas y red trófica, pirámide de energía, ciclos del agua, del carbono y del nitrógeno, relaciones, nicho y adaptaciones, poblaciones. |
| `regiones.html` | Ecosistemas de Colombia | Mapa interactivo de las regiones naturales con 22 lugares, tipos de ecosistema, pisos térmicos, especies amenazadas y reto. |
| `ambiente.html` | Ambiente y cambio climático | Efecto invernadero, datos de CO₂, causas en Colombia, consecuencias por región, El Niño y La Niña, océanos, energías, huella de carbono, mitigación y adaptación. |
| `juego.html` | Juego | 536 preguntas de 4 tipos en 10 temas (al menos 40 por tema) con 3 intentos y pistas, crucigrama, sopa de letras y ahorcado. Modo libre (el Modo Estudiante está desactivado hasta 2027). |
| `docente.html` | Docente | Guías de 4 sesiones, talleres, evaluaciones tipo Saber 11, laberintos, crucigramas, ahorcado, sopa de letras, criptograma genético, mapa conceptual y detective biológico, con versiones y clave. |
| `laboratorio.html` | Laboratorio virtual | 15 prácticas guiadas en 3D, una o más por tema: ósmosis en papa, mitosis en cebolla, reinos al microscopio, antibiograma, fotosíntesis en Elodea, CO₂ con indicador, amilasa y temperatura, nutrientes en alimentos, pulso y ejercicio, esquejes, ADN de fresa, cruces de maíz, selección natural, bioindicadores de una quebrada y retención de agua en suelos. El estudiante monta el experimento, toma sus datos, **decide los resultados** y entrega el informe. |
| `referencias.html` | Hojas de referencia | 11 hojas de una página carta, con logo, marca de agua y licencia, para ver o descargar en PDF: niveles de organización, método científico e informe, microscopio, célula, mitosis y meiosis, clasificación, sistemas del cuerpo, biomoléculas y nutrición, genética mendeliana, código genético y ecosistemas. |

## Cómo se navega (versión 2.112)

- **Bienvenida paso a paso** (`bienvenida.js`): al entrar por primera vez a la portada se abre una guía de 5 pasos (incluye escoger el nivel Básico, Medio o Completo, que usa el Juego). Se vuelve a abrir con el botón «¿Cómo empiezo?» o con `index.html?bienvenida=1`.
- **Ruta de estudio** (portada): los 10 módulos en orden, en tres grupos, con «Tu siguiente paso» y las subpáginas colgando de su módulo. El reto de ordenar los niveles quedó plegado.
- **Modo tarjetas** (`tarjetas.js`, las 12 páginas de contenido): cada página es un tema general y cada sección es una tarjeta. Se ve el mazo, se abre una tarjeta y se va y viene con «‹ Anterior», «Siguiente ›» o «Todas las tarjetas». «Ver todo seguido» devuelve la página larga (se recuerda en el equipo; también `?vista=todo`). Un enlace con `#sección` abre esa tarjeta, y al imprimir sale todo.

## Accesos del panel docente (versión 2.112)

El panel docente (`docente.html`) puede exigir un **código personal**, que reparte el administrador. Los códigos los valida un **script de Apps Script aparte** (`accesos-docentes.gs`, que vive en este repositorio y es el mismo para BioNom, ChromaNom e IonNom): una sola lista de códigos, y no hay que tocar ni redesplegar los scripts del Modo Estudiante. Está **apagado** hasta que se haga esto una sola vez:

1. En [script.google.com](https://script.google.com) crear un **proyecto nuevo** y pegar `accesos-docentes.gs`.
2. ⚙️ **Configuración del proyecto → Propiedades de la secuencia de comandos → Agregar propiedad**: nombre `ADMIN_CLAVE`, valor = la clave de administrador (no va en el repositorio).
3. **Implementar → Nueva implementación → Aplicación web**, «Ejecutar como: yo», «Quién tiene acceso: cualquier persona». Copiar la URL que termina en `/exec`. (La hoja «Accesos de docentes» se crea sola en Drive.)
4. Pegar esa URL en `URL_ACCESO` de `acceso-docente.js` y cambiar `ACTIVO` a `true`; subir a `main`. Hacerlo en los tres sitios (la misma URL).
5. Abrir `docente.html`, tocar **🔑 Soy el administrador**, escribir la clave y crear un código por colega (nombre, vigencia opcional y si sirve en los tres sitios o solo en uno). Cada código sale como `K7MQ-4WXD`. Se puede revocar, reactivar o borrar desde la misma pantalla, o editando la hoja «Docentes» (columna Estado: `activo` o `revocado`).

Tras 6 claves de administrador equivocadas, el administrador queda bloqueado 15 minutos. Cada vez que se cambie `accesos-docentes.gs`: Implementar → Administrar implementaciones → Editar → Nueva versión. Límite: BioNom es un sitio estático; el acceso frena a quien entra por el menú, pero no es una caja fuerte (los archivos de preguntas son públicos).

## Modo Estudiante

Funciona igual que en IonNom: `bionom-analytics.gs` es el backend en Google
Apps Script. Por ahora está **desactivado** (se configurará en 2027): el juego
funciona solo en modo libre. Para activarlo:

1. Abrir [script.google.com](https://script.google.com) con la cuenta de Google del docente y crear un proyecto nuevo.
2. Copiar todo `bionom-analytics.gs` y pegarlo en el editor (reemplazando lo que haya).
3. Ajustar al inicio del archivo las fechas del periodo (`FECHA_INICIO_PERIODO` y `FECHA_FIN_PERIODO`).
4. Ejecutar una vez `instalarActualizacionAutomatica` (▶ Ejecutar) y aceptar los permisos. Se crea sola la hoja «BioNom — Registro de resultados» en Drive.
5. En la pestaña **Estudiantes** de esa hoja, una fila por estudiante: Código (6 dígitos: grado, curso y número, por ejemplo 080312), Nombre y Curso.
6. En el editor: **Implementar → Nueva implementación → Aplicación web**, «Ejecutar como: yo» y «Quién tiene acceso: cualquier persona». Copiar la URL que termina en `/exec`.
7. En `juego.html`: pegar esa URL en `var APPS_SCRIPT_URL=''` y cambiar `MODO_ESTUDIANTE_ACTIVO` a `true`.
8. Cada vez que se modifique el `.gs`: **Implementar → Administrar implementaciones → Editar → Nueva versión**.

Las estadísticas se recalculan solas cada 30 minutos (o con `recalcularAhora`).

---

Desarrollado por **Harvey Bárcenas Morales** · Licencia CC BY-NC 4.0
