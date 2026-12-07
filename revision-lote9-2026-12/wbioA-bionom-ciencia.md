# Auditoría de ciencia, lote 9 wbioA (BioNom, 79 preguntas)

Resolví las 79 preguntas antes de comparar con la clave. En las 79 coincidí con la primera opción. No descarté ninguna. Ninguna está repetida en `docente-datos.js`, `banco.js` ni `icfes-datos.js`: solo comparten tema, con otra tarea.

## Casos donde el autor discrepó de la clave oficial (confirmados resolviendo a ciegas)
- 53 (eco37): la semejanza morfológica NO es condición de la competencia. El autor tiene razón.
- 54 (eco38): un pionero necesita reproducción rápida, ciclo corto, baja demanda de nutrientes y fácil dispersión. Tiene razón.
- 56 (eco41): ecosistema 1 con hojas grandes (poca luz en el suelo), 2 con pelos (5 °C), 3 con espinas (seco y caliente). Tiene razón.
- 57 (eco42): menor captura de CO₂ en la fotosíntesis. Tiene razón.
- 70 (cel9): el código universal sugiere un antepasado común. Tiene razón.
- int17 no está en este lote (debe estar en wbioB).

## Cambios (gravedad)
- 61 (eco53), ALTA: `opsGraf` usaba `tipo:'bar'`, pero `opsGrafHTML` de `saber-icfes.js` solo dibuja `xy`, `tp` o `svg`. Las cuatro opciones A–D saldrían vacías. Las rehíce como SVG válidos (barras cualitativas, ejes sin números, con `aria-label` y `alt`). La clave sigue en A, con barras decrecientes. Los SVG se validaron como XML.
- 48 (eco31), MEDIA: el contexto decía que las avispas del brevo «se llevan las semillas, dispersándolas». Es falso, porque llevan polen y polinizan. Lo cambié a «se llevan el polen y lo dejan en otros brevos, polinizándolos». La clave (coevolución en el mismo espacio) no cambia.
- 64 (cel3), MEDIA: era ambigua, porque con ADN marcado en células vivas el ARN podría quedar marcado si se usan precursores marcados. Aclaré en el contexto: «el ADN que ya tiene la célula; los nucleótidos que la célula tome después no están marcados». Con eso, solo el ADN conserva la marca. Clave sin cambio.
- 19 (org37), BAJA: «semillas fértiles» era impreciso, porque sin polinización no hay semillas. Opción y explicación quedan como «no semillas».
- 20, 21 y 33 (org40, org41, eco4), BAJA: la explicación al estudiante traía notas del autor («la tabla original tenía un error…», «se cambió la ameba…»). Las quité.

## Respuesta a ciegas y comentarios por pregunta
Respuesta a ciegas = clave (primera opción) en todas. Sin hallazgos, salvo los de arriba.
1 mitocondrias: mamíferos más. 2 la insulina sube con la glucosa. 3 sube el glucagón. 4 memoria inmunitaria. 5 líneas puras y ambos ambientes (1 y 4). 6 sp. 1 herbívora, sp. 2 carnívora. 7 más flores con temperaturas más altas y menos lluvia (ene–feb, dic). 8 frecuencia cardiaca. 9 menor mortalidad en no fumadores en las tres causas. 10 contracción prolongada. 11 las inyectadas defienden mejor el territorio. 12 cuatro fenotipos. 13 noches largas. 14 Bergmann. 15 sin luz no hay fotosíntesis. 16 hojas más grandes en A. 17 GGRR × GgRr. 18 geotropismo restablece. 19 flores sin semillas. 20 1/16 = 6,25 %. 21 GGcc × ggCC. 22 mantequilla. 23 ADH y aldosterona conservan agua. 24 CO₂. 25 más glóbulos rojos a mayor altitud (5,0 a 5,9). 26 O₂ en la mitocondria; SVG válido. 27 50 % calvos y 50 % no calvos (mujer C'C, hombre CC). 28 menos gastrina y más secretina. 29 magnesio (3,7 g; el potasio, 3,9 g, no es opción). 30 el zinc podría inhibir. 31 grupos separados sin diferencias aún. 32 selección natural. 33 1 mutualismo, 2 y 3 parasitismo. 34 baja la variabilidad. 35 no basta: falta saber qué comen. 36 convergencia. 37 factores limitantes. 38 las presas disminuyen. 39 más depredación y competencia. 40 la población 1 controlaba a la 2. 41 flores frente a hojas. 42 biomasa es distinta de productividad. 43 polen transportado por animales. 44 menos competencia entre herbívoros. 45 eutrofización y falta de oxígeno. 46 solo afecta a las tipo I. 47 presas y depredadores. 48 mismo espacio, coevolución. 49 la simbiosis no eliminaría la planta. 50 aumenta la biomasa. 51 menos proteínas en las plantas; SVG válido, flechas correctas. 52 todos disminuyen; SVG válido. 53 a 57 ver arriba. 58 compartir sin problema. 59 se alimenta de noche y huye de día. 60 intercambio de genes. 62 se deshidratan (hipertónico). 63 mitosis. 64 solo ADN. 65 gen de la hemoglobina. 66 depende del almidón (con tope por saturación). 67 el O₂ viene del agua. 68 mitocondria. 69 intracelular, produce energía. 71 proteínas. 72 no se replican sin una célula. 73 proteína distinta. 74 ADN. 75 solución menos concentrada. 76 secuencias de ADN similares. 77 aumenta la permeabilidad. 78 sombrero de la especie 2, por el núcleo. 79 ósmosis.

## Figuras y fuente
- Las tablas y gráficas `xy` y `lin` sustentan las claves: 2, 4, 7, 9, 11, 13, 20, 25, 27, 29, 30, 35, 40, 46, 56, 66 y 67. Las esquemas SVG 26, 51, 52, 68 y 75 son válidos y tienen `width`, `height`, `viewBox` y `aria-label`.
- Todas las preguntas con figura rehecha dicen «Figura rehecha.», y las de datos inventados llevan «(Datos de ejemplo.)».
- Observación baja: todos los SVG reutilizan `id="a"` en el marcador de flecha. Es inofensivo, porque la definición es idéntica en todos.
- Ya revisé la afirmación 69: «unos 30 a 32 ATP», consistente con CLAUDE.md.
