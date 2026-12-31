# Instrucciones para Claude en este repositorio (BioNom)

BioNom es el sitio de biología del docente, hermano de ChromaNom (química
orgánica) e IonNom (química inorgánica). Toma las mismas ideas: páginas de
teoría muy interactivas, juego con Modo Libre y Modo Estudiante, generador
docente y PWA instalable. Todo se organiza alrededor del **mapa de niveles de
organización** de la portada (`index.html`).

## Regla 0: leer primero `HISTORIAL_CAMBIOS.md`

Al empezar **cualquier** sesión en este repositorio, Claude lee primero
`HISTORIAL_CAMBIOS.md` (empezando por la versión más reciente) antes de tocar
código o responder sobre el proyecto. Ahí está todo lo hecho, lo pendiente y los
pasos manuales.

## Push a `main`

El docente estableció (10-11-2026, ratificado el 22-11-2026 para los tres sitios) que hacer **push a `main` está autorizado**:
cuando una tarea queda lista y probada, Claude hace commit y push a `main` sin
volver a preguntar. Si en una sesión el docente indica otra cosa, se respeta lo
que diga en esa sesión.

## Regla obligatoria: registrar cada sesión en `HISTORIAL_CAMBIOS.md`

Al terminar cada sesión que modifique archivos, Claude DEBE, sin que se lo
pidan:

1. Agregar una entrada nueva **arriba de todas** en `HISTORIAL_CAMBIOS.md`,
   con número de versión (1.1, 1.2… o 2 si el cambio es grande), fecha, contexto (qué pidió el docente y por qué), cambios por archivo
   o tema, pasos manuales pendientes y lo que quedó sin resolver.
2. Dejar los cambios y la entrada en `main` (este repositorio no usa pull
   requests como flujo normal).
3. Hacer commit y push de la entrada junto con los cambios.

Si la sesión fue solo de consulta, no hace falta registrar nada.

## Regla: toda auditoría de contenido se hace con agentes expertos

Establecida por el docente (22-11-2026). Cada lote de preguntas, guías, talleres
o contenido nuevo que se agregue a los bancos o a las páginas **se audita con
agentes expertos independientes** (no basta la revisión del mismo autor), uno
por cada categoría que el contenido necesite. Como mínimo:

- **Experto en ciencias naturales** de la disciplina (biología, química orgánica
  o química inorgánica): resuelve cada pregunta a ciegas y verifica datos,
  cálculos, nomenclatura y rigor científico.
- **Experto en evaluación Saber 11 / Icfes**: modelo basado en evidencias,
  competencia y afirmación correctas (`c`, `af`), calidad de ítem y distractores.
- **Experto en currículo MEN**: Estándares Básicos de Competencias y DBA que
  cubre cada pregunta.
- **Experto en datos, tablas y gráficas** (cuando haya): calidad de libro de
  texto, unidades, fuentes o «Datos de ejemplo», y que los datos sustenten la clave.
- Otros expertos según el contenido (didáctica y principios de Mayer, fórmulas
  sin paréntesis, imágenes y licencias, accesibilidad, etc.).

Los agentes reciben el archivo del lote, resuelven a ciegas y entregan una
versión corregida más un informe; Claude aplica el informe completo, regenera
lo que dependa (p. ej. `saber-juego.js`) y deja constancia en el historial de
cuántos agentes participaron y qué hallaron.

## Regla: todo contenido se revisa contra `REFERENTES_CURRICULARES.md`

Establecida por el docente (23-11-2026). `REFERENTES_CURRICULARES.md` (el mismo
archivo en BioNom, ChromaNom e IonNom) resume, grado por grado de 6.° a 11.°,
los Estándares Básicos de Competencias (MEN, 2004), los DBA (MEN, 2016) y los
Aprendizajes priorizados (SED Bogotá, 2025) de biología, química y física, más
el modelo basado en evidencias del Icfes (DCE, Marco Saber 11.° 2019).

- **Antes de agregar** preguntas del juego, Saber, abiertas, guías, talleres,
  evaluaciones, crucigramas, sopas, ahorcados, criptogramas, detective o
  laberintos, se pasa la lista de verificación de su sección 7: grado y DBA,
  estándar, priorizado, competencia, vocabulario del grado y rigor.
- **Toda pregunta de opción múltiple se construye con el modelo basado en
  evidencias del Icfes** (sección 6): primero competencia (`c`), afirmación
  (`af`), evidencia del Marco, componente y nivel (1 a 4); después la tarea y el
  ítem, con distractores que nacen de errores concretos.
- Los agentes expertos que auditan cada lote reciben este archivo y verifican
  contra él; el historial deja constancia de lo que encontraron.
- Si se cambia el archivo en un repositorio, se copia igual a los otros dos.

## Regla: MDEC y principios de Mayer, siempre

Pedido por el docente (29-12-2026). En toda página, pregunta, guía, video o simulación se tienen en cuenta el
**MDEC** (cuando aparezcan nombres o fórmulas químicas, con los tonos de ChromaNom e IonNom) y los **principios
del aprendizaje multimedia de Mayer**: una idea por cuadro, texto corto junto a lo que nombra, lo que no actúa
atenuado y pasos al ritmo del estudiante («Anterior» y «Siguiente»).

**Nombres específicos en 11.° (30-12-2026).** Se nombran las enzimas, los catalizadores y los reactivos concretos y
se explica qué hacen. Simplificar no es quitar el término ni crear errores conceptuales.

## El banco del panel docente vive en `datos/` (24-12-2026)

`docente-datos.js` y `saber-juego.js` se **generan**: no se editan a mano. La fuente es `datos/`:
- `datos/saber/<tema>.json`: preguntas tipo Saber 11, **una por línea**, cada una con su `id` fijo. El `id` lo pone el
  programa y **nunca se cambia**, aunque se corrija el texto (Aldebaran lo usa para el historial de «ya usadas»).
- `datos/temas.json`, `datos/abiertas.json`, etc.: lo demás. Las expresiones de búsqueda se escriben `"$re:/^alcanos$/"`.
- `datos/logica.js`: lo poco que se calcula en la página (los modelos de 5, 6 y 7 reinos: las preguntas de un modelo llevan `m`).

**Para agregar o corregir preguntas:** editar el archivo del tema (la nueva va sin `id`) y correr `node herramientas/datos.js`.
Un tema nuevo es un archivo nuevo en `datos/saber/`. **Ya no se agregan bloques de parches al final de `docente-datos.js`**; si una sesión
los agregó por costumbre, `node herramientas/datos.js absorber` los pasa a `datos/`.
Las etiquetas del Icfes y del MEN (`c`, `af`, `ev`, `nd`, `dba`, `curso`) van en cada pregunta; `revision-ref.js` solo conserva las
de preguntas que vienen de otros archivos.

El programa **no genera nada** si una pregunta no tiene cuatro opciones distintas, explicación o afirmación, si `c` contradice a `af`,
si hay `id` o preguntas repetidas, o si la explicación nombra opciones por su posición («la opción B», «la segunda»), porque el sitio
las baraja. Avisa si un tema baja de 30 preguntas o si la correcta es bastante más larga que las demás.
GitHub corre lo mismo en cada cambio (`.github/workflows/revisar.yml`): si sale una ✗ roja, hay que arreglarlo.
`herramientas/datos.js` es el mismo archivo en los tres sitios: si se cambia en uno, copiarlo a los otros dos.

## El laboratorio y el Modo Estudiante comparten quién entró (25-12-2026)

Cuando el estudiante valida su código en `juego.html`, la página guarda
`<sitio>_estudiante` en el navegador (`{cod, nom, cur, t}`, válido 12 horas) y lo
borra al cambiar de estudiante o volver a Modo libre. El laboratorio virtual
(`lab3d.js`, el mismo archivo en los tres sitios) lo lee: el informe no vuelve a
pedir el nombre, muestra el aviso «🏫 Modo Estudiante» con nombre, curso y código,
y la hoja impresa o el Word llevan el **código** en el encabezado, para que el
docente sepa de quién es cada informe. El botón «No soy yo» borra esa identidad
(equipo compartido) y devuelve las casillas de nombre y curso.

**Lo que todavía NO hace:** el informe del laboratorio no se registra solo en la
hoja de cálculo; se entrega impreso, en Word o compartido desde el celular.

**Decidido para enero de 2027 (25-12-2026).** Cuando el docente vuelva a
implementar los Apps Script, el botón «📤 Enviar al docente» debe **guardar el
informe en una carpeta de Google Drive**. Eso necesita un endpoint nuevo en
`*-analytics.gs` (recibe el informe y lo escribe en la carpeta con
`DriveApp`), el envío desde `lab3d.js` y el redespliegue manual de la Web App
de los tres sitios. Antes de programarlo, acordar con el docente cómo se
organiza la carpeta (por curso, por práctica o por fecha), el nombre de cada
archivo y el formato (Word o PDF).

## Convenciones

- El usuario es docente de biología/química en Colombia, no necesariamente
  técnico: explicaciones y mensajes de commit claros, en español, sin jerga.
- El docente es hombre: «el docente», «al docente», también en el historial,
  comentarios y commits.
- Antes de dar por resuelto un bug, reproducirlo con Playwright (Chromium
  está disponible).
- Para probar el Modo Estudiante usar el código **`110106`**.
- `juego.html` y las demás páginas se sirven directo por GitHub Pages: basta
  hacer push a `main`.
- `bionom-analytics.gs` NO se despliega solo: hay que copiarlo al editor de
  Apps Script y crear una nueva versión de la implementación (Implementar →
  Administrar implementaciones → Editar → Nueva versión). Avisar siempre.
  Redesplegar ≠ recalcular: las hojas de estadísticas solo se reescriben con
  `recalcularAhora()` o con el disparador automático de 30 min.
- **Service worker y `?v=`.** Los `.js` y `.css` locales se piden con
  `?v=N` en todas las páginas y `sw.js` los sirve «red primero». Si se agrega
  un archivo o cambia mucho un CSS/JS, subir `CACHE` en `sw.js`
  (por ejemplo `bionom-v12` → `bionom-v13`) y el `?v=` de las páginas en el
  mismo commit. No repetir archivos en `ASSETS`: un archivo repetido hace
  fallar la instalación de la app.
  **Subir `CACHE` en cada publicación**, aunque solo cambie un `.html`: el
  aviso «Nueva versión disponible» de la app instalada solo aparece cuando
  cambia `sw.js` (versión 2.25).

- **Antes de cada commit:** correr `node herramientas/revisar-sintaxis.js` (revisa todos los `.js` y los scripts dentro de las
  páginas). Un error de sintaxis rompe la página entera y no se ve probando solo los datos (versión 2.66: un `+'+(` mal escrito dejó
  sin funcionar el panel docente en las versiones 2.61 a 2.65). Después, abrir la página afectada con Playwright.

- **Emojis:** no usar banderas (Windows no las dibuja: para Colombia usar
  `<span class="co"></span>`) ni emojis de la versión 12 en adelante (🫁 🫀
  🫘 🫧 🪸 🩸 🟢…), porque en el Windows del docente salen como
  rectángulos negros.

## Arquitectura

| Archivo | Qué es |
|---|---|
| `bio.css` | Para texto naranja usar `--cn-naranja-tx` (contraste AA), no `--cn-naranja`. Estilos comunes y componentes (`.chequeo`, `.pasos`, `.flip`, `.tabs`, `.term`, `.fig`/`.det`, `.tl`, clasificador). Usa los nombres de clase de ChromaNom (`.cn-page-head`, `.sec`, `.cn-btn`) para que funcionen `narracion.js` y `actividades.css`. |
| `bio.js` | Menú, barra inferior del celular, pie, progreso en `localStorage` (`bionom_visitas`, `bionom_secciones`), montaje de componentes y `BIO.clasificar()`. La lista `MODULOS` dice qué niveles de organización estudia cada módulo: la usa el mapa de la portada. |
| `index.html` | Mapa interactivo de los 13 niveles de organización. |
| Orden de los módulos | Desde la versión 2.26 (auditoría de secuencia 6.°–9.°): Célula → División → Reinos → Ecosistemas → Ecosistemas de Colombia → Ambiente → Sistemas (Funciones, Nutrición) → Reproducción → Genética → Evolución. Si se agrega o mueve un módulo, actualizar `MODULOS` y los botones `.sig` de las páginas vecinas. Lo que sea de 10.°–11.° se marca con `<span class="nivel-prof">Profundización 10.°–11.°</span>` en su título. |
| Subpáginas | Un módulo con `padre:'id'` en `MODULOS` es subpágina de ese tema: no sale en el menú de arriba, sale sangrado en «Más», y `bio.js` pone arriba la barra `.sub-nav` de la familia. Hoy `funciones.html` y `nutricion.html` son subpáginas de `sistemas.html`. **Regla:** las páginas nuevas se agregan como subpáginas de un tema principal y con sus `niveles`, para que cuelguen del mapa de niveles de organización sin desordenar el menú. |
| Modelo de reinos | El docente escoge 5, 6 o 7 reinos y con o sin dominios (en `reinos.html` o en el recuadro de `docente.html`). Se guarda en `bionom_clasificacion` o llega por el enlace `?reinos=6&dominios=si`; `window.BIO_CLASIF` (en `bio.js`) lo lee. Los datos de reinos llevan `m:'5'|'6'|'7'|'56'|'67'` (modelos en que sirven) y `d:1` (solo con dominios), y `banco.js`, `docente-datos.js` y `ahorcado-datos.js` filtran o ajustan al cargar. **Regla:** contenido nuevo de reinos que dependa del modelo debe llevar esas marcas o nombrar el modelo («en el modelo de cinco reinos»). |
| `celula.html`, `microscopio.html`, `division.html`, `reinos.html`, `virus.html`, `muestreo.html`, `sistemas.html`, `funciones.html`, `nutricion.html`, `reproduccion.html`, `genetica.html`, `evolucion.html`, `ecosistemas.html`, `regiones.html`, `ambiente.html` | Módulos de contenido. `cuerpo.js` dibuja el cuerpo humano; `fondo-plantas.svg` es el fondo de plantas de Colombia. |
| `mapa-colombia.js` | Contornos simplificados de las regiones naturales y departamentos (de los límites del DANE/MGN 2018). La franja del Pacífico en Valle, Cauca y Nariño es aproximada. |
| `repro-anim.js` | Animaciones con volumen de `reproduccion.html` (`ANIM.montar(el,'nombre')` o `<div data-anim="nombre">`). Cada paso dibuja la escena según su avance; los degradados llevan nombres únicos por animación. |
| `banco.js` | Banco de preguntas del juego y del generador (`BANCO_BIO`), al menos 40 por tema y al menos 40 cortas por tema para los laberintos (opciones de hasta 36 caracteres o verdadero/falso). Cada pregunta lleva `p` (2 pistas: general y concreta, sin la respuesta) y `exp` (explicación completa). Al final, `BIO_AJ` agrega pistas a preguntas existentes y `BIO_NUEVAS` agrega preguntas. |
| Marca `sub:'virus'` | Virus y antibióticos **no es un tema del banco** (versión 2.142): cada pregunta sigue en su tema curricular y lleva `sub:'virus'` (en `banco.js` o en `datos/saber/`); el juego las reúne en el botón «🦠 Virus y antibióticos» (`COLEC` y `esDe()` en `juego.html`, `?tema=virus`). Una pregunta nueva de virus, vacunas o antibióticos lleva la marca. No tiene palabras para crucigrama, sopa ni ahorcado. |
| `retos.js` | Reglas comunes de los juegos de los tres sitios (mismo archivo en ChromaNom e IonNom): 3 intentos con pistas progresivas, crucigrama y sopa de letras de 10 palabras, ahorcado y tiempos según la dificultad. No tiene bancos: cada sitio le pasa los suyos. |
| `juego.html` | Juego con Modo Libre y Modo Estudiante. Tiene niveles Básico (6.°–7.°), Medio (8.°–9.°) y Completo (10.°–11.°): `nivelDe()` da a cada pregunta y palabra su nivel mínimo por tema y por palabras clave; se guarda en `bionom_nivel_juego` o llega con `?nivel=basico|medio|completo`. Si se agrega un tema o contenido de profundización, revisar esas listas. |
| `dba-bio.js` | Curso mínimo de cada pregunta según los **DBA** de Ciencias Naturales del MEN (V.1, 2016): textos oficiales de los DBA de biología de 6.° a 11.° (`DBA`), curso base de cada tema (`BASE`) y reglas por palabras clave (`CURSOS`, se evalúan sobre el enunciado y la opción correcta, no sobre la explicación ni los distractores). Una pregunta puede traer `curso:6..11` y `dba:'9.6'` (DBA del MEN) escritos a mano (se respetan). Desde la versión 2.58 **todas** las preguntas tienen DBA: `BIO_DBA.dba(pregunta)` usa el escrito, el de `dba-ajustes.js` (ajustes pregunta por pregunta de la auditoría, clave «tema|comienzo del enunciado») o lo deduce por tema y palabras clave (`DBA_TEMA`). Lo que ningún DBA nombra lleva la etiqueta **`sin`** («sin DBA propio»). El curso nunca es menor que el grado del DBA. Cada DBA debe tener **20 o más** preguntas del Juego, Saber 11 y abiertas (conteo exacto en `MATRIZ_DBA.md`). Lo que ningún DBA nombra (etapas de la respiración celular, etc.) va como profundización de 10.°. Lo usa `docente-app.js`; el juego sigue con los tres niveles de `nivel-bio.js`. Cobertura en `MATRIZ_DBA.md`. |
| `nivel-bio.js` | Reglas de nivel (Básico 6.°–7.°, Medio 8.°–9.°, Completo 10.°–11.°) compartidas por `juego.html` y `docente-app.js`: `nivelDe(tema,texto)` y `BIO_NIVEL.de(pregunta)`. Una pregunta puede traer `niv:1|2|3` escrito a mano (se respeta): úsalo cuando la explicación nombre Krebs o glucólisis pero la pregunta sea de la idea general. Las preguntas abiertas con nivel fijo van en `BIO_NIVEL.FIJO` (por el comienzo del texto). Si se agrega contenido de profundización, sumar sus palabras a `NIV_PROF`. |
| `laboratorio.html`, `laboratorio/` | **Laboratorio virtual** (versión 2.141): 15 prácticas guiadas de biología, una o más por tema (ósmosis en papa, mitosis en cebolla, reinos al microscopio, antibiograma, fotosíntesis en Elodea, CO₂ con azul de bromotimol, amilasa y temperatura, nutrientes en alimentos, pulso y ejercicio, esquejes, ADN de fresa, cruces de maíz, selección natural, bioindicadores de una quebrada y retención de agua en suelos). El motor `laboratorio/lab3d.js` (con `lab3d-mas.js`, `lab3d-sonido.js` y `lab3d.glb`, modelado en `herramientas/blender/laboratorio_glb.py`) es **el mismo archivo de IonNom y ChromaNom**: si se cambia en uno, copiarlo a los otros dos. Va en su propia carpeta porque el `lab3d.js` de la raíz es otro motor (las fichas 3D de las páginas). Las prácticas están en `laboratorio/lab3d-practicas.js` y `-practicas2.js`, la vista de partículas en `-particulas.js` y las portadas en `laboratorio/lab/<id>.webp`. Guion técnico: `GUIONES_LABORATORIO.md` (generado con `node herramientas/guiones-laboratorio.js`). Pruebas: `node herramientas/probar-laboratorio.js <url>` y `node herramientas/probar-particulas.js`. **Regla: los resultados nunca salen solos.** Una práctica con `res:1` (o con campos `res:1` / `_r` en la tabla) agrega el paso `STATE_RESULTADOS`: la columna de conclusión queda vacía («lo decides al final») y el estudiante la elige o la calcula al terminar de medir. Toda práctica nueva que tenga conclusiones las pide así. |
| `tarjetas.js`, `bienvenida.js`, `acceso-docente.js` | Versión 2.112 (`tarjetas.js` y `acceso-docente.js` son el mismo archivo en BioNom, ChromaNom e IonNom: solo cambia su bloque `SITIO`; si se cambian, copiarlos a los otros dos). `tarjetas.js` (en las 12 páginas con índice `.toc`) convierte cada `.sec[id]` en una tarjeta: mazo, anterior/siguiente, «Ver todo seguido» (`bionom_vista`), `#sección` abre la tarjeta; las ocultas son `display:none` y al abrir una se lanza `resize` y el evento `bio-tarjeta`. **Una página nueva con índice y 4 o más secciones lo recibe poniéndole `<script src="tarjetas.js">` antes de `text-zoom.js`.** `bienvenida.js` es la guía de 5 pasos de la portada (`bionom_bienvenida`). `acceso-docente.js` pide código al abrir `docente.html` (los valida el script aparte `accesos-docentes.gs`, de este repositorio y común a los tres sitios; clave de administrador en su propiedad `ADMIN_CLAVE`; si se cambia, avisar que hay que crear una nueva versión de su implementación); está apagado mientras `ACTIVO=false` (ver README). |
| `division3d.js`, `division3d-datos.js`, `herramientas/blender/division.py` | **Película 3D de la mitosis y la meiosis** de `division.html` (versión 2.121). `division.py` (Blender/`bpy`) modela cromátidas, célula, núcleo, centriolos y anillo con claves de forma («hilo», «partida») y genera `division3d-datos.js`. `division3d.js` define cada película por poses por fase (`mitosis()`, `meiosis(ori)`) y las mezcla; se monta con `<div data-div3d="mitosis|meiosis">` y se carga perezosamente. Para cambiar una pieza: editar `division.py`, volver a correrlo y subir `?v=` en `division.html`. |
| `docente.html` | Panel docente con filtro de **curso** (`#g-curso`, 6.° a 11.°, versión 2.56, según los DBA de Ciencias Naturales: filtra Saber, Juego y abiertas; un tema con menos de 15 preguntas Saber hasta ese curso sube al primero que las tenga y el panel avisa; muestra el DBA citado; `#g-dba-sel` deja escoger «Solo un DBA» (de cualquier curso); las preguntas oficiales del Icfes solo desde 10.°) y 11 pestañas: Guías de 4 sesiones, Talleres y Evaluaciones tipo Saber 11 (`docente-app.js`, contenido en `docente-datos.js`), Laberintos (`laberinto.js`, copia del de ChromaNom con preguntas de `banco.js`), Crucigramas (`crucigrama.js`, armado con `retos.js`), Ahorcado y Sopa (`ahorcado.js`, `sopa.js`), Criptograma genético, Mapa conceptual y Detective biológico (`extras.js`, el mismo archivo de ChromaNom e IonNom, con `window.EXTRAS_SITIO`) y Laboratorio (comprueba los datos del informe de un estudiante por el número de muestra; carga el motor de `laboratorio/` solo al abrir la pestaña). No tiene pestaña de orientaciones: los pasos del Modo Estudiante están en `README.md`. |
| `banco-sel.js`, `banco-sel-cfg.js`, `referentes-men.js` | **Banco de preguntas** del panel docente (pestaña «📚 Banco de preguntas», versión 2.80). `banco-sel.js` es el mismo archivo en ChromaNom e IonNom: filtra las preguntas Saber por grado, DBA, estándar básico, aprendizaje priorizado, tema, competencia y afirmación, deja elegirlas y, con la selección activa, intercepta `SABER_ICFES.elegir` para que guías, talleres y evaluaciones usen las elegidas (completa al azar si piden más). `referentes-men.js` (generado, igual en los tres sitios) trae los textos oficiales: 29 DBA V.1 (MEN 2016), 243 Estándares Básicos (MEN 2004) y 30 aprendizajes priorizados (SED Bogotá 2025, CC BY-NC-ND: se citan sin adaptar). `banco-sel-cfg.js` (generado) trae lo propio del sitio y la tabla tema → DBA → estándares y priorizados, auditada por un agente experto; cada pregunta hereda de su tema (en BioNom, el DBA lo da `dba-bio.js`). Si se agrega un tema o una pregunta nueva, revisar esa tabla. |
| `palabras-dba.js`, `palabras-dba-datos.js` | Curso y DBA de cada palabra del banco de palabras (versión 2.90). `palabras-dba.js` (igual en los tres sitios) pone el selector «Palabras hasta el curso» en Crucigramas, Ahorcado, Sopa y Criptograma del panel docente; `palabras-dba-datos.js` es generado desde la revisión de un agente experto MEN. Si se agrega una palabra, agregarle su DBA y curso ahí. |
| `docente-datos.js` | Solo contenido del panel docente: `TEMAS` (sesión 1 de aprendizajes previos, sesión 2 con lectura y mapa de ideas, autoevaluación «Puedo…»), `SABER` (40 preguntas tipo Saber 11 por tema; la primera opción es la correcta en el archivo), `ABIERTAS` (40 por tema) y `window.DETECTIVE` (5 historias por tema, cada una con 8 frases dudosas). Lo agregado en la versión 2.4 está al final del archivo, dentro de un bloque que hace `push`. |
| `saber-icfes.js`, `icfes-datos.js`, `img/icfes/` | Modelo basado en evidencias del Icfes. `saber-icfes.js` (el mismo archivo en ChromaNom e IonNom) tiene las competencias y afirmaciones de la prueba Saber 11, reparte las preguntas de la evaluación entre las tres competencias y arma la matriz. `icfes-datos.js` tiene las preguntas oficiales del cuadernillo 2026 que son de biología, **copiadas sin cambios y siempre con su crédito**. Las preguntas nuevas tipo Saber deben llevar `c` ('uso', 'exp' o 'ind') y `af` (código de la afirmación). Una pregunta puede traer sus datos en `tabla:[[encabezados],[fila]…]` o en `graf:{tipo:'lin'|'bar',x,y|series,ex,ey,ymin}`; `saber-icfes.js` las dibuja (evaluación y juego). |
| `saber-juego.js`, `herramientas/generar-saber-juego.js` | Preguntas Saber del panel docente pasadas al juego (generadas: si cambian las de `docente-datos.js`, volver a correr `node herramientas/generar-saber-juego.js`). |
| `fotos.js`, `fotos-datos.js`, `img/fotos/` | Fotos reales de bancos libres con su cita APA debajo (`FOTO(clave,pie)`). Ver «Regla de imágenes». |
| `globulo3d.js`, `globulo3d-datos.js`, `herramientas/blender/globulo.py` | **Ficha viva 3D del glóbulo rojo** (sección «La ósmosis» de `celula.html`, versión 2.123). `globulo.py` (Blender 4) genera una malla con tres formas (disco, hinchado, crenado) con los mismos vértices; `globulo3d.js` las mezcla con three.js según el control de sal (`GLOBULO3D.montar(el,{textos:SAL}).nivel(0..4)`), con partículas de sal y agua y rótulos flotantes. Se carga perezosamente y comparte el control `#sal` con los dibujos 2D. Si se cambia la forma, volver a correr Blender y subir `?v=` en `celula.html`. |
| `celula3d.js`, `celula3d-datos.js`, `vendor/three.min.js`, `herramientas/blender/organelos.py` | **Célula en 3D** de `celula.html` (sección «Las partes de la célula», versión 2.93). Los organelos se modelan en Blender (`blender -b -P herramientas/blender/organelos.py -- celula3d-datos.js`, Blender 4.x) y se exportan como mallas cuantizadas en base64 (cada organelo trae «partes» con nombre, color y transparencia). `celula3d.js` arma con three.js (r149, copia local) la célula animal, vegetal y bacteria cortadas (se quita un octante con planos de recorte), resalta y acerca el organelo tocado y tiene «Ver por dentro» (organelo solo, cortado, con la lista de sus partes). Se carga **perezosamente** (solo al llegar a la sección, y no si hay ahorro de datos); el esquema 2D sigue de respaldo sin WebGL. Para cambiar un organelo: editar su función en `organelos.py`, volver a correr Blender y subir `?v=` en `celula.html`. |
| `fotosintesis3d.js`, `corazon3d.js`, `seleccion3d.js`, `invernadero3d.js`, `enzima3d.js`, `trofica3d.js` (+ `*-datos.js`, `herramientas/blender/*.py`) | **Seis fichas vivas 3D más** (versión 2.124), del mismo estilo que el glóbulo: Blender → malla cuantizada → three.js, controles que cambian una condición, chips flotantes, arrastrar para girar, botón Pausar, carga perezosa y respaldo sin WebGL. Fotosíntesis (`celula.html` §10: luz y CO₂, 6:6:1:6), corazón (`funciones.html` §03: actividad y lpm), selección natural con polillas (`evolucion.html` #seleccion), efecto invernadero (`ambiente.html` §01: CO₂ → temperatura de equilibrio, cifras iguales a las del SVG antiguo), enzimas (`nutricion.html` §01: pH y temperatura, hidrólisis con agua) y pirámide trófica (`ecosistemas.html` #energia: 10 000→1 000→100→10 kJ, perturbaciones). **Cada ficha lleva su id de CSS propio** (`f3-base-css`, `c3-css`, `sel3-css`, `inv3-css`, `e3g-css`, `t3g-css`; no repetir `g3-css`, que es del glóbulo). En pantalla completa el fondo oscuro lo asegura `bio.css`. Los botones llevan texto, no glifos. |
| `torso3d.js`, `torso3d-datos.js`, `herramientas/blender/torso.py` | **Torso humano 3D por sistemas** de `sistemas.html` §03 (versión 2.125): 51 mallas de Blender (piel, órganos de 10 sistemas con lateralidad exacta), selector de sistemas, «Solo este», chips con nombre y función, pulmones y corazón animados, teclado (0–9, [ ], S, P, R, Esc), sincronizado con el esquema 2D (`cuerpo.js`, que queda de respaldo y se remodeló en la misma versión). CSS con id propio `tor3-css`. Si se cambia un órgano: editar `torso.py`, volver a correrlo y subir `?v=`. Lo de 10.°–11.° (plexo braquial, tronco encefálico) no entra sin etiqueta `nivel-prof`. |
| `lab3d.js`, `lab3d-carga.js`, `lab3d/*.js`, `herramientas/blender/laboratorio.py` | **Experimentos de laboratorio en 3D** (versiones 2.127 a 2.132): microscopio, Pasteur, Priestley, Miller-Urey, levadura, fototropismo, reactivos, papa, arteria, neurona, sinapsis, nefrona, flor, polinización, defensas, respiración celular, del gen a la proteína, sistema reproductor (`reproductor`), cuadro de Punnett (`punnett`), frascos de arvejas (`cosecha`), cruce de dos características (`dihibrido`), red trófica (`red`), perfil del suelo (`suelo`), café (`cafe`), primeras etapas del embrión (`embrion`) y modos de desarrollo (`desarrollo`, con `modo`). Las animaciones de `repro-anim.js` que tienen modelo están en su tabla `T3`. El cargador mantiene máximo 5 modelos abiertos y reabre los cerrados al verlos. En la respiración y el gen el paso y su avance (`{p,u}`) los manda la animación de la página (`respiracion-anim.js`, `dogma-anim.js`): la escena no lleva reloj propio, y el dibujo plano queda de respaldo. En los módulos «modelo + pasos», la caja lleva un id terminado en `3-box` (así toma las reglas del final de `bio.css`) y va antes de los pasos. `laboratorio.py` (`pip install bpy`; `python herramientas/blender/laboratorio.py pasteur`) genera un archivo por escena en `lab3d/`. `lab3d.js` tiene el motor común (vidrio, rótulos que no se tapan, partículas, giro) y cada escena en `ESC.<nombre>` con `vista`, `poner(estado)` y `marco(dt,t,quieto)`. La página calcula el estado y llama `LAB3D_CARGA(caja,'pasteur',{estado,dibujo:svg2D}).poner({...})`; el SVG 2D queda de respaldo. Un rótulo puede llevar dos textos, `'largo|corto'`: el corto sale en cajas de menos de 520 px de ancho o 300 px de alto. **Un experimento nuevo se agrega aquí como otra escena, no con otro motor.** Si cambia una pieza o `lab3d.js`, subir los `?v=` dentro de `lab3d-carga.js` y el de `lab3d-carga.js` en las páginas. |
| `videos.js`, `videos-datos.js`, `video/` | Videos narrados en 3D (versión 2.144): `<div data-video="recorrido-circulatorio">`. `videos.js` es el mismo componente de ChromaNom: pregunta previa, video (MP4 de menos de 6 MB que solo se descarga al tocar reproducir, subtítulos `.vtt`, portada `.webp`), saltos por parte, tres chequeos y transcripción. Los textos van en `videos-datos.js`. Las preguntas de los sistemas circulatorio y respiratorio no llevan DBA propio (el 8.4 no los nombra). El aviso «La voz de este video fue generada con inteligencia artificial» lo exige la licencia de la voz: **no quitarlo**. |
| `sin-internet.js` | Botón del pie de la portada que guarda los modelos 3D para usarlos sin internet (versión 2.135; caché `bionom-3d`, que `sw.js` conserva). Un modelo 3D nuevo se suma a su lista y se sube `V`; `revisar-sintaxis.js` avisa si falta. |
| `sonidos.js` | Sonidos de las simulaciones, fabricados con Web Audio (versión 2.139). Pone el botón 🔊/🔇 en cada recuadro con pantalla completa (`bionom_sonido`). Todo botón suena con un toque suave y las respuestas que empiezan por ✅, ❌ o 🎉 suenan solas; para un sonido propio se agrega el selector a `CLIC` o el id a `DESLIZA`, o se llama `window.SON&&SON.toca('gota')`. Nada debe depender solo del sonido. |
| Controles de las fichas 3D | `BIO.mando('id-del-modelo','id-del-control')` (al cargar el modelo) pone el control dentro del marco del modelo. El recuadro que los reúne lleva `class="ficha-p"` y `data-pantalla`, y la caja del modelo `class="f-esc"`, para que en pantalla completa salgan juntos. **Los nombres de clase de un modelo 3D no pueden repetir los de `bio.css`** (`.g2`, `.g3`, `.g4`…). |
| `herramientas/probar-paginas.js` | Abre las páginas en computador y celular simulado y avisa de errores o desbordes. Con nombres (`… virus.html reinos.html`) revisa solo esas. |
| `modelo3d.js` | Modelos 3D en canvas que se giran con el dedo (`M3D.montar(el,'atomo_O')`; también `atomo_C`, `atomo_Fe`, `adn`, `clorofila`, `melanina`). Los usa el mapa de niveles de la portada. **No** volver a poner desplazamientos automáticos de la página al tocar algo: hacían bajar la pantalla en el celular (versión 2.18). En su lugar, `bio.js` muestra el recuadro flotante `.flota-exp` cuando la explicación queda fuera de la vista (versión 2.21). |
| `microlab.js`, `microscopio.html` | Laboratorio virtual de microscopía en su propia página (`microscopio.html`, subpágina de La célula, `<div id="microlab">`; enfoque con dos perillas que giran: `girar('macro'|'micro',dz)`). En el celular se usa en horizontal: en vertical pide girar (pantalla completa + `screen.orientation.lock`): muestras, tinciones, objetivos, tornillos, diafragma, aceite de inmersión, retos y medición. |
| Conclusiones | `<div class="conclusion" data-lab="id" data-tabla="id-tabla" data-titulo="…">` (en `bio.js`): recuadro «Escribe tu conclusión» que se guarda en el equipo y se imprime como informe. Ponerlo en todo laboratorio nuevo. |
| Pantalla completa | `bio.js` pone el botón «⛶ Pantalla completa» en cada simulación de las páginas de contenido: la detecta sola (recuadros `.card`, `.lado` o `.cuerpo-wrap` con `canvas`, `svg` con id, deslizadores, `data-anim` o pasos animados) o se marca a mano con `data-pantalla="Nombre"`. En el celular gira a horizontal si puede; en iPhone usa un modo de respaldo que llena la pantalla (sale con el botón o Esc). **Toda simulación nueva debe quedar con este botón**: si la detección no la encuentra, ponerle `data-pantalla`. |
| `escenas.js` | Escenas por pasos en SVG (versión 2.153): una idea por cuadro, botones Anterior / Siguiente / Pausar y lo que no actúa atenuado. `ESCENAS.montar(caja,{nombre,vb,vbm,pasos,dib})` (uso en el encabezado del archivo). La usan el transporte por la membrana y los corazones comparados; `division.html`, `reproduccion.html` y `evolucion.html` usan sus ayudas de dibujo. **Una animación plana nueva se hace aquí.** |
| `dogma-anim.js` | Animación «Del gen a la proteína, paso a paso» de `genetica.html` (`<div id="dg-anim">`): 16 pasos en tres capítulos (replicación, transcripción con procesamiento y poro nuclear, traducción en el ribosoma). Cada paso es `[capítulo, paso, duración, título, texto]` en `PASOS`. |
| `respiracion-anim.js` | Animación «La respiración celular, paso a paso» de `celula.html` (`<div id="rc-anim">`, sección 09): 12 pasos en cuatro capítulos (glucólisis, ciclo de Krebs, cadena respiratoria con ATP sintasa, y fermentación sin oxígeno). Cada carbono de la glucosa es un punto gris: se ve que los 6 salen como CO₂. Contador de ATP abajo (30 a 32 con oxígeno). Cada paso es `[capítulo, paso, duración, título, texto]` en `PASOS`; `escena(cap, paso, u)` recibe el número de paso **global** (0 a 11), no el del capítulo. |
| `referencias.html`, `referencias.css`, `referencias.js` | Hojas de referencia (en el menú: 📋 Referencia). Cada hoja es un `<article class="hoja" data-hoja="id" data-tit data-ico data-tema data-desc>` de una página carta; `referencias.js` le pone logo, marca de agua (`icons/marca-bionom.png`) y pie, y agranda el contenido hasta llenar la página sin tapar el pie (`ajustar()`). «Descargar PDF» abre el cuadro de imprimir solo con esa hoja; `referencias.html?hoja=id` la abre directo. Los recuadros usan la clase `.rc` (no `.caja`, que es del clasificador). Una hoja puede tener varias páginas: cada página extra es otro `<article class="hoja" data-hoja="id" data-pag="2">` justo después (las fotos van con `data-ref-foto="clave"` y su cita APA sale sola). Al agregar una hoja, sumarla también a `HT` y `NOM` en `bio.js` (enlaces «Hojas de referencia de este tema» al final de cada página). |
| `embrion-fig.js` | Ilustraciones del desarrollo embrionario humano (`EMB.fig(clave)`) para «Semana a semana» y «De la fecundación al parto». |
| `AUDITORIA_DBA_2026-11.md`, `auditoria-2026-11/` | Auditoría total (versión 2.59) contrastada con los DBA: resumen, plan de corrección en fases y decisiones del docente, más los cuatro informes detallados por bloque de temas (con ubicación exacta y corrección propuesta de cada hallazgo) y `volcar-preguntas.js` para volcar el banco a JSON. Nada de lo señalado estaba corregido al escribirla: antes de dar algo por resuelto, revisar si ya se aplicó. |
| `MATRIZ_DBA.md` | Cobertura de cada DBA de biología (6.° a 11.°) y dónde se trabaja. Actualizarla si se agrega contenido. |
| `MATRIZ_MEN.md` | Cobertura de cada Estándar Básico de Competencias del MEN (6.° a 11.°) y dónde se trabaja. Actualizarla si se agrega o quita contenido. |
| `AUDITORIA_2026-11.md` | Informe de la auditoría biológica y didáctica (principios de Mayer) de la versión 2.13. |
| `bionom-analytics.gs` | Backend de Google Apps Script del Modo Estudiante (copiado de IonNom). |

## Regla de imágenes: fotos reales de bancos libres, siempre con cita APA

Establecida por el docente (10-11-2026). Cuando una foto real explique mejor
que un dibujo (organismos, ecosistemas y especies de Colombia, micrografías,
embriones, ecografías, retratos de científicos, documentos históricos), usar
imágenes de **bancos de imágenes libres** en vez de emojis o dibujos
improvisados. Los esquemas interactivos y las animaciones se mantienen donde
expliquen mejor un proceso.

- **Fuentes** (dominios ya permitidos en el entorno): Wikimedia Commons
  (`commons.wikimedia.org`, `upload.wikimedia.org`, `thumb.wikimedia.org`),
  Openverse (`api.openverse.org`, buscador de imágenes Creative Commons que
  incluye Flickr y Commons) e iNaturalist (`api.inaturalist.org`, ideal para
  especies). Pixabay, Unsplash y Pexels piden clave de API: no se usan por
  ahora. La API de Commons limita consultas seguidas (error 429): buscar con
  Openverse y pedir a Commons solo los metadatos finales, en una consulta.
- **Licencias aceptadas**: CC0, dominio público, CC BY y CC BY-SA. Evitar NC
  y ND. Revisar cada foto antes de usarla (que sea lo que dice, sin nombres
  de pacientes en ecografías, sin imágenes sangrientas para estudiantes).
- **Cita APA debajo de cada imagen, siempre**: Autor. (Año). *Título*
  [Fotografía]. Fuente. URL. Licencia. Para obras antiguas, el autor y el año
  originales (Hooke, R. (1665)…); sin año conocido, «s. f.».
- **Cómo se hace**: la foto se guarda en `img/fotos/<clave>.jpg` (máx. 800 px,
  JPG calidad ~74) y sus datos en `fotos-datos.js` (`window.FOTOS_DATOS`:
  autor, anio, titulo, tipo, fuente, url, lic, licUrl). En la página se usa
  `FOTO('clave','pie de foto')` o `<div data-foto="clave" data-pie="..."></div>`
  (cargar `fotos-datos.js` y `fotos.js` antes de `bio.js`). `fotos.js` arma
  la figura con la cita APA debajo.

## Regla didáctica: principios de Mayer

Desde la auditoría de la versión 2.13 (ver `AUDITORIA_2026-11.md`), todo módulo
nuevo o modificado debe mantener: recuadro de palabras clave al inicio
(`.pre-claves`, preentrenamiento); texto junto a su figura y explicaciones que
queden a la vista en el celular (contigüidad espacial); contenido por pasos o
pestañas al ritmo del estudiante (segmentación); al menos dos chequeos con
explicación de cada error por módulo; y párrafos de menos de 80 palabras
(coherencia). La narración solo lee lo visible: no romper eso.

**Semanas del embarazo**: siempre en semanas de embarazo (desde la última
menstruación, 40 en total); si se da la edad desde la fecundación, decirlo
explícitamente. **ATP de la respiración**: unos 30 a 32 por glucosa.

## Regla de contenido

Las fórmulas químicas que aparezcan (por ejemplo en biomoléculas) siguen la
regla de los otros sitios: nunca con ramas entre paréntesis; usar fórmula
molecular (C₆H₁₂O₆) o figuras.

## Meta de contenido del panel docente

Cada tema (los 12 de `TEMAS_JUEGO`, incluidos División celular, Funciones vitales comparadas y Nutrición y salud) debe tener **al
menos 40** de cada cosa:
- preguntas del Juego y 40 cortas para los laberintos (`banco.js`);
- preguntas tipo Saber 11 y preguntas abiertas (`docente-datos.js`);
- palabras con 3 pistas para ahorcado, sopa, crucigrama y criptograma
  (`ahorcado-datos.js`). Una palabra no se repite en todo el banco y su
  pista 1 es corta (palabra + pista 1 ≤ 95 caracteres, por el criptograma);
- 40 frases dudosas en el detective (5 historias de 8; máximo 3 por párrafo).
Si se agrega un tema, también hay que sumarlo a `TEMAS_PRINCIPALES` de
`bionom-analytics.gs` (y redesplegarlo) y a las casillas del laberinto en
`docente.html`.
