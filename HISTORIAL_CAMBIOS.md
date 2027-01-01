# Historial de cambios de BioNom

> **Leer este archivo primero en cada sesión** (regla de `CLAUDE.md`).
> Las versiones más recientes van arriba. Cada sesión nueva agrega su entrada
> encima de esta, numerada (Versión 1.1, 1.2… o 2 si el cambio es grande).

---

## Versión 2.154 — 1 de enero de 2027 · Seis videos nuevos y cuatro correcciones de contenido

**Contexto.** El docente preguntó qué videos faltaban en los tres sitios y pidió hacerlos todos (18). Estos son los seis de BioNom. Los revisó antes de publicarlos.

**Videos.**
- `celula.html`: «¿En qué se diferencian las células?» (bacteria, animal y vegetal).
- `sistemas.html`: «¿Cómo te defiende tu cuerpo?», «¿Cómo viaja un mensaje por tus nervios?» (marcado «Profundización 10.°–11.°») y «¿Por qué orinas tan poco si filtras tanto?».
- `virus.html`: «¿Por qué un antibiótico deja de servir?».
- `reinos.html`: «¿Cómo se clasifica un ser vivo?» (clave dicotómica; sirve con cualquier modelo de reinos). La página carga ahora `videos.js`.

**Cómo son.** Duran entre 92 y 109 segundos y llevan pregunta previa, saltos por parte, tres chequeos con la explicación de cada error, subtítulos y transcripción. Una idea por escena y lo que no actúa, atenuado. La voz fue generada con inteligencia artificial (Supertonic, voz masculina elegida por el docente).

**Auditoría.** Participaron nueve agentes expertos en los 18 videos de los tres sitios: cinco revisaron los guiones antes de grabar y cuatro los videos terminados, cuadro a cuadro. Resolvieron a ciegas todos los chequeos y las preguntas finales: las claves son correctas y únicas. En los de BioNom aparecieron dos errores de fondo, los dos en «defensas», ya corregidos: los anticuerpos se pegaban a la bacteria al revés, y la curva de la segunda respuesta quedaba por debajo de la primera. También: los neutrófilos ahora rodean a las bacterias antes de digerirlas, en el impulso nervioso solo cruza una parte de los iones, el glomérulo tiene arteriola de salida y el champiñón ya no lleva las manchas de un hongo venenoso.

**Correcciones en las páginas**, encontradas al preparar los videos y confirmadas por el agente biólogo:
- `celula.html`: los cloroplastos están en las partes verdes de la planta; las células de la raíz, por lo general, no tienen.
- `reinos.html`: la clave pregunta «¿Tiene muchas células, sin pared…?» en vez de «con tejidos», porque la esponja es un animal sin tejidos verdaderos; la tarjeta Animalia lo aclara.
- `sistemas.html`: se agrega el glutamato a los ejemplos de neurotransmisores.

**Currículo.** Células y clave dicotómica, DBA 6.5 (y 6.4 y 7.3 en células); defensas y orina, DBA 8.4; resistencia, DBA 9.6, con los plásmidos como profundización; impulso nervioso, estándar de 10.° y 11.°, sin DBA propio.

**Voz.** Desde aquí no se puede oír el audio: un programa lo transcribe y se compara con el guion. El docente da el visto bueno a la pronunciación. Las versiones verticales para TikTok, con código QR al final, no van en el sitio: están en el Drive del docente.

`videos-datos.js` queda en `?v=7` y `sw.js` en `bionom-v166`. **Pasos manuales.** Ninguno.

## Versión 2.153 — 31 de diciembre de 2026 · Auditoría completa y simulaciones por pasos

**Contexto.** El docente pidió una auditoría química, biológica, didáctica y de redacción de los tres sitios, teniendo siempre en cuenta el MDEC y los principios de Mayer, y rediseñar las animaciones que hiciera falta para que se entendieran mejor, al estilo de los videos. En 11.° se nombran las enzimas y estructuras y se explica qué hacen.

**Simulaciones rehechas (un cambio por cuadro).**
- `celula.html`: transporte por la membrana (O₂, glucosa con transportadora, bomba con ATP) y cadena respiratoria de cerca, con los complejos I a IV, la ubiquinona, el citocromo c y la ATP sintasa.
- `funciones.html`: corazones de pez, anfibio, reptil y ave o mamífero, con las veces que la sangre pasa por el corazón; corazón 3D con «Sigue la sangre, paso a paso» y válvulas tricúspide y mitral.
- `ecosistemas.html`: ciclos del agua, el carbono y el nitrógeno (un paso a la vez) y pirámide de energía.
- `nutricion.html`: enzima con curva de pH y temperatura. `reproduccion.html`: ciclo menstrual en tres franjas. `division.html`: meiosis con todos los alelos a la vista. `evolucion.html`: polillas, antes y después.
- `genetica.html`: replicación con cebadores de ARN y extremos 5′ y 3′; el procesamiento nombra el espliceosoma y la poli-A polimerasa.
- `escenas.js` es el componente nuevo de escenas por pasos (ver `CLAUDE.md`).

**Auditoría.** Participaron cuatro agentes: dos biólogos (uno de ellos rehízo después las simulaciones), uno en didáctica, MDEC y redacción (para los tres sitios) y otro, que no hizo las simulaciones, que las auditó cuadro por cuadro (38 hallazgos, todos atendidos, salvo un respaldo que se menciona abajo). Los errores más importantes:
- Ciclo del carbono: la flecha de «el mar toma CO₂» iba del mar al aire.
- Ciclo del nitrógeno: la fijación apuntaba a las hojas y no a los nódulos, y la desnitrificación parecía salir del saco de abono. Se agrega el nombre «amonificación».
- Meiosis: «4 gametos» no vale para el ovario; ahora dice 4 células haploides y explica los cuerpos polares.
- Anfibios: la sangre que vuelve de la piel llega a la aurícula derecha.
- Endometrio: el grosor saltaba a la mitad entre el día 28 y el 1. Cadena respiratoria: se dibujaban menos electrones y H⁺ que en la ecuación.
- Pirámide: el 90 % que no pasa no es «casi todo calor»; también son heces y restos.
- «Tarjetas» en el celular: la lista desplegable ya no repite el mazo.

**Pruebas.** Todas las páginas abiertas a 390 y 1280 px, sin errores ni desbordes; `datos.js` y `revisar-sintaxis.js` en orden.

**Pendiente.** Si un celular no puede mostrar 3D, el dibujo plano de la replicación sale con letras muy pequeñas. No se probó en un teléfono real. `sw.js` pasa a `bionom-v165`. **Pasos manuales.** Ninguno.

## Versión 2.152 — 30 de diciembre de 2026 · Videos del gen a la proteína, la respiración celular y los tipos de mutaciones

**Contexto.** El docente pidió estos videos y revisarlos antes de publicarlos.

**Cambios.**
- `genetica.html`, «Del gen a la proteína»: «¿Cómo se pasa de un gen a una proteína?» (115 s), con el gen de la beta-globina. A pedido del docente nombra las enzimas para que los estudiantes de 11.° las conozcan y las comprendan: ARN polimerasa II, espliceosoma, poli-A polimerasa, aminoacil-ARNt sintetasa y peptidil transferasa, y también el factor de liberación.
- `celula.html`, «Fotosíntesis y respiración celular»: «¿Para qué respiramos? La respiración celular» (94 s). No nombra las etapas (eso es de 10.°).
- `genetica.html`, «Mutaciones»: «¿Qué tipos de mutaciones hay?» (139 s), con un ejemplo real de cada tipo, a pedido del docente. Génicas, en el gen de la beta-globina: silenciosa (CAU→CAC), cambio de sentido (GAG→GUG, anemia falciforme), sin sentido (CAG→UAG) y deleción de una letra (beta talasemia); se explica la inserción. Cromosómicas: síndrome 5p−, Charcot-Marie-Tooth 1A, hemofilia A, leucemia mieloide crónica, trisomía 21, Turner y Klinefelter. Causas, herencia y efectos (la persistencia de la lactasa como mutación útil).
- Cada uno lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción. `videos-datos.js` (`?v=6`) y `sw.js` (`bionom-v164`).

**Auditoría.** Cuatro agentes expertos: dos revisaron los guiones (ciencias naturales; Icfes, currículo del MEN y didáctica) y dos revisaron los videos cuadro por cuadro. Las seis claves son correctas. Se corrigió, entre otras cosas:
- Gen: se marcan los extremos 3′ y 5′ y la cadena molde, porque sin ellos el primer chequeo tenía dos respuestas defendibles; el mensajero sale por un poro; la anemia falciforme queda junto al codón que la causa; la voz dice que los cambios también dan diversidad.
- Gen, versión con enzimas: otro agente (bioquímica e Icfes) revisó el guion. Se aclara que la peptidil transferasa es ARN del ribosoma (ribozima), que el factor de liberación es una proteína que reconoce el codón de parada, y que el dibujo del intrón es simplificado. El segundo chequeo ahora pregunta qué se detiene si se bloquea la ARN polimerasa II.
- Respiración: la mitocondria no crea la energía; entran 6 O₂, como en la ecuación; el agua entra por la raíz; la glucosa queda en la planta; la sangre con CO₂ es rojo oscuro, no azul; el oxígeno no desaparece antes de que la voz lo nombre.
- Mutaciones (otros cinco agentes: dos del guion, dos del video y uno, genetista, de los ejemplos reales): claves correctas. Los trozos del cromosoma van con números para no confundirlos con las letras del ADN; se aclara que las letras son del ARN copiado del gen; el segundo chequeo tenía datos poco posibles; se heredan las mutaciones de los gametos y de las células que los forman; la trisomía 21 se explica sin tono de alarma ni de culpa.

**Currículo.** Del gen a la proteína, DBA 9.5; respiración celular, DBA 6.4 y, en parte, 7.3 (no trata redes tróficas); mutaciones, DBA 9.5, con los nombres de los cambios de trozos marcados como profundización de 10.°–11.°

**Voz.** El docente oyó «mitococondrias» en la última escena de la respiración celular: se volvió a grabar esa frase. Desde ahora un programa compara palabra por palabra lo que se oye con el guion y repite la frase que salga mal.

**Pasos manuales.** Ninguno. **Publicación.** El docente revisó las vistas previas y aprobó publicarlos.

## Versión 2.151 — 29 de diciembre de 2026 · Videos de Punnett, ósmosis, pirámide de energía y ciclo menstrual

**Contexto.** Se terminaron los otros cuatro videos de BioNom de la lista que aprobó el docente.

**Cambios.**
- `genetica.html`: el cuadro de Punnett, con las arvejas de Mendel.
- `celula.html`: la ósmosis, a partir de una papa que se ablanda en agua salada.
- `ecosistemas.html`: por qué hay pocos jaguares (la energía en la cadena del pasto, el chigüiro y el jaguar).
- `reproduccion.html`: el ciclo menstrual y las hormonas.
- Cada uno lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción. `videos-datos.js` (`?v=5`) y `sw.js` (`bionom-v163`).

**Auditoría.** Dos agentes expertos revisaron los guiones antes de grabar (ciencias naturales; Icfes, currículo del MEN y didáctica) y otros cuatro, en dos grupos, revisaron los videos cuadro por cuadro. Todas las claves de las preguntas son correctas. Se corrigió lo que señalaron:
- Ósmosis: el agua pasa por los poros de la membrana y se lee completo «Membrana separada».
- Pirámide: ahora sí aparece «Regla del 10 %: aproximada, entre 5 y 20 %» y los niveles salen junto con la voz.
- Ciclo menstrual: después de la ovulación el folículo queda vacío, se aclara que en la adolescencia el ciclo varía más, y el signo de pregunta ya no señala un día equivocado.
- Punnett: las flechas muestran que cada semilla recibe un alelo de cada progenitor.

**Currículo.** Punnett, DBA 9.4; ósmosis, DBA 6.4; pirámide de energía, DBA 7.3; ciclo menstrual, DBA 8.4, con apoyo en 8.5.

**Voz.** Desde aquí no se puede oír el audio: un programa lo transcribe y se compara con el guion. El docente da el visto bueno a la pronunciación.

**Pasos manuales.** Ninguno.

**Publicación.** El docente recibió las vistas previas y pidió subir todo a `main`, también los dos videos de la entrada anterior.

## Versión 2.150 — 29 de diciembre de 2026 · Videos de mitosis y meiosis y de la selección natural

**Contexto.** El docente aprobó hacer los 18 videos que faltaban en los tres sitios. Estos son los dos primeros de BioNom.

**Cambios.**
- `division.html`, sección de comparación: «Mitosis y meiosis» (89 s). Las dos divisiones avanzan lado a lado con la misma célula de cuatro cromosomas.
- `evolucion.html`, final de «Selección natural»: «¿Cómo actúa la selección natural?» (83 s). El caso del zancudo del dengue y el insecticida: los zancudos no se acostumbran, cambia la población.
- Cada uno lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción. `videos-datos.js` (`?v=4`) y `sw.js` (`bionom-v162`).

**Auditoría.** Dos agentes expertos revisaron los guiones antes de grabar (ciencias naturales; Icfes, currículo del MEN y didáctica) y otros tres revisaron los videos terminados cuadro por cuadro. Las claves de los chequeos son correctas y ningún error impedía publicar. Lo corregido:
- Mitosis y meiosis: las parejas ya no se cruzan al juntarse y el huso crece con la célula.
- Selección natural: el letrero dice «Muchas generaciones después»; los resistentes se distinguen desde el comienzo; *Aedes aegypti* va en cursiva.

**Currículo.** Mitosis y meiosis, DBA 6.4 y 9.4; selección natural, DBA 9.6.

**Pasos manuales.** Ninguno. Al transcribir el video completo, un programa escribió «mitosis» donde se dice «meiosis»; al repetirlo frase por frase la entendió bien, así que la voz quedó igual. El docente da el visto bueno a la pronunciación.


## Versión 2.149 — 28 de diciembre de 2026 · Videos del efecto invernadero y de El Niño y La Niña

**Contexto.** El docente pidió videos que expliquen el efecto invernadero y los fenómenos de El Niño y La Niña.

**Cambios.**
- `ambiente.html` §01: video «¿Cómo funciona el efecto invernadero?» (93 s): qué refleja, absorbe y emite cada parte, por qué el efecto natural es necesario, por qué aumentarlo calienta el planeta y en qué se diferencia del daño a la capa de ozono.
- `ambiente.html` §04: video «¿Qué son El Niño y La Niña?» (102 s): alisios, agua cálida, lluvias, efectos en Colombia y cada cuánto ocurren.
- `videos-datos.js`: pregunta previa, tres chequeos y transcripción de cada uno. `sw.js`: `bionom-v161`.

**Auditoría de los guiones.** Dos agentes expertos (clima; Icfes, currículo del MEN y didáctica) antes de grabar. Corregido: «casi todo el resto calienta el suelo» (el aire también absorbe una parte), por qué llueve menos en Colombia si el agua cálida se acerca (el aire que sube en el centro del Pacífico baja aquí), las regiones donde el efecto es más claro, la duración de La Niña y dos preguntas previas que se respondían solas. El chequeo de los frascos con CO₂ se cambió por una medida directa de infrarrojo: en los frascos influye que el CO₂ es más denso.

**Auditoría de los videos terminados.** Otros dos agentes (clima; Icfes, MEN y didáctica): nada que impida publicar y las seis claves correctas. Se aplicaron sus observaciones: el CO₂ junto al ozono absorbe la onda que lo toca, los episodios de la gráfica quedan separados por varios años, los letreros breves duran más y el chequeo de la pesca explica el papel del plancton. En el dibujo interactivo de la §04, el rótulo «agua fría» ya no sale sobre el agua cálida en El Niño.

**Revisión de vientos y nubes.** A pedido del docente se comparó cada dibujo con lo que dice la voz en ese momento. Se corrigió: los alisios ya no retroceden al cambiar de fuerza y en La Niña se ven más; la nube y la lluvia aparecen cuando se nombran; en El Niño cambian primero los vientos, luego el agua y después la lluvia; y se ve desaparecer la nube sobre Colombia cuando se dice que se forman menos nubes.

**Currículo.** Efecto invernadero: estándar de 8.° y 9.° sobre contaminación atmosférica; causas del calentamiento global en el DBA 11.5; en 7.° a 10.° va sin DBA propio. Aprendizajes priorizados (SED Bogotá) relacionados: 6.° (gases de las energías no renovables), 7.° (causas del cambio climático), 9.° (calentamiento global) y 10.° (uso del suelo y gases de efecto invernadero). El Niño y La Niña: aprendizaje priorizado de 8.° (SED Bogotá); ningún DBA los nombra.

**Pasos manuales.** Ninguno.

## Versión 2.148 — 28 de diciembre de 2026 · Auditoría final y publicación de los videos

**Contexto.** El docente pidió que agentes expertos revisaran la información de los doce videos ya terminados y que, si estaba bien, se publicaran.

**Auditoría final.** Cinco agentes independientes sobre los videos terminados y los textos de sus páginas: datos y gráficas contra las fuentes, química general e inorgánica, química orgánica, biología, e Icfes con currículo del MEN. Ninguno encontró un error que impidiera publicar, y las 36 claves de los chequeos son correctas. Además, un programa de reconocimiento de voz transcribió el audio de los doce videos; el docente es quien da el visto bueno a la pronunciación.

**Datos comprobados.** Los siete valores de CO₂ de la gráfica contra la serie de Mauna Loa (NOAA), la edad del istmo de Panamá, la velocidad de las placas y la altura de la nieve en Colombia.

**Cambios.** Tres videos producidos de nuevo:
- Viaje del carbono: los hongos descomponedores son cafés (los rojos con puntos blancos viven asociados a raíces) y las estrellas ya no salen en filas.
- Viaje de un bocado: «salientes diminutos» y «se absorbe parte del agua que queda» (la mayor parte se absorbe antes, en el intestino delgado).
- Virus: «Trae las instrucciones, pero le faltan las fábricas y la energía para hacer copias» (antes decía que le falta todo).
- `videos-datos.js`: un chequeo reescrito, la NOAA como fuente y transcripciones iguales a lo que se ve.
- `ambiente.html`: los gases «absorben y emiten» el infrarrojo (decía que lo atrapan como el vidrio), los efectos de El Niño y La Niña «pueden ser» más fuertes, y se nombran las regiones donde El Niño reduce más las lluvias. Lo señalaron los expertos que revisan los guiones de los próximos videos.
- `virus.html` y `regiones.html`: el video va antes del texto que daba la respuesta de la pregunta previa.

**Pasos manuales.** Ninguno.

## Versión 2.147 — 28 de diciembre de 2026 · Videos del viaje del carbono y de la biodiversidad de Colombia

**Contexto.** Tercera y cuarta tandas de los doce videos que aprobó el docente.

**Cambios.**
- `ecosistemas.html` §05: «¿De dónde sacan los árboles su carbono?» (77 s): fotosíntesis, alimentación, respiración, combustibles fósiles y CO₂ del aire.
- `regiones.html` §02: «¿Por qué Colombia tiene tantas especies?» (83 s): placas, levantamiento de los Andes, pisos térmicos, separación de poblaciones e istmo de Panamá.
- Cada video trae pregunta previa, saltos por parte, tres chequeos y transcripción. Voz sintética y subtítulos.
- `videos-datos.js`, `video/`, `MATRIZ_MEN.md` y `sw.js` (`bionom-v160`).

**Auditoría.** Seis agentes expertos. De los guiones, cuatro: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. De las animaciones, dos (uno revisó estos videos): el mar quedaba más alto que la tierra; había nieve en casi toda la cordillera Oriental; la orquídea estaba en el páramo; las flechas de los animales iban por el mar; y se aclaró que lo que no se crea ni se acaba es el carbono, no el CO₂.

DBA 7.4 (apoyo del 7.3) el del carbono; DBA 9.6 y estándar de placas tectónicas el de biodiversidad.

**Pasos manuales.** Ninguno.

## Versión 2.146 — 28 de diciembre de 2026 · Video de cómo un virus usa una célula

**Contexto.** Segunda tanda de los doce videos que aprobó el docente (uno por sitio).

**Cambios.**
- `virus.html` §02: video «¿Cómo se multiplica un virus?» (82 s, voz sintética y subtítulos): unión, entrada, fabricación, armado y salida. Las cinco etapas interactivas siguen debajo. Trae pregunta previa, saltos, tres chequeos y transcripción.
- `videos-datos.js`, `video/`, `MATRIZ_MEN.md` y `sw.js` (`bionom-v159`).

**Auditoría.** Cinco agentes expertos. Del guion: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. Del video animado (un agente): la escena en que la célula se rompe duraba muy poco y se alargó; se dibujó cómo la envoltura se une a la membrana, y los virus que rompen la célula van sin envoltura.

Sin DBA propio: apoya el 9.5 (material genético y proteínas) y el estándar de 8.° a 9.° sobre organismos de difícil ubicación.

**Pasos manuales.** Ninguno.

## Versión 2.145 — 28 de diciembre de 2026 · Video del viaje de un bocado

**Contexto.** El docente aprobó hacer doce videos nuevos, en tandas de tres (uno por sitio). Este es el primero de BioNom.

**Cambios.**
- `sistemas.html` §04: tercera pestaña, «🍽️ La comida», con el video «¿Cómo llega un bocado hasta tus células?» (82 s, voz sintética y subtítulos): boca, esófago, estómago, intestino delgado, vellosidades e intestino grueso. Trae pregunta previa, saltos, tres chequeos y transcripción.
- `videos-datos.js`, `video/`, `?v=2`, `MATRIZ_MEN.md` y `sw.js` (`bionom-v158`).

**Auditoría.** Cinco agentes expertos. Del guion: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. Se fortalecieron distractores débiles y se emparejó el largo de las opciones. Del video terminado: sin errores científicos; se dibujaron los conductos del hígado, la vesícula y el páncreas, los nutrientes ahora se van por la vena y no por la arteria, y las bacterias se ven dentro del intestino.

Sin DBA propio: estándar de 6.° a 7.° «Explico las funciones de los seres vivos a partir de las relaciones entre diferentes sistemas de órganos».

**Pasos manuales.** Ninguno.

## Versión 2.144 — 28 de diciembre de 2026 · Videos narrados de los recorridos circulatorio y respiratorio

**Contexto.** El docente pidió para BioNom dos videos cortos en 3D, con voz y subtítulos como los de IonNom y ChromaNom: el recorrido del sistema circulatorio y el del respiratorio.

**Cambios.**
- `sistemas.html` §04 abre con dos pestañas, «❤️ La sangre» y «🌬️ El aire», cada una con su video. Las paradas interactivas siguen debajo, en «Ahora, parada por parada».
- **La sangre** (91 s): un glóbulo rojo recorre la vena cava, el lado derecho, los pulmones, el lado izquierdo, la aorta, los capilares de un músculo y vuelve. Cierra con la doble circulación.
- **El aire** (85 s): cómo entra el aire (diafragma y costillas), el camino hasta los alvéolos, el intercambio por difusión y la salida, con los porcentajes de O₂ y CO₂.
- Cada video trae pregunta previa, saltos por parte, tres chequeos con la explicación de cada error y transcripción. El MP4 (menos de 6 MB) solo se descarga al tocar reproducir.
- Archivos nuevos: `videos.js` (igual al de ChromaNom), `videos-datos.js` y `video/`. Los modelos salen de `torso3d-datos.js` y `corazon3d-datos.js`. La voz es sintética y la página lo dice.
- `MATRIZ_MEN.md` al día; `sw.js`: `bionom-v157`.

**Auditoría.** Cinco agentes expertos.
- *Guiones y preguntas* (biología, Icfes y currículo, didáctica): sin errores científicos y con claves correctas. Se cambió un distractor absurdo, se definieron términos y se aclaró que el corazón no le pone oxígeno a la sangre y que los pulmones no tienen músculos. Ningún DBA nombra estos dos sistemas (el 8.4 nombra otros): quedan con el estándar de 6.° a 7.° «Explico las funciones de los seres vivos a partir de las relaciones entre diferentes sistemas de órganos».
- *Videos terminados* (anatomía y didáctica, uno por video), siete errores corregidos. En el circulatorio: el glóbulo bajaba por una pierna y volvía por la otra, «entra CO₂» parecía referirse al músculo, un rótulo con dos líneas y un glóbulo repetido en un cambio de escena. En el respiratorio: la pregunta final mostraba la respuesta, el aire entraba con el diafragma subiendo y «Capilares» señalaba un vaso grueso.

**Prueba.** Computador y celular simulado: pestañas, reproducción, saltos, subtítulos y chequeos, sin errores ni desbordes. Los cuadros de cada video se contaron completos. El sonido se midió (volumen y duración), pero solo el docente puede juzgar cómo suena.

**Pasos manuales.** Ninguno.

## Versión 2.143 — 25 de diciembre de 2026 · El laboratorio reconoce al estudiante del Modo Estudiante

**Contexto.** El docente pidió revisar que el Modo Estudiante funcione con los laboratorios. **No funcionaba**: el juego y el laboratorio no se conocían entre sí. Un estudiante que entraba con su código en `juego.html` tenía que volver a escribir su nombre en el informe del laboratorio, y en el informe no quedaba ningún dato que permitiera saber de quién era.

**Cambios.**
- `juego.html` guarda al estudiante que entró con su código en `bionom_estudiante` (código, nombre, curso y hora), y lo borra al cambiar de estudiante o volver a Modo libre. Vale 12 horas, una jornada.
- `laboratorio/lab3d.js` (el mismo archivo en los tres sitios) lo lee: el informe ya no pide el nombre, muestra el aviso «🏫 Modo Estudiante · nombre · curso · código» y la hoja impresa y el Word llevan el **código** en el encabezado. El botón «No soy yo» borra esa identidad, por si el celular es prestado, y devuelve las casillas de nombre y curso.

**Pruebas.** Con el código **110106** y el backend simulado, en los tres sitios: entrar en el juego → abrir el laboratorio → el informe ya trae nombre, curso y código, la hoja los imprime y «No soy yo» los quita. Además, las prácticas siguen llegando al final con 100 puntos.

**Lo que sigue faltando (decisión del docente).** El informe del laboratorio **no se registra solo** en la hoja de cálculo: se entrega impreso, en Word o compartido desde el celular. Para que quede registrado habría que agregar un endpoint al `bionom-analytics.gs` (y a los de los otros dos sitios) y volver a implementar la Web App a mano. Además, el **Modo Estudiante está oculto** este año en los tres sitios (en IonNom el selector de modo tiene `display:none`, en ChromaNom y BioNom `MODO_ESTUDIANTE_ACTIVO=false`) y BioNom todavía no tiene la URL de su Apps Script, así que hoy el estudiante solo ve el Modo libre. **El docente decidió (25-12-2026)** que en **enero de 2027**, al redesplegar, el botón «Enviar al docente» guardará el informe en una **carpeta de Google Drive**; queda pendiente acordar cómo se organiza la carpeta, el nombre de cada archivo y el formato.

**Pasos manuales.** Ninguno.

## Versión 2.142 — 25 de diciembre de 2026 · Preguntas del juego y Saber de virus

**Contexto.** El docente pidió agregar las preguntas del juego y tipo Saber de la página de Virus.

**Cambios.**
- **41 preguntas nuevas del juego** (`banco.js`), con dos pistas y explicación: partes y tamaño, cómo se multiplica, defensas y vacunas, resistencia, uso de antibióticos y genes que se comparten.
- **34 preguntas nuevas tipo Saber** (`datos/saber/`): 8 de uso del conocimiento, 12 de explicación y 14 de indagación; 11 tienen tabla o gráfica.
- **Botón «🦠 Virus y antibióticos» en el juego**, con 107 preguntas: las 75 nuevas y 32 que ya existían. Se abre directo con `juego.html?tema=virus`, y `virus.html` tiene al final un botón que lleva allí.
- No es un tema nuevo: cada pregunta sigue en su tema (Reinos, Célula, Sistemas, Evolución, Nutrición o Genética) y lleva la marca `sub:'virus'`. En el panel docente salen en esos temas. El crucigrama, la sopa y el ahorcado avisan que ahí solo hay preguntas.
- **Tablas en el celular** (`saber-icfes.js`): los encabezados ya no se parten a mitad de palabra. El título del eje de la gráfica de anticuerpos salía cortado: corregido.
- `MATRIZ_DBA.md`: conteo de preguntas al día. Cinco preguntas anteriores de antibióticos pasaron a «sin DBA propio», como ya decía la matriz.
- **Arreglo:** `virus.html`, `muestreo.html` y `referencias.html` cargaban `bio.js` dos veces desde la 2.141; ahora una sola.
- `banco.js?v=32`, `saber-juego.js?v=29`, `docente-datos.js?v=53`, `saber-icfes.js?v=6`; `sw.js`: `bionom-v155`.

**Auditoría.** Cuatro agentes expertos. **Biología** resolvió a ciegas las 75 y coincidió en todas; pidió 14 mejoras (pistas que daban la respuesta, grupos al azar en el ensayo de la vacuna). **Icfes**: las 34 claves son únicas (las revisó con la clave a la vista); se cambiaron distractores poco creíbles, claves que copiaban la situación y 10 etiquetas de evidencia o nivel. **Currículo MEN**: 24 preguntas nuevas usaban el DBA 6.5 u 8.4 sin que las nombrara; se corrigieron. **Tablas y gráficas**: 4 arreglos. Se aplicó todo, salvo un distractor de S28 (granja de pollos), que se redactó distinto porque el propuesto podía ser cierto en parte.

**Prueba.** Partidas completas de 30 preguntas en los tres niveles, en computador y celular simulado, sin errores ni desbordes; juego, panel docente y Virus revisados.

**Pasos manuales.** Ninguno en BioNom. El arreglo de las tablas está en `saber-icfes.js`, que es el mismo archivo en ChromaNom e IonNom: falta copiarlo allá.

**Pendiente.** Preguntas de Muestreo; palabras propias de virus para crucigrama, sopa y ahorcado.

---

## Versión 2.141 — 25 de diciembre de 2026 · Laboratorio virtual de biología: 15 prácticas guiadas por tema

**Contexto.** El docente pidió laboratorios en BioNom, **específicos por tema**, como los que ya tienen ChromaNom e IonNom.

**Qué se hizo.**
- **Página nueva `laboratorio.html`** con **15 prácticas guiadas**, una o más por cada tema del sitio: ósmosis en papa (Célula), mitosis en raíz de cebolla (División), clasificar cinco láminas por sus células (Reinos), antibiograma (Virus y antibióticos), burbujas de Elodea según la luz y azul de bromotimol con planta y semillas (Energía y células), amilasa y temperatura y nutrientes en los alimentos (Nutrición), pulso y ejercicio (Sistemas y Funciones), esquejes (Reproducción), extracción de ADN de fresa y cruces de maíz (Genética), polillas en dos bosques (Evolución), bioindicadores de una quebrada (Ecosistemas, Muestreo y Regiones) y retención de agua en tres suelos (Ambiente).
- En cada práctica el estudiante monta el experimento en 3D, **toma sus propios datos**, **decide los resultados** (nunca se los da la página), hace los cálculos y entrega el informe con la rúbrica. Cada una trae pregunta de investigación, fundamento, materiales, seguridad, residuos, hipótesis, vista de partículas (7 de ellas) y 4 preguntas de análisis.
- El **motor es el mismo archivo** de ChromaNom e IonNom (`laboratorio/lab3d.js`, `lab3d-mas.js`, `lab3d-sonido.js` y `lab3d.glb` de Blender), en su propia carpeta para no chocar con el `lab3d.js` de la raíz (las fichas 3D de las páginas). Se modelaron 10 piezas nuevas en `herramientas/blender/laboratorio_glb.py`: microscopio, portaobjetos, Elodea, lámpara LED, cilindro de papa, disco de antibiótico, halo, embudo con filtro, columna de suelo y fresa.
- **Enlaces desde los módulos**: cada página de contenido con práctica propia tiene un botón «Práctica de laboratorio» al final; la portada lo suma a «Para practicar y consultar» y el menú principal lo incluye.
- **Panel docente**: pestaña nueva «🥽 Laboratorio» que comprueba los datos del informe de un estudiante por el número de muestra y muestra la rúbrica.
- Guion técnico en `GUIONES_LABORATORIO.md` (generado). Portadas en `laboratorio/lab/`.

**Auditoría con agentes expertos** (regla del 22-11-2026). Participaron **3 agentes independientes**: biología, currículo MEN/Icfes y química inorgánica (este último para el lote hermano de IonNom). Hallazgos aplicados, entre otros: el **índice mitótico** simulado daba del 23 % al 50 % (en la raíz de cebolla es del 8 % al 15 %), así que la mitosis «duraba» de 4,5 a 10 horas; ahora hay más células por campo y menos en mitosis, y el cálculo da unas 2 a 3 horas; la **ósmosis** ganaba un 20 % de masa en dos horas (es de 2 a 12 %) y las cinco réplicas salían casi idénticas; en la vista de partículas del **ADN** la sal de cocina aparecía como NaOH (ahora Na⁺ y Cl⁻); la amilasa de la saliva **corta por dentro** de la cadena, no de dos en dos; la **frecuencia cardíaca** de la clave no coincidía con la de la tabla del estudiante y el cálculo del porcentaje salía mal; la casilla de **agua retenida** rechazaba una resta bien hecha; el **antibiograma** exigía leer el halo con ±1 mm pero clasificaba con el valor exacto; el dibujo de los **bioindicadores** no dejaba distinguir plecóptero, efemeróptero y tricóptero (ahora se ven las dos o tres colas y la casita) y sus conteos ya aparecen en la tabla; **pulso, cruces de maíz y polillas** ya no exigen bata y gafas, porque no hay riesgo, y se explica que el equipo se escoge según el riesgo; la hoja sola no forma planta **en la menta**, pero en la violeta africana sí; se agregó al antibiograma la explicación de la **resistencia** (la población cambia, la persona no se vuelve resistente); y: el antibiograma se ancla en el estándar CTS de 10.°–11.° sobre antibióticos y en el DBA 9.6, no en el 10.4 de biotecnología; `amilasa` y `nutrientes` quedan como profundización con su DBA real (las pruebas de Benedict, Biuret y Sudán III están en el DBA 11.4); `adn` cita la estructura del ADN y no la expresión génica; el índice de bioindicadores se declara como **adaptación escolar** inspirada en el BMWP/Col (Roldán, 2003) y no como el índice original; se avisa que en 6.° la molaridad solo sirve para ordenar las soluciones; se cambió un distractor inverosímil en amilasa; tres preguntas de análisis que solo pedían recordar se convirtieron en preguntas de explicación o de indagación; y los aprendizajes priorizados de la SED se citan ahora como «relacionados», no «resumidos» (licencia CC BY-NC-ND).

**Pruebas.** Las 15 prácticas, de principio a fin, con el programa `herramientas/probar-laboratorio.js` (100 puntos cada una); `herramientas/probar-particulas.js` (7 prácticas, 14 etapas, 0 errores); `herramientas/revisar-sintaxis.js`; `herramientas/probar-paginas.js` (20 páginas, computador y celular); y a mano la página en celular vertical, celular horizontal y la pestaña del panel docente.

**Service worker.** `CACHE` sube a `bionom-v153` y las páginas a `?v=37`; `sin-internet.js` suma el modelo del laboratorio y sube su versión.

**Pasos manuales.** Ninguno.

**Pendiente.** Las prácticas todavía no alimentan el Modo Estudiante (el informe se descarga o se imprime).

---

## Versión 2.140 — 25 de diciembre de 2026 · Fotos reales en Virus y Muestreo

**Contexto.** El docente pidió agregar las fotos reales que faltaban en las dos páginas más nuevas.

**Cambios.** 18 fotos de bancos libres, cada una con su cita APA (`fotos-datos.js`, `img/fotos/v_*` y `q_*`).
- **`virus.html` (7):** bacteriófagos sobre una bacteria, coronavirus y virus del mosaico del tabaco al microscopio electrónico, junto al dibujo; VIH saliendo de un linfocito, en el paso «Salida»; una vacuna; y dos antibiogramas (bacteria sensible y resistente) con un apartado corto, «¿Cómo se sabe en el laboratorio si una bacteria es resistente?».
- **`muestreo.html` (11):** cuadrante de 1 m², diente de león de Tocancipá, transecto con cuadrante, junco de Bogotá, rana con su lector de chip, ave en red de niebla, danta de montaña con cría y guagua en cámaras trampa de Colombia, red de barrido, red de fondo y huella de ocelote medida en Puerto Boyacá.
- `fotos-datos.js?v=12` en todas las páginas; `sw.js`: `bionom-v153`.

**Auditoría.** Dos agentes expertos (biología; licencias, citas y privacidad) miraron las 18 fotos. Hallaron dos pies equivocados, ya corregidos: la rana está sobre un lector de chips y no sobre una balanza, y el calibrador mide el largo de la huella y no el ancho. También se completaron cuatro citas y se precisó el texto del antibiograma. Ninguna licencia es NC ni ND.

**Notas.** La observación de la huella en iNaturalist es CC BY-NC, pero la foto es CC BY: por eso se puede usar. La danta de montaña está en peligro: no agregar el municipio ni el parque. Se descartaron fotos con rostros de niños.

**Prueba.** Las dos páginas en computador y celular simulado: todas las fotos cargan y nada se desborda.

**Pasos manuales.** Ninguno.

**Pendiente.** El paso «Aves» (puntos de conteo) quedó sin foto: no se encontró una adecuada.

---

## Versión 2.139 — 25 de diciembre de 2026 · Revisión de todas las simulaciones, controles dentro de los modelos 3D y sonidos

**Contexto.** El docente pidió revisar que las demás simulaciones no tuvieran fallos y, si era posible, ponerles sonidos. Durante la sesión avisó con una captura que las tarjetas de «Endocitosis, exocitosis y bomba de sodio y potasio» salían cortadas, que en pantalla completa no se podía cambiar la sal del glóbulo rojo, y preguntó si el control podía ir dentro del modelo.

**Lo que avisó el docente.**
- **Tarjetas cortadas** (`celula.html` y `nutricion.html`): el estilo del modelo 3D usaba el mismo nombre (`.g3`) que la cuadrícula de tarjetas y las encerraba en un recuadro oscuro. Ahora es `.g3-caja`. Había otro choque igual (`.c3`) que agrandaba un punto de la respiración celular hasta tapar la explicación: ahora es `.cap3`.
- **Controles dentro del modelo** en las siete fichas 3D (glóbulo rojo, fotosíntesis, invernadero, corazón, selección natural, enzima y pirámide trófica): van en el mismo marco oscuro, en la página y en pantalla completa. Lo hace `BIO.mando(caja, control)` y el recuadro lleva la clase `ficha-p`.

**Fallos corregidos.**
- **Mitosis y meiosis en 3D:** la película borraba su botón de pantalla completa al cargar.
- **Reto de las regiones y juego de los organelos:** tocar rápido saltaba preguntas o sumaba puntos de más; salir a mitad daba error.
- **Polillas:** cambiar el tronco a mitad de una ronda revivía a las comidas y contaba mal; reiniciar dejaba una generación pendiente. Las polillas y las mazorcas compartían por error el contador de generaciones.
- **Mutaciones:** perder el codón de inicio o el de parada se llamaba «cambio de sentido», y quitar o agregar 3 letras decía que se corría el marco de lectura. Cada caso tiene su mensaje.
- **Efecto invernadero:** el control de CO₂ saltaba solo (500 pasaba a 550) y dos textos no correspondían al nivel («1970», «el doble»).
- **Pantalla completa en el celular horizontal:** varios dibujos se encogían hasta casi desaparecer (pisos térmicos, corazones, pirámide de energía, bacterias). Ahora el dibujo va al lado de sus controles.
- Menores: «Animar» de la mitosis se detiene si se escoge una fase; «Otra vez» en la cadena del páramo; «No se detecta almidón»; «1 error» y «2 errores»; la barra espaciadora funciona en genealogías, ciclo celular, cromosomas y anticonceptivos.

**Sonidos (`sonidos.js`, nuevo).** Se fabrican en el momento, sin descargas: toque, acierto, error, logro y propios de cada simulación (perillas, vidrio roto y cámara en el microscopio; latido al ritmo del corazón; burbujas, gotas, chispas, picotazo, rana). Suenan bajito y solo tras una acción. Cada simulación tiene un botón 🔊/🔇 y la elección se recuerda. Se callan durante la narración. Empiezan encendidos. El torso 3D no lleva botón propio.

**Archivos.** `bio.js` y `bio.css` `?v=36`; `sw.js`: `bionom-v152`; quien guardó los modelos 3D sin internet verá «Actualizar los modelos 3D guardados».

**Prueba.** 15 páginas en computador y celular simulado moviendo todos los controles y tocando todos los botones, sin errores; capturas de las simulaciones en pantalla completa; cada fallo se repitió para confirmar que ya no ocurre. No se agregaron preguntas ni contenido nuevo de estudio: no hubo auditoría con agentes.

**Pendiente.** Oír los sonidos en celulares reales (aquí solo se midió que salen y su volumen).

**Pasos manuales.** Ninguno.

---

## Versión 2.138 — 25 de diciembre de 2026 · Laboratorio de microscopía: los retos se cumplen y la foto real aparece

**Contexto.** El docente avisó, con una captura del celular, que la mejilla ya se veía enfocada pero no se marcaba el reto ni salía la comparación con la foto real.

**Causa.** La muestra estaba a 1000× y el reto solo se cumplía a 400× exactos, aunque el núcleo se veía bien. El laboratorio tampoco decía qué faltaba.

**Cambios (`microlab.js`).**
- Los retos de cebolla, mejilla y Elodea valen a 400× **o más**. La sangre sigue en 400×: a 1000× el campo es tan pequeño que no queda ningún glóbulo blanco a la vista, y ahora se explica.
- Con la imagen enfocada, el mensaje dice qué falta para cumplir el reto (objetivo, colorante o aceite) o avisa «¡Reto cumplido!».
- Botón «Comparar con la foto real» y aviso del reto arriba del ocular, porque en el celular la foto quedaba más abajo.
- `microlab.js?v=8`; `sw.js`: `bionom-v151`.

**Prueba.** Los cinco retos, uno por uno, en celular horizontal simulado: reto, fila en la tabla y foto real.

**Pasos manuales.** Ninguno.

---

## Versión 2.137 — 24 de diciembre de 2026 · El banco por temas, con identificador fijo y revisión automática

**Contexto.** El docente pidió que se arreglara todo lo que un programador y un probador de software sénior corregirían, pensando en que el banco crece constantemente.

**Cambios.**
- **Banco por temas:** `docente-datos.js` era un archivo de parches sobre parches. Ahora la fuente es `datos/` (un archivo por tema, una pregunta por línea, con `id` fijo) y `herramientas/datos.js` genera lo que carga la página. Se comprobó con programa que el sitio recibe exactamente las mismas preguntas, temas, abiertas y las historias del detective, en los siete modelos de reinos. El archivo pasó de 2,54 MB a 1,60 MB.
- **Revisión automática en GitHub** (`.github/workflows/revisar.yml`) en cada cambio.
- **36 preguntas** tenían una competencia (`c`) que contradecía su afirmación (`af`): se dejó la de la afirmación, que ya tenía segunda lectura.
- **87 preguntas** tenían la correcta bastante más larga que las demás: opciones equilibradas y revisadas por otro experto, que además completó 15 explicaciones y cambió un distractor defendible y uno absurdo.
- **Reinos:** el paramecio, en el modelo de siete reinos, traía la explicación del tripanosoma; ya tiene la suya. Las dos preguntas «en el modelo de cinco reinos» ya no salen cuando el docente escoge siete.
- `CLAUDE.md`: cómo agregar preguntas desde ahora. `?v=` y `CACHE` actualizados.

**Pasos manuales.** Ninguno.

**Pendiente.** La correcta sigue siendo la más larga en 1 de cada 4 preguntas, que es lo esperado por azar.

---

## Versión 2.136 — 24 de diciembre de 2026 · Las páginas nuevas en todos los menús

**Contexto.** El docente pidió que las páginas nuevas estén en los menús ya dispuestos. Ya salían en «Más» (celular), en la barra de cada tema y en la portada (ruta de estudio y mapa); faltaban el menú de arriba en computador y la página docente.

**Cambios.**
- Menú de arriba (`bio.js`, `bio.css`): los temas con subpáginas tienen una flecha que despliega la lista (La célula, Reinos, Ecosistemas y Sistemas). Se abre con el mouse, con el dedo o con el teclado, y se cierra con Esc. No se agregaron temas al menú: sigue la regla de las subpáginas.
- Los nombres junto a los íconos del menú salen en pantallas de más de 1880 px, para que quepa en una fila.
- `docente.html`, recorrido por grado: virus (6.°, 8.° y 9.°), muestreo (7.°), cladogramas (9.°) y las secciones de profundización (10.°–11.°), con enlaces.
- `README.md`: las dos páginas en la tabla de módulos.
- `bio.css?v=35`, `bio.js?v=35`; `sw.js`: `bionom-v149`.

**Pasos manuales.** Ninguno.

---

## Versión 2.135 — 24 de diciembre de 2026 · Virus, muestreo, cladogramas y profundización; modelos 3D sin internet

**Contexto.** Resto del plan de la revisión de calidad («haz todo»). El docente pidió además que las correcciones quedaran lo mejor posible.

**Páginas nuevas.**
- `virus.html` (subpágina de Reinos): qué es un virus, ciclo, vacunas, simulación de resistencia a los antibióticos con tres casos y tabla comparativa, plásmidos (profundización) y cuándo sirve un antibiótico. En el recorrido, la resistencia va en 9.°.
- `muestreo.html` (subpágina de Ecosistemas): cuadrantes, transecto, captura-recaptura (profundización), otras técnicas y bitácora.

**Secciones nuevas.** Cladograma para leer y construir (`evolucion` §09b, 9.°). Como profundización 10.°–11.°: Hardy-Weinberg (`evolucion` §13b), epigenética (`genetica` §11b) y apoptosis (`division` §06b).

**Correcciones de los modelos 3D.**
- Mitosis y meiosis: solo dos de las cuatro cromátidas se recombinan, telofase II del óvulo y rótulos de alelos.
- Célula: los nombres van a los lados, con flechas, y ya no se tapan.
- Torso: el punto amarillo cae sobre el órgano también cuando son dos (nervios, riñones, uréteres…).
- En los tres: uso con teclado y con lector de pantalla.

**Sin internet.** Botón en el pie de la portada para guardar los modelos 3D en el equipo (unos 15 MB, opcional; `sin-internet.js`, caché `bionom-3d`). Probado sin conexión. `revisar-sintaxis.js` avisa si un modelo nuevo no está en la lista.

**Fuentes de las cifras.** Desplegable «De dónde salen las cifras» en Ecosistemas de Colombia, Ambiente, Sistemas y Nutrición, y la fuente del citocromo c en Evolución. Se quitó el «70 % de los colombianos» de la región Andina porque no se encontró una fuente oficial.

**Conclusiones.** `bio.js`: guía propia para muestreos, aviso de que la tabla no se guarda, y aviso si no se pudo guardar. Las fichas y cajas también se activan con la barra espaciadora.

**Auditoría con agentes expertos (6).** Modelos 3D: biología, y didáctica y accesibilidad. Virus y muestreo: biología, y evaluación Saber, currículo y didáctica. Secciones nuevas: los mismos dos perfiles. Resolvieron a ciegas los chequeos y todas las claves coincidieron. Hallazgos principales, ya corregidos: la respuesta correcta era casi siempre la primera opción; una explicación contradecía la tabla de la simulación de resistencia; la simulación de la gripa eliminaba todas las bacterias sensibles; el árbol no se podía leer con lector de pantalla.

**Archivos.** `bio.css?v=34`, `bio.js?v=34`, `division3d.js?v=3`, `celula3d.js?v=6`, `torso3d.js?v=4`; `sw.js`: `bionom-v148`. Matrices DBA y MEN actualizadas.

**Pasos manuales.** Ninguno en Apps Script.

**Pendiente.**
- Abrir los enlaces de las fuentes: desde el entorno de Claude esas páginas oficiales están bloqueadas y solo se confirmaron en el buscador (por eso llevan «s. f.»). Falta también revisar en su norma el permiso de recolección que menciona `muestreo.html`.
- Fotos reales con cita APA para virus y muestreo (los bancos limitaron las consultas).
- Preguntas del juego y Saber sobre los temas nuevos.
- Las hace el docente: pruebas con estudiantes, celulares reales y lector de pantalla.

---

## Versión 2.134 — 24 de diciembre de 2026 · Conclusiones y diseño experimental en los laboratorios

**Contexto.** Segunda tanda del «haz todo»: pocos laboratorios pedían comunicar resultados.

**Cambios.**
- Recuadro «Escribe tu conclusión» en cinco laboratorios más: selección natural (`evolucion`), glóbulo rojo y sal (`celula`), fototropismo (`funciones`), reactivos y enzimas (`nutricion`).
- El recuadro (`bio.js`) tiene un campo nuevo, «Mis variables», y una guía desplegable «¿Cómo se diseña un experimento?» (variables, control y repeticiones). Vale para todos los laboratorios; también sale en el informe impreso.
- `bio.js` y `bio.css` `?v=33`; `sw.js`: `bionom-v147`.

**Pasos manuales.** Ninguno.

---

## Versión 2.133 — 24 de diciembre de 2026 · Revisión de calidad, tanda 1: preguntas, textos largos y prueba automática

**Contexto.** El docente pidió una revisión como experto en control de calidad de biología y luego «haz todo». Se hace por tandas.

**Preguntas Saber.** En 71 preguntas la respuesta correcta se delataba por ser más de 30 % más larga que las demás opciones. Se emparejaron las opciones (bloque al final de `docente-datos.js`; no cambian enunciados ni etiquetas). Ya no queda ninguna así. `saber-juego.js` regenerado.

**Auditoría con agentes expertos (2: biología, y evaluación Saber y currículo).** Resolvieron a ciegas y coincidieron en 70 de 71; la diferencia fue un error de cada agente en la misma pregunta, no de la clave. Se aplicaron sus ajustes: distractores absurdos o que se descartaban solos, explicaciones que citaban opciones antiguas y **un error que ya existía**: en la gráfica de glucosa la planta necesita otra fuente de energía en las primeras 4 horas, no 5.

**Otros.**
- Se partieron los párrafos de más de 80 palabras (`ambiente`, `funciones`, `sistemas`, `reproduccion`, `evolucion`).
- Se borró `undefined/gb.png`, una captura sobrante.
- Nuevo `herramientas/probar-paginas.js`: abre todas las páginas en computador y celular simulado y avisa de errores o desbordes (17 sin problemas).
- `sw.js`: `bionom-v146`.

**Pasos manuales.** Ninguno.

**Pendientes del plan.** Auditar la película de mitosis y meiosis, los rótulos de la célula 3D y el torso; conclusiones y diseño experimental en más laboratorios; fuentes de cifras; módulos de virus y resistencia a antibióticos y de muestreo de biodiversidad; cladogramas, Hardy-Weinberg, epigenética y apoptosis; uso sin internet de los modelos 3D. Las pruebas con estudiantes, celulares reales y lector de pantalla las debe hacer el docente. Queda además que en el 33 % de las preguntas Saber la correcta sigue siendo la más larga, aunque por poco (al azar sería 25 %).

---

## Versión 2.132 — 23 de diciembre de 2026 · Cruce de dos características, reproducción, red trófica y suelo en 3D (Blender)

**Contexto.** El docente pidió seguir con el cruce de dos características, las animaciones de reproducción, la red trófica y el suelo.

**Escenas nuevas** (`lab3d.js?v=6`; piezas `dihibrido`, `red`, `suelo`, `cafe`, `embrion` y `desarrollo` en `lab3d/`; geometría en `herramientas/blender/laboratorio.py`).
- **Cruce de dos características (`genetica.html`):** bandeja de 16 arvejas unida a la tabla. Al tocar una casilla se ve de qué gametos salió. «Agrupar y contar» las reúne por apariencia; la proporción solo aparece después de predecir. Dos chequeos nuevos.
- **Red trófica (`ecosistemas.html`):** 14 seres vivos de la selva en cuatro escalones, con flechas de energía. También se manejan desde una lista de botones. Un chequeo nuevo.
- **Perfil del suelo (`ecosistemas.html`):** bloque cortado con raíces, hongos, lombriz y larva; se ve el recorrido del agua y de los nutrientes en cada capa.
- **Reproducción (`repro-anim.js?v=11`):** en 3D el café, las primeras etapas del embrión, ovíparo, ovovivíparo, vivíparo, desarrollo directo e indirecto, y las fichas de mamíferos y artrópodos. Cada paso dura lo que se tarda en leerlo; con movimiento reducido avanza solo al tocar.
- **Cargador (`lab3d-carga.js?v=6`):** máximo 5 modelos abiertos a la vez; los demás se cierran y se vuelven a abrir al verlos, para no agotar la memoria del celular.

**Auditoría con agentes expertos (3).** Se aplicaron sus hallazgos.
- *Biología (6 graves, 5 medios y 4 menores).* El cordón umbilical llegaba a la grupa de la cría; el huevo salía por la cabeza de la mariposa; un huevo del tiburón quedaba en las branquias; los nutrientes subían solos desde la roca; se llamaba «óvulo» al gameto de la planta (es la oosfera, también corregido en textos anteriores); al quitar un superdepredador el texto hablaba de presas que nadie perdía. Además: las cerezas maduraban antes de tiempo y la mariposa adulta «crecía». Comprobó los 49 cruces posibles.
- *Didáctica y accesibilidad (3 graves, 7 medios y 5 menores).* Rótulos de la red sobre el animal equivocado; rótulo que tapaba las arvejas por contar; en horizontal no se veían juntos figura y texto; nombres errados del botón de pausa; foco perdido en «Restaurar todo»; botones que se movían al cambiar de paso.
- *Evaluación Saber y currículo (8 ajustes).* Las tres claves son correctas. Se cambió un distractor, se mejoró la redacción y la tabla y el chequeo de las capas del embrión llevan ahora «Profundización 10.°–11.°».

**Otros.** `sw.js`: `bionom-v145`.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar en un celular real y con un lector de pantalla (aquí se probó simulado).
- Siguen en 2D 16 fichas de reproducción por grupo: bacterias, protistas, hongos, musgos, helechos, gimnospermas, angiospermas, poríferos, cnidarios, platelmintos, moluscos, equinodermos, peces, anfibios, reptiles y aves.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

## Versión 2.131 — 23 de diciembre de 2026 · Sistema reproductor y cuadro de Punnett en 3D (Blender)

**Contexto.** El docente pidió seguir los modelos 3D con el sistema reproductor y el cuadro de Punnett.

**Escenas nuevas** (`lab3d.js?v=5`; piezas `lab3d/reproductor.js`, `lab3d/punnett.js` y `lab3d/cosecha.js`; geometría en `herramientas/blender/laboratorio.py`).
- **Sistema reproductor (`reproduccion.html`, sección 04):** esquema cortado de frente, femenino y masculino. Los órganos se tocan en el modelo o en botones numerados. Botón nuevo para ver el recorrido del óvulo o el de los espermatozoides, también escrito por pasos. El dibujo plano queda de respaldo.
- **Cuadro de Punnett (`genetica.html`, sección 03):** bandeja con arvejas conectada a la tabla: tocar una casilla en cualquiera de las dos la cambia. Solo muestra lo que puso el estudiante; el recorrido de cada alelo se ve cuando el cuadro está bien o al pedir la solución.
- **Simulación de hijos:** las arvejas caen en dos frascos y un aro marca lo esperado.

**Auditoría con agentes expertos (2).** Se aplicaron todos los hallazgos.
- *Biología y genética (2 altos, 7 medios y 6 bajos).* Al cambiar los padres quedaban las proporciones del cruce anterior (error que ya existía). El texto parecía decir que la fecundación ocurre en el útero: ocurre en la trompa. Los espermatozoides ahora pasan por el epidídimo. El aro queda a la altura del montón esperado y se avisa que con 8023 hijos se dibujan 100 semillas. También: el polen lleva los gametos, no es el gameto; proporción 1 : 1 simplificada; «como Mendel» solo en Aa × Aa; mensaje propio para los cruces sin variación; capacidad del útero; posición de la uretra; y dos emojis cambiados por otros neutros.
- *Didáctica y accesibilidad (3 altos, 11 medios y 7 bajos).* Las casillas dicen su contenido al lector de pantalla y muestran ✔ y ✖ además del color; no se pierde el foco del teclado; la simulación ya no revela lo esperado antes de llenar el cuadro; en el celular los órganos llevan números; en pantalla completa horizontal el cuadro, la tabla y «Revisar» se ven a la vez; botones más grandes; el mensaje de error señala qué da cada padre en la casilla marcada; chequeo nuevo sobre dónde ocurre la fecundación.

**Otros.** `sw.js`: `bionom-v144`.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar en un celular real y con un lector de pantalla (aquí se probó simulado).
- Siguen en 2D: animaciones de reproducción (incluida la del café), cruce de dos características, red trófica y perfil del suelo, entre otras.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

---

## Versión 2.130 — 23 de diciembre de 2026 · Respiración celular y del gen a la proteína en 3D (Blender)

**Contexto.** El docente pidió seguir con la respiración celular y el dogma central en 3D, aplicar todas las correcciones de la auditoría y publicar en `main`.

**Escenas nuevas** (`lab3d.js`, piezas `lab3d/respiracion.js` y `lab3d/dogma.js`, geometría en `herramientas/blender/laboratorio.py`).
- **Respiración celular (`celula.html`, sección de fotosíntesis y respiración):** los mismos 12 pasos. Se sigue cada carbono de la glucosa hasta salir como CO₂; mitocondria cortada con crestas, cadena de proteínas, bombeo de H⁺, formación de agua, ATP sintasa que gira y fermentación. Contador de ATP debajo del modelo.
- **Del gen a la proteína (`genetica.html`):** los mismos 16 pasos. Doble hélice que se abre y se copia (una cadena de corrido y la otra por pedazos), transcripción, corte del intrón, salida por el poro nuclear, ribosoma con sus ARNt y proteína plegada. Se leen las letras de las bases.
- El dibujo plano queda de respaldo si el equipo no tiene 3D.

**Otros.** «Pausa» detiene también un paso suelto. El texto decía que el FADH₂ entrega sus electrones al primer complejo: es al segundo. En el celular los botones quedan junto al modelo. La leyenda de todos los modelos de `lab3d.js` tiene fondo para que se lea. `sw.js`: `bionom-v143`.

**Auditoría con agentes expertos (2).** Se aplicaron todos los hallazgos.
- *Biología (6 medios y 12 bajos, ninguno alto).* Los electrones del NADH ya no pasan por el segundo complejo; el CO₂ cruza las membranas sin puerta; se rotulan desde el inicio las dos fermentaciones como alternativas; se dibuja el enlace peptídico; el ARNm recibe primero el capuchón, luego se cortan los intrones y al final va la cola; se rotulan la cadena molde y los extremos 5′ y 3′. También el giro de la ATP sintasa, el cebador de ARN, el promotor, los dos intrones del gen real (unas 130 y 850 bases) y los 147 aminoácidos de la cadena completa (146 sin la primera metionina).
- *Didáctica y accesibilidad (3 altos, 9 medios y 6 bajos).* En el celular el recuadro «Mira la explicación» tapaba los botones: ahora modelo, botones y texto quedan juntos (`bio.js?v=32`). «Reproducir todo» espera lo que se tarda en leer cada texto. Los lectores de pantalla ya no repiten el texto en cada cuadro. Además: tres chequeos nuevos, pausas en cuatro bases para leer la regla de complementariedad, rótulos cortos en pantallas pequeñas, H⁺ rosado para no confundirlo con el oxígeno, leyenda según el paso, puntos y botones más grandes, etiqueta de profundización en pantalla completa y dibujo de respaldo recortado en el celular.
- La pestaña «Respiración», que repetía la animación, se cambió por una tabla resumen después de ella.
- *Aplicado de otra forma:* en el celular los botones van antes del texto y no después, para que no se muevan cuando cambia el largo del texto. El botón «Más despacio», que era opcional, no se agregó porque la espera ya se ajusta al texto.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar en un celular real (aquí se probaron simulados).
- Siguen en 2D: sistema reproductor, animaciones de reproducción (incluida la del café), cuadro de Punnett, red trófica y perfil del suelo, entre otras.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

---

## Versión 2.129 — 23 de diciembre de 2026 · Defensas, flor y polinización en 3D (Blender)

**Contexto.** El docente pidió continuar los modelos 3D con las defensas, la flor y la polinización, aplicar todas las correcciones de la auditoría y publicar en `main`.

**Escenas nuevas** (`lab3d.js?v=3`, piezas en `lab3d/`, geometría en `herramientas/blender/laboratorio.py`).
- **Defensas (`sistemas.html`, sección 06):** un corte de la piel con un vaso sanguíneo. Paso 1, las bacterias no pasan; paso 2, herida, inflamación, macrófago y neutrófilos; paso 3, linfocito B con anticuerpos, linfocito T y célula de memoria; paso 4, la vacuna y la respuesta rápida.
- **Flor (`reproduccion.html`, sección 03):** se tocan sus 10 partes en el modelo o con botones. El dibujo plano queda de respaldo.
- **Polinización (`reproduccion.html`, sección 03, recuadro nuevo):** cinco pasos, de la visita al fruto, con una abeja, un colibrí o sin polinizadores (la flor se marchita y no da fruto). Tiene botón «Repetir».
- Dos chequeos nuevos: qué es la polinización y por qué protege una vacuna.

**Correcciones de contenido.** Café: se vuelve fruto el ovario, no «la flor», y se nombra la autopolinización. Vacunas: la persona vacunada casi siempre no se enferma, o la enfermedad es más leve (antes era absoluto). Título: «órgano reproductor de las plantas con flor». La animación del café dibuja un tubo polínico por óvulo (`repro-anim.js?v=10`). «Polinización» y «óvulo (en plantas)» en las palabras clave.

**Otros.** En todos los modelos de `lab3d.js`, si se cambia de paso en pausa se ve el resultado de ese paso. `bio.css?v=32`: las reglas de los módulos «modelo + pasos» pasaron de `sistemas.html` a este archivo, y con el celular en horizontal el menú de secciones ya no queda fijo en ninguna página. `sw.js`: `bionom-v142`.

**Auditoría con agentes expertos (2).** Biología: ningún error grave, 5 hallazgos medios y 7 bajos. Didáctica, currículo y accesibilidad: 14 hallazgos (3 altos: la flor desaparecía en pantalla completa con el celular en horizontal, escena a medias al cambiar de paso en pausa, y texto que contradecía al modelo sin polinizadores). Se aplicaron todos.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar los modelos en un celular real (aquí se probaron simulados).
- Siguen en 2D: sistema reproductor, animaciones de reproducción (incluida la del café), dogma central, respiración celular, cuadro de Punnett, red trófica y perfil del suelo, entre otras.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

---

## Versión 2.128 — 23 de diciembre de 2026 · Neurona, sinapsis y nefrona en 3D (Blender)

**Contexto.** El docente pidió continuar los modelos 3D con la neurona, la sinapsis y la nefrona. Antes la neurona solo tenía una gráfica, y la sinapsis y la nefrona eran solo texto.

**Escenas nuevas en `sistemas.html`** (`lab3d.js?v=2`, piezas en `lab3d/`, geometría en `herramientas/blender/laboratorio.py`).
- **Neurona (sección 08):** la neurona completa y, debajo, un trozo de la membrana del axón ampliado, con la bomba de Na⁺ y K⁺ y los canales. Cada paso mueve el modelo y la gráfica. En el paso 6 compiten una neurona con mielina y otra sin ella.
- **Sinapsis (sección 08, recuadro nuevo):** cuatro pasos (calcio, vesículas, receptores, recaptación) y tres condiciones: normal, receptores bloqueados (curare) y recaptación bloqueada (antidepresivos y cocaína).
- **Nefrona (sección 12):** se siguen el agua, la glucosa, las sales, la urea, las proteínas y los glóbulos rojos. Tres condiciones según el agua que se toma, con el efecto de la hormona antidiurética (ADH) en la orina.
- Al escoger una condición, los pasos pasan solos al momento en que se nota. En el celular los botones de los pasos van pegados al modelo, para que el cambio se vea al tocar «Siguiente». Con el celular en horizontal, el menú de secciones de esta página ya no queda fijo, porque tapaba los controles.

**Correcciones de contenido.** Urea: el chequeo decía que casi no se reabsorbe, y cerca de la mitad vuelve a la sangre. Reposo: se explica que el interior es negativo porque escapa K⁺. Repolarización: baja por un instante a unos −80 mV. Los nombres cápsula de Bowman, asa de Henle y túbulos proximal y distal pasaron a un recuadro de profundización 10.°–11.°.

**Otros.** `bio.js?v=31`: en todos los «paso a paso», el lector de pantalla anuncia el cambio y el número del paso actual. `lab3d-carga.js?v=2`: el nombre del modelo 3D cambia con el paso. `sw.js`: `bionom-v141`.

**Auditoría con agentes expertos (2).** Ciencias: ningún error grave, 3 hallazgos medios y 7 bajos. Didáctica, currículo y accesibilidad: 16 hallazgos (los altos: la neurona quedaba fuera de la pantalla completa, y en el celular el modelo quedaba lejos de los pasos). Se aplicaron todos.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar los modelos en un celular real (aquí se probaron simulados).
- Siguen en 2D: defensas, flor y polinización, sistema reproductor, animaciones de reproducción, dogma central, respiración celular, cuadro de Punnett, red trófica y perfil del suelo, entre otras.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

---

## Versión 2.127 — 23 de diciembre de 2026 · Microscopio con dos tornillos reales y experimentos de laboratorio en 3D (Blender)

**Contexto.** El docente pidió (1) que los tornillos macrométrico y micrométrico fueran controles distintos y más parecidos a los reales, (2) arreglar el reinicio después de romper la lámina y (3) modelar con Blender los experimentos de Pasteur y las demás simulaciones de las páginas. También pidió cuidar las tildes.

**Laboratorio de microscopía (`microlab.js?v=7`, `microscopio.html`).**
- Error encontrado: «Empezar el laboratorio de nuevo» borraba los retos y la tabla, pero dejaba puesta la lámina rota. Ahora reinicia todo (lámina, luz, objetivo, enfoque, aceite, diafragma y tabla). Pide un segundo toque en el mismo botón en vez de la ventana de confirmar del navegador, que podía sacar de la pantalla completa.
- Al romperse la lámina aparece el botón «🧪 Poner una lámina nueva», que conserva los retos.
- Dos perillas que se giran en círculo: la macrométrica (grande y negra) mueve la platina 100 unidades por vuelta y la micrométrica (pequeña y metálica), 10. También funcionan con los botones ▼ ▲, con el teclado y girándolas en el modelo 3D.
- Microscopio en 3D al lado del ocular: revólver con cuatro objetivos (aros rojo, amarillo, azul y blanco), platina que sube y baja, diafragma, lámpara y lámina que se parte. Se tocan los objetivos y la lámpara. En el celular se cambia entre «Ver el microscopio» y «Ver por el ocular».
- Si la platina está muy alta, no deja pasar a 40× o 100× y avisa. Subir demasiado también rompe la lámina con el micrométrico.

**Experimentos en 3D (nuevos: `lab3d.js`, `lab3d-carga.js`, carpeta `lab3d/`, `herramientas/blender/laboratorio.py`).** Reemplazan el dibujo plano, que queda de respaldo sin WebGL:
- `celula.html`: Pasteur (con frasco de comparación), campana de Priestley y laboratorio de la papa.
- `evolucion.html`: Miller y Urey. `reinos.html`: levadura (botella y globo a escala).
- `nutricion.html`: gradilla con los cuatro reactivos. `funciones.html`: fototropismo y radio de la arteria.

**Correcciones de contenido.** Pasteur: el orden real es doblar el cuello y luego hervir (estaba al revés). Priestley: el O₂ y el CO₂ ahora cambian en igual cantidad, así que la planta ya no fabrica oxígeno sin CO₂; la vela se apaga con cerca de 16 % de O₂, no cuando «se gasta». Levadura: al cambiar una variable el globo vuelve a estar vacío. Miller: «varios aminoácidos» en vez de «una docena».

**Otros.** `bio.css?v=31`: el botón de pantalla completa ya no descuadra las tarjetas de dos columnas. Se quitaron emojis que Windows no dibuja (gota de sangre, cebolla, cuadro café). `sw.js`: `bionom-v140`.

**Auditoría con agentes expertos (2).** Ciencia e historia: 12 hallazgos (polvo que atravesaba el matraz, explicación de la vela, CO₂ mostrado como 0,0 %, planta sola, docena de aminoácidos, entre otros). Didáctica, accesibilidad, ortografía y currículo: 14 hallazgos (animaciones con movimiento reducido, botón Pausar, aviso del aceite que tapaba el botón de lámina nueva, foco del teclado, botones de 44 px); tildes y codificación sin errores, salvo una frase. Se aplicaron todos.

**Pasos manuales.** Ninguno.

**Pendientes.**
- Probar las perillas con el dedo en un celular real (aquí se probaron simuladas).
- Siguen en 2D: neurona y sinapsis, nefrona, defensas, flor y polinización, sistema reproductor, animaciones de reproducción, dogma central, respiración celular, cuadro de Punnett, red trófica y perfil del suelo, entre otras. Las gráficas y los mapas conviene dejarlos en 2D.
- Las piezas de `lab3d/` no están en el precaché: sin conexión solo cargan si ya se abrieron.

---

## Versión 2.126 — 14 de diciembre de 2026 · Torso 3D: zoom y desplazamiento libres, pineal, y sin «DBA» en los textos

**Contexto.** El docente probó el torso 3D en su celular y pidió dos cosas: (1) no nombrar los DBA en ningún texto de las páginas (el docente decide cuál usar y cuándo); (2) poder elegir el sistema, acercar y alejar a voluntad, moverse por cada parte sin que la vista «vuelva a algo más grande», y poder escoger la glándula pineal, que no existía.

**Cambios.**
- Textos sin DBA: se quitaron de `celula.html`, `reproduccion.html` y `sistemas.html`. Los filtros por DBA del panel docente (herramienta del docente) se conservan.
- `torso3d.js` (`?v=3`): zoom con rueda, pellizco y botones «Acercar»/«Alejar» (de 9 a 320 cm de distancia) que ya no se reinicia al cambiar de sistema u órgano; desplazar con botón derecho, Mayús+arrastre, dos dedos o Mayús+flechas; «Encuadrar» (E) opcional y «Vista inicial» (R); se puede tocar cualquier órgano no oculto (incluidos los atenuados) y el sistema cambia al del órgano tocado; selector «Elegir un órgano» agrupado por sistema; transparencia automática de piel y órganos que tapan al elegido (con pineal o hipófisis, cerebro y cráneo casi transparentes); «Ver por dentro»; barra de controles bajo el escenario.
- `torso.py` / `torso3d-datos.js` (426 KB): glándula pineal («produce melatonina, que regula el sueño y los ciclos de luz y oscuridad»), paratiroides y timo también como endocrino.
- `sw.js` `CACHE` `bionom-v139`.

**Pendientes.** El gesto de dos dedos se probó simulado, no con un dedo real: conviene que el docente lo confirme en su celular. Esta versión no pasó una auditoría de expertos aparte (los textos nuevos son pocos: pineal, paratiroides).

---

## Versión 2.125 — 14 de diciembre de 2026 · Los sistemas del cuerpo: torso 3D por sistemas y dibujo 2D remodelado

**Contexto.** El docente preguntó si los sistemas del cuerpo podían remodelarse para verse mejor y escogió hacer ambas cosas: mejorar el dibujo plano y sumar un modelo 3D.

**Cambios.**
- `cuerpo.js` (2D, `?v=14`): órganos más grandes y reconocibles; pulmones con lóbulos (3 el derecho, 2 el izquierdo) y árbol bronquial; corazón con ápice a la izquierda, vena cava, arteria pulmonar y aorta; cerebelo; esternón y clavículas; volumen con degradados; resaltado al tocar que atenúa el resto del sistema; diafragma con la cúpula derecha más alta, riñón derecho más bajo, médula que termina en L1–L2 con cola de caballo. No cambió la API ni los ids.
- Torso 3D nuevo (`torso3d.js`, `torso3d-datos.js` de 423 KB, `herramientas/blender/torso.py`): piel semitransparente y órganos de diez sistemas, selector con «Solo este», chip con nombre y función de cada órgano, respiración, latido, teclado y pantalla completa; el 2D lo sigue; sin WebGL o con ahorro de datos queda solo el 2D.
- `sistemas.html`: bloque `#tor3-wrap`, nota «código de color» (arterias rojas y venas azules por convención), aviso sobre los seis sistemas del DBA 8.4, aviso del esquema reproductor (el detalle está en Reproducción) y «Inmune y linfático».
- `sw.js` `CACHE` `bionom-v138`; `MATRIZ_DBA.md`, `MATRIZ_MEN.md` y `CLAUDE.md` actualizados.

**Auditoría con agentes expertos (3: anatomía, didáctica y accesibilidad, currículo MEN).** Anatomía confirmó lateralidad y lóbulos y halló: falta de nota de color, nombres distintos entre 3D y 2D, diafragma y riñones simétricos, médula demasiado larga, bronquio derecho no más vertical, ángulo esplénico bajo, textos de cerebelo, ovario y huesos del brazo. Accesibilidad halló: botón de pantalla completa que tapaba el chip en celular vertical, escenario diminuto en horizontal, botón Animar sin efecto con movimiento reducido, dos selectores sin sincronizar, atajo R sin anunciar, contraste, pérdida de contexto WebGL y renders innecesarios. Currículo: 8.° DBA 4 (y 8.5 solo para el reproductor), sin etiqueta de profundización salvo «plexo braquial» y «tronco encefálico», que se reemplazaron. Todo se aplicó.

**Pendientes.** Los datos 3D no están en el precaché. Los testículos son un esquema dentro de la silueta (se dice). El 2D usa `:has()` y en navegadores viejos simplemente no atenúa. Lo reproductor 3D junta ambos sexos como esquema escolar.

---

## Versión 2.124 — 14 de diciembre de 2026 · Seis fichas vivas 3D más (fotosíntesis, corazón, selección natural, efecto invernadero, enzimas y pirámide trófica)

**Contexto.** Tras el piloto del glóbulo rojo (2.123), el docente pidió extender ese estilo «a los demás temas con animación o donde faltara». Se eligieron seis temas en los que una escena 3D que reacciona a una condición enseña mejor que el dibujo plano. Cada ficha se modeló en Blender (`herramientas/blender/<tema>.py`), se exportó a `<tema>3d-datos.js` y se animó con three.js en `<tema>3d.js`; el 2D de cada página se conserva de respaldo.

**Fichas.**
- **Fotosíntesis** (`celula.html` §10): control de luz y de CO₂; cada lote respeta 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.
- **Corazón** (`funciones.html` §03): reposo, caminar, correr y sprint (70, 100, 140 y 180 lpm) con el recorrido correcto de la sangre.
- **Selección natural** (`evolucion.html` #seleccion): polillas claras y oscuras sobre tronco limpio u hollinado, por generaciones; los individuos nunca cambian de color (las «crías» aparecen en otro sitio).
- **Efecto invernadero** (`ambiente.html` §01): 280 a 700 ppm; cifras iguales a las del control SVG antiguo (0, 1,0, 1,8, 2,9 y 4,0 °C de equilibrio).
- **Enzimas** (`nutricion.html` §01): pH o temperatura; fuera del óptimo se deforma el sitio activo; en la hidrólisis el agua se parte en H y OH que van a los productos.
- **Pirámide trófica** (`ecosistemas.html` #energia): 10 000, 1 000, 100 y 10 kJ; quitar la serpiente, quitar el pasto o añadir un contaminante (biomagnificación); la tabla suma siempre la energía que entró.

**Auditoría con agentes expertos (3 agentes: biología, didáctica y accesibilidad, currículo MEN).** Biología halló 26 puntos: los más graves, el invernadero 3D contradecía al control SVG de la misma página (corregido), la tabla trófica no cuadraba la energía sin depredador (corregida), el agua de la hidrólisis desaparecía (ahora se reparte), la sangre «azul» se aclara como código, los gases no «reflejan» sino absorben y reemiten, el jaguar no come ranas (ahora una serpiente), biomagnificación frente a bioacumulación, y las polillas parecían cambiar de color (ahora son crías nuevas en otro lugar). Accesibilidad halló que la pantalla completa dejaba fondo blanco y leyendas invisibles (arreglado en `bio.css`), choques entre ids de CSS (cada ficha tiene el suyo), chips solapadas en 390 px, falta de `role`/`aria-valuetext` y de botón Pausar (agregados). Currículo MEN: las seis encajan en 7.° (fotosíntesis, pirámide), 8.° (corazón), 9.° (polillas), 11.° (invernadero) y enzimas sin DBA propio; ninguna lleva etiqueta de profundización. Se actualizó `MATRIZ_DBA.md`.

**Otros cambios.** `bio.css` (`?v=30`): fondo oscuro de las fichas en pantalla completa. `sw.js` `CACHE` `bionom-v137`. Se cambió la unidad de la pirámide 2D de Ecosistemas de kcal a kJ (solo el rótulo, para que coincida con la ficha). `CLAUDE.md`: nueva fila de arquitectura.

**Pendientes.** Los datos 3D no están en el precaché de `sw.js` (sin conexión no cargan). La velocidad de la sangre y de las partículas están aceleradas a propósito (se dice en pantalla). Los textos de la ficha de enzimas y su fórmula en `nutricion.html` duplican las del modelo: si se cambia una, cambiar la otra. No se revisó la lectura con un lector de pantalla real.

---

## Versión 2.123 — 11 de diciembre de 2026 · Ficha viva 3D: el glóbulo rojo y la ósmosis (piloto)

**Contexto.** El docente mostró las «fichas vivas» de otro sitio (escenas 3D que se giran con el dedo y reaccionan cuando se cambia una condición) y pidió probar ese estilo primero en BioNom, manteniendo lo 2D y haciendo lo 3D con Blender. Piloto: la sección «La ósmosis» de `celula.html`. Solo se tomó la idea; no se copió ningún código ni imagen de ese sitio.

**Cambios.**
- `herramientas/blender/globulo.py` (nuevo): con Blender 4 (sin interfaz) construye una sola malla y le da tres formas con los mismos vértices: disco bicóncavo (ecuación de Evans y Fung), hinchado (medio hipotónico) y crenado (hipertónico). Se corre con `blender -b -P herramientas/blender/globulo.py -- globulo3d-datos.js`.
- `globulo3d-datos.js` (generado) y `globulo3d.js` (nuevo): visor three.js con formas «morph», sal de afuera (más o menos puntos según la concentración), agua que entra o sale por la membrana, rótulos flotantes (afuera, estado de la célula, hipo/iso/hipertónico), giro con el dedo (en el celular solo de lado) y botón de pantalla completa.
- `celula.html`: la ficha 3D se carga sola al llegar a la sección y usa el mismo control de sal de los dibujos 2D (que se conservan). Sin WebGL o con ahorro de datos, queda solo el 2D.
- `sw.js` CACHE v136.
- Probado en Chromium en computador y en celular (390 px): se monta sin errores y los tres estados (agua destilada, suero, agua de mar) se ven bien.

**Pasos manuales.** Ninguno.

**Pendiente.**
1. Falta que el docente decida si el estilo le sirve antes de llevarlo a más temas de BioNom o a los videos de ChromaNom.
2. La forma «hinchado» es una elipsoide; no dibuja la lisis (reventón) como tal.
3. No hay narración de voz ni mascota.
## Versión 2.122 — 10 de diciembre de 2026 · Mitosis en célula vegetal y rótulos con flechas en cada fase

**Contexto.** El docente pidió comparar la mitosis animal con la de la célula vegetal (que se divide distinto) y, después, que cada etapa lleve flechas en las partes importantes con explicaciones claras.

**Cambios.**
- `division.py`: nueva clave de forma «caja» en la célula (cubo de esquinas redondeadas) → `division3d-datos.js` regenerado.
- `division3d.js`: selector «🐾 Célula animal / 🌿 Célula vegetal» en la película de la mitosis. La vegetal tiene pared celular, forma de caja, **sin centrosomas ni áster**, sin estrangulamiento y con **vesículas del Golgi que forman la placa celular**, que crece del centro hacia las paredes.
- **Rótulos con flecha en todas las fases** (mitosis animal, mitosis vegetal y meiosis): aparecen cuando el movimiento termina, apuntan a la parte (cromosoma, centrosoma, fibras, quiasma, anillo, placa…); al tocarlos sale una tarjeta con la explicación, y bajo la película queda la lista «qué ver en esta fase» con las mismas explicaciones (también tocable).
- `division.html`: tabla comparativa animal vs. vegetal (pared, huso, citocinesis, resultado); `?v=2` en los scripts nuevos. `sw.js`: `bionom-v135`.

**Verificación.** Chromium en pantalla de celular: 6 + 6 + 9 fases con rótulos, tarjeta y selector, sin errores de consola.

**Pendiente.** Auditoría con agentes expertos de los textos y rótulos (regla del repositorio). La meiosis sigue solo con célula animal.

---

## Versión 2.121 — 10 de diciembre de 2026 · Película 3D de la mitosis y la meiosis (Blender)

**Contexto.** Después de la célula 3D, el docente pidió una animación 3D hecha con Blender, «como una película pequeña», que muestre paso por paso la mitosis y la meiosis.

**Archivos nuevos.**
- `herramientas/blender/division.py`: modela en Blender (módulo `bpy`) las piezas: cromátida larga y corta (con centrómero estrechado, grupos de caras «cuerpo» y «punta» y clave de forma «hilo» para condensar/desenrollar), célula (clave «partida» que la estrangula en dos hijas), núcleo, par de centriolos y anillo contráctil. Se corre con `python herramientas/blender/division.py division3d-datos.js` (con `pip install bpy`) o con `blender -b -P …`.
- `division3d-datos.js` (generado, 86 KB) y `division3d.js` (reproductor con three.js r149, copia local de `vendor/`).

**Cómo funciona.** La película se define por *poses*: cada fase fija la posición de cada objeto y la animación mezcla una pose con la siguiente (giros con slerp; formas con las claves de Blender). Hay botones ▶ Ver película / ⏸, fase anterior y siguiente, barra de avance, velocidad ½×/1×/2×, chips de fase, texto de cada fase, giro con el dedo o el mouse, acercar/alejar y pantalla completa.
- **Mitosis** (6 fases): interfase con copia del ADN, profase, metafase con fibras del huso, anafase, telofase con anillo contráctil y citocinesis. 4 cromosomas (rojo y azul = madre y padre).
- **Meiosis** (9 fases): interfase, profase I con las parejas homólogas, entrecruzamiento (cambian de color los extremos y se marcan los quiasmas), metafase I, anafase I, telofase I, profase y metafase II con el huso girado 90°, anafase II y telofase II con 4 células. Lleva las letras de los alelos A, a, B, b y el botón «🎲 Otra orientación», que reparte al azar qué homólogo va a cada polo.

**Cambios en `division.html`.** Dos recuadros nuevos («🎬 La película en 3D») arriba de los esquemas 2D de la mitosis y la meiosis; se cargan solo al llegar a ellos (y con un botón si hay ahorro de datos); sin WebGL queda el esquema 2D. `sw.js`: `bionom-v134`.

**Verificación.** Con Chromium (celular) se recorrieron las 6 y 9 fases: sin errores de consola, cromosomas, fibras, anillos y células en su sitio. No se probó en un celular real ni la reproducción continua larga.

**Pendiente.**
- Auditoría con agentes expertos (biología, evaluación, currículo, accesibilidad) de los textos y de la secuencia, según la regla del repositorio; quedó sin hacer.
- La célula es animal (citocinesis por anillo); la vegetal (placa celular) sigue solo en el esquema 2D.
- Los cromosomas son esquemáticos y de igual tamaño de celda: no están a escala.

---

## Versión 2.120 — 10 de diciembre de 2026 · Célula 3D: rótulos con flechas en «Ver por dentro»

**Contexto.** Al abrir un organelo en la célula 3D (por ejemplo el núcleo), la lista de partes tapaba casi todo el modelo en el celular. El docente propuso dos opciones: un letrero al tocar con el nombre y la función, o rótulos con flechas alrededor que dieran la descripción al tocarlos. Se hicieron las dos a la vez.

**Cambios en `celula3d.js`.**
- Se quita la caja con la lista de partes. Ahora cada parte tiene un **rótulo con flecha** a los lados del organelo (mitad a la izquierda, mitad a la derecha). La flecha apunta al borde visible de la parte y sigue al modelo cuando se gira, se acerca o se activa/quita el corte.
- Al tocar un rótulo **o la parte en el modelo** se resalta y sale abajo una tarjeta con su nombre completo y **su función** (nuevo diccionario `INFO` con nombre corto y descripción de las 50 partes de los 17 organelos y estructuras). Tocar de nuevo o la ✕ la cierra.
- El organelo se muestra algo más pequeño para que los rótulos no lo tapen, y el giro automático se apaga al abrirlo (con giro, los rótulos se movían y era difícil tocarlos).
- `celula.html`: `celula3d.js?v=5`. `sw.js`: `bionom-v133`.

**Verificación.** Con Chromium en pantalla de celular se revisaron núcleo, mitocondria, retículo rugoso y membrana: rótulos sin encimarse, flechas visibles y tarjeta al tocar; sin errores de consola. Revisión de sintaxis sin errores.

**Pendiente.** Las descripciones de `INFO` no pasaron aún por los agentes expertos de la regla de auditoría (biología y currículo); conviene hacerlo en la próxima sesión.

---

## Versión 2.119 — 9 de diciembre de 2026 · Aldebaran_AI: fórmulas, planeación y presentaciones

**Contexto.** El docente pidió que Aldebaran_AI (el paquete portable que corre sin internet) dibuje fórmulas y estructuras, arme planeaciones y presentaciones .pptx sin depender del modelo local, con un diseño futurista, y que quede constancia en los tres repositorios.

**Cambios en este repositorio.** Ninguno de código ni de contenido: el trabajo vive en el paquete (`CORE/formulas`, `CORE/planeacion`, `CORE/presentaciones`, `CORE/comun`). Lo que el paquete toma de este sitio: `fotos-datos.js` y las fotos de `img/fotos/` (con su cita APA), la estructura de temas y las capturas de sus simulaciones.

**Resultado (en el paquete, v19 en Drive).** Dibujo de estructuras por nombre (también nombres que no estaban en el Generador), planeación de clases y mallas con Word, presentaciones .pptx con chequeos de los bancos, fotos y 89 capturas de simulaciones con cita APA, pulido opcional con la IA local (con permiso) y tema futurista común.

**Lecciones del trabajo (para las próximas sesiones).**
1. Las explicaciones nombran las opciones por su contenido, nunca por letra o posición: el juego, el Constructor y las evaluaciones barajan las opciones.
2. Toda pregunta Saber lleva competencia (`c`) y afirmación (`af`) con una segunda lectura independiente; en las muestras discrepó entre 20 y 40 % (casi siempre I1, I2 y E1). Los cálculos y la nomenclatura son uso comprensivo.
3. Mínimo de preguntas por tema sin duplicadas; las nuevas se proponen aquí, en el repositorio original, y no solo en el paquete.
4. Lo que supera 11.° se marca profundización (`dba:'sin'`).
5. Los agentes expertos se lanzan en oleadas de 4 a 7: con muchos a la vez el límite de uso los corta y hay que repetirlos.
6. Un cambio de contenido en un sitio no llega a Aldebaran hasta que se copian de nuevo los datos al paquete (planeación y capturas son del 9-12-2026).

**Pasos manuales.** Ninguno en este repositorio. En Aldebaran: probar el Word, el PowerPoint y el pulido con Qwen real en el equipo del docente.

**Pendiente.** Si cambian los sitios, volver a copiar los datos de planeación y retomar las capturas.

---

## Versión 2.118 — 9 de diciembre de 2026 · Segunda lectura de afirmaciones

**Cambios.** `docente-datos.js`: las 489 afirmaciones nuevas de BioNom pasaron por una segunda lectura independiente; 101 tuvieron diferencia y un tercer experto decidió (casi siempre a favor de la segunda lectura); cambian `af` y `c`. Se retira una pregunta repetida de Colombia (mercurio de la minería en los peces; queda la más precisa). Nivel: de 6 preguntas con temas posiblemente universitarios (Krebs, CRISPR, PCR, etc.) ninguna supera los DBA de 10.° y 11.°. `saber-juego.js`, `?v=` y `CACHE` (v132) actualizados.

---

## Versión 2.117 — 9 de diciembre de 2026 · Competencia y afirmación del Icfes en todas las preguntas Saber

**Contexto.** 489 preguntas Saber no traían ni competencia (`c`) ni afirmación (`af`): el sitio las adivinaba por palabras clave.

**Cambios.** `docente-datos.js`: bloque al final que asigna `c` y `af` a esas 489 preguntas (uso 254 [I1 67, I2 128, I3 59], explicación 199 [E1 152, E2 4, E3 43], indagación 36; I3 solo en procesos de organismos), más las 8 preguntas propias de los modelos de 6 y 7 reinos (I2). Asignadas por clasificadores expertos; una muestra aleatoria la revisaron adjudicadores independientes (coincidencia de 81 % en 160 preguntas de BioNom e IonNom). Para los modelos de reinos que cambian el texto hay respaldo por tema y enunciado. Con 5, 6 y 7 reinos no queda ninguna pregunta sin `af` (Playwright). `saber-juego.js`, `?v=` y `CACHE` (v131) actualizados.

**Pendiente.** Casi todas las asignó un solo clasificador sin segunda lectura; la frontera entre I1, I2 y E1 es subjetiva y podría ajustarse.

---

## Versión 2.116 — 9 de diciembre de 2026 · Explicaciones antiguas sin referencias a la posición de las opciones

**Contexto.** El sitio baraja las opciones al mostrarlas, así que las explicaciones no pueden decir «la segunda opción» o «(B)».

**Cambios.** `docente-datos.js`: bloque al final que reescribe 57 explicaciones antiguas para identificar cada opción por su contenido (las de opciones dibujadas e inmóviles conservan sus letras; hay respaldo por tema y enunciado para los modelos de 6 y 7 reinos). `saber-juego.js`, `?v=` y `CACHE` (v130) actualizados.

---

## Versión 2.115 — 9 de diciembre de 2026 · Todas las preguntas Saber con explicación

**Contexto.** En el Constructor de ALDEBARAN_AI, las claves de los simulacros mostraban preguntas de BioNom sin explicación. El docente pidió escribir las que faltaban.

**Cambios.**
- `docente-datos.js`: bloque nuevo al final con la explicación de las **571 preguntas Saber** que no la tenían (12 temas). Cada una justifica la clave con el razonamiento biológico y refuta cada distractor con su error concreto, a nivel del curso. Se asignan por tema, enunciado, situación y opciones; para los modelos de 6 y 7 reinos, que cambian el texto de algunas preguntas, hay un respaldo por tema y enunciado, y las 8 preguntas propias de esos modelos tienen su explicación. Quedan **0 preguntas Saber sin explicación en cualquier modelo de reinos** (comprobado con Playwright en 5, 6 y 7 reinos).
- Mismo bloque: 14 preguntas corregidas según la auditoría (un dato histórico de Mutis, tres preguntas que dependían del modelo de reinos sin nombrarlo, una que regalaba la clave, datos sin el rótulo «Datos de ejemplo»).
- `saber-juego.js` regenerado; `?v=` y `CACHE` de `sw.js` subidos (v129).

**Auditoría con agentes expertos (CLAUDE.md).** 12 redactores y 6 auditores independientes (resolvieron cada pregunta a ciegas): ninguna clave estaba mal; se reescribieron 77 explicaciones con errores biológicos reales (p. ej. decir que el agua se absorbe sobre todo en el intestino grueso, o que el ADN se identificó «mucho después de 1882») y se detectaron 14 preguntas con defecto. Como el sitio baraja las opciones, las explicaciones describen cada opción por su contenido, no por su posición.

**Pendiente.** Las preguntas Saber con `c` y `af` vacíos o con un nivel (N1 a N4) en vez de un código de afirmación; preguntas Saber antiguas con referencias a la posición de las opciones en su explicación.

---

## Versión 2.114 — 7 de diciembre de 2026 · Script aparte para las claves de docentes

**Contexto.** El docente propuso que las claves de los docentes vivan en un script aparte. Es mejor: antes las funciones estaban metidas en los tres scripts del Modo Estudiante, lo que obligaba a redesplegar scripts que ya están en producción, y habría tres listas de códigos distintas.

**Cambios.**
- `accesos-docentes.gs` (nuevo, en el repositorio de BioNom): un proyecto de Apps Script **aparte y único para los tres sitios** (hoja «Docentes» propia, `docenteLogin` y `adminDocentes`). Los códigos pueden servir en los tres sitios o solo en uno (columna «Sitios»). La clave de administrador sigue fuera del repositorio (propiedad `ADMIN_CLAVE`); 6 claves equivocadas bloquean al administrador 15 minutos.
- `bionom-analytics.gs`, `chromanom-analytics.gs` e `ionom-analytics.gs`: se **quitó** lo de accesos y volvieron a su versión anterior. **Ya no hay que redesplegarlos.**
- `acceso-docente.js` (los tres sitios): manda el sitio al validar, la pantalla del administrador deja escoger «en los tres sitios / solo en este» y muestra la columna Sitios; la URL queda vacía hasta crear el script nuevo; mensaje claro si el código no sirve en ese sitio.
- README y CLAUDE.md de los tres repositorios actualizados; `sw.js` y `?v=` subidos.
- **Probado:** el script se ejecutó contra un simulador de Apps Script (crear, login por sitio, revocar, reactivar, vencimiento, borrar, repetido y bloqueo: 14 comprobaciones) y la pantalla de acceso con un servidor simulado en los tres sitios.

**Pasos manuales (el docente, una sola vez para los tres sitios).** (1) Crear un proyecto nuevo en script.google.com con `accesos-docentes.gs`; (2) propiedad `ADMIN_CLAVE`; (3) implementarlo como aplicación web y copiar la URL `/exec`; (4) pegarla en `URL_ACCESO` y poner `ACTIVO=true` en `acceso-docente.js` de BioNom, ChromaNom e IonNom, y subir a `main`; (5) entrar a `docente.html` como administrador y crear los códigos. Los pasos completos están en el README de BioNom.

**Nota.** Esto reemplaza lo que decían las entradas anteriores sobre editar los `.gs` de estudiantes.

---

## Versión 2.113 — 7 de diciembre de 2026 · `tarjetas.js` y `acceso-docente.js` pasan a ser archivos comunes de los tres sitios

**Contexto.** El docente pidió aplicar también a ChromaNom e IonNom las tres mejoras de la versión 2.112. Para que el mismo archivo sirva en los tres sitios se generalizaron dos archivos de BioNom; el comportamiento en BioNom no cambia.

- `tarjetas.js`: bloque `SITIO` al inicio (selector de secciones, encabezado, índice, prefijo de almacenamiento y colores); si la página no tiene índice arma las tarjetas con el `<h2>` de cada sección y agrega un selector «ir a…»; lo que queda entre secciones viaja con la anterior; los enlaces `#sección` se atienden en la fase de captura (así también funcionan los que tienen `onclick` propio); las tarjetas se marcan como vistas al llegar a su final (`bionom_tarjetas`) además de lo que ya registraba `bio.js`; las secciones sin icono muestran su número.
- `acceso-docente.js`: bloque `SITIO` (nombre, logo, colores, prefijo); los colores pasaron a variables.
- `sw.js` → `bionom-v127`; `tarjetas.js?v=2` en las 12 páginas y `acceso-docente.js?v=2` en `docente.html`.
- **Probado.** Las 12 páginas siguen abriendo cada tarjeta sin errores; enlace directo, Atrás, índice, pie, «todo seguido» e impresión; flujo de acceso con servidor simulado.
- **Regla nueva para los tres sitios:** si se cambia `tarjetas.js` o `acceso-docente.js`, se copia a los otros dos conservando su bloque `SITIO`.

---

## Versión 2.112 — 7 de diciembre de 2026 · Bienvenida paso a paso, modo tarjetas y accesos del panel docente

**Contexto.** Un colega docente de biología dijo que BioNom está bien, pero con tres mejoras: (1) la navegación por niveles de organización es magnífica, pero falta una **ventana de bienvenida que dé el paso a paso**, porque al bajar del mapa todo se siente confuso y cargado; (2) las secciones tienen **demasiada información para desplazarse**: sería mejor un tema general (por ejemplo «La célula») con **tarjetas** que se recorran de ida y vuelta; (3) el panel docente debería tener **contraseñas que el administrador pueda repartir**.

**1. Bienvenida y portada (`bienvenida.js`, `index.html`).**
- Ventana de 5 pasos (bienvenida · curso · el mapa · la ruta y las tarjetas · practicar). Se abre sola la primera vez (`bionom_bienvenida`) y se reabre con «👋 ¿Cómo empiezo?» o `index.html?bienvenida=1`. En el paso 2 el estudiante escoge Básico, Medio o Completo y se guarda en `bionom_nivel_juego` (el mismo que usa el Juego). Accesible: `role=dialog`, foco atrapado, Esc, flechas y foco de regreso.
- Debajo del título, tira de «3 pasos» (tocar un nivel · seguir la ruta · practicar).
- Lo de abajo del mapa se limpió: los 22 mosaicos pasaron a una **ruta numerada de 10 módulos** en tres grupos, con «Tu siguiente paso» según lo visitado y las subpáginas (Microscopio, Funciones, Nutrición) colgando de su módulo; Juego, Hojas de referencia y Docente quedan aparte; el reto de ordenar los niveles quedó plegado.

**2. Modo tarjetas (`tarjetas.js`, 12 páginas de contenido).** Cada página es un tema general y cada sección es una tarjeta: se ve un mazo con número, ícono, título y descripción, y avance «n de N vistas»; al abrir una se ven solo esa, con barra «Todas las tarjetas · ‹ Anterior · n de N · Siguiente ›» arriba y botones al pie. Usa el índice `.toc` y las `.sec[id]` que ya existían (el HTML de las páginas solo ganó una línea `<script>`). «Ver todo seguido» devuelve la página larga (`bionom_vista`, o `?vista=todo`); un enlace con `#sección` abre su tarjeta; el botón Atrás del navegador funciona; al imprimir sale todo. Las tarjetas ocultas son `display:none` (la narración solo lee lo visible) y al abrir una se lanza `resize`.

**3. Accesos del panel docente (`acceso-docente.js`, `docente.html`, `bionom-analytics.gs`).**
- Cada docente recibe un código personal (`K7MQ-4WXD`); sin código, `docente.html` muestra solo la pantalla de acceso. Desde esa pantalla, «🔑 Soy el administrador» (con la clave de administrador) permite **crear códigos** (con vigencia y código personalizado opcionales), **revocarlos, reactivarlos y borrarlos**, y ver último ingreso y número de ingresos. La sesión se recuerda 14 días y se revalida en cada visita con internet: un código revocado deja de servir en la siguiente.
- Backend: hoja «Docentes» (Código · Nombre · Estado · Creado · Vence · Último ingreso · Ingresos), `GET ?accion=docenteLogin` y `POST {accion:'adminDocentes'}`. La clave de administrador **no está en el repositorio**: se guarda en la propiedad `ADMIN_CLAVE` del Apps Script. 6 claves equivocadas bloquean al administrador 15 minutos. Atajo de editor: `crearDocenteDesdeEditor()`.
- **Está apagado** (`ACTIVO=false` y URL vacía en `acceso-docente.js`): el panel se abre como siempre hasta que el docente haga los pasos de abajo.

**Otros archivos.** `sw.js` → `bionom-v126` (agrega los tres archivos nuevos). `README.md` (secciones «Cómo se navega» y «Accesos del panel docente») y `CLAUDE.md` (fila de arquitectura).

**Probado (Playwright).** Las 12 páginas: tarjetas abren una a una sin errores y sin lienzos que pierdan tamaño (los que ya estaban a 0 en la página larga siguen igual); enlaces directos, Atrás, índice, pie, «todo seguido», recarga e impresión; bienvenida (primera vez, no repite, reabre, Esc, nivel guardado); ruta de la portada en computador y celular; flujo completo de acceso con un servidor simulado (código malo, bueno, sesión, administrador, crear, revocar y expulsión). `revisar-sintaxis.js` sin errores; el `.gs` compila.

**Pasos manuales pendientes (el docente).**
1. Copiar `bionom-analytics.gs` al editor de Apps Script y **crear una nueva versión** de la implementación (el Modo Estudiante sigue desactivado, pero este paso es necesario para los accesos). Recordar: redesplegar no recalcula estadísticas.
2. Configuración del proyecto → Propiedades de la secuencia de comandos → agregar `ADMIN_CLAVE` con la clave elegida.
3. En `acceso-docente.js` poner la URL `/exec` en `URL_ACCESO` y `ACTIVO=true`; subir a `main`.
4. Entrar a `docente.html` como administrador y crear los códigos de los colegas.

**Pendiente / sin resolver.** (a) No hubo auditoría de agentes: no se agregó contenido de preguntas, solo navegación. (b) El acceso al panel **no es una caja fuerte**: BioNom es un sitio estático y los bancos con las claves son archivos públicos; el código frena a quien entra por el menú y deja saber quién usa el panel. (c) Los textos de las tarjetas salen de la primera frase de cada sección (`.lead`); si alguna queda poco clara, se ajusta en su sección. (d) Una página nueva con índice y 4 o más secciones recibe el modo tarjetas poniéndole `<script src="tarjetas.js">` antes de `text-zoom.js`.

---

## Versión 2.111 — 7 de diciembre de 2026 · Preguntas de la carpeta «04 Biblioteca» del Drive

**Contexto.** El docente pidió revisar los archivos de preguntas de su carpeta de Drive «04 Biblioteca», pasar a los repositorios las que sirvan y conseguir o dibujar las imágenes y gráficas que falten.

**Fuentes revisadas.** Cuadernillos de Ciencias Naturales Saber 6.° a 11.°, el archivo de claves «CODIGOS RESPUESTAS», «biol20031», «Biologia2010» y «BiologiaIcfesMejorSaber11». Los PDF pesan más de 10 MB y el conector no deja bajarlos: se usó solo su texto, y **todas las figuras se rehicieron** como esquemas SVG, tablas (`tabla`) o gráficas (`graf`) que sustentan la clave.

**Qué entró.** **370 preguntas Saber** adaptadas en `docente-datos.js` (bloque `L9` al final): 6.°: 40, 7.°: 96, 8.°: 83, 9.°: 87, 10.°: 27, 11.°: 37. Cada una lleva `c`, `af`, `ev`, `nd`, `dba`, `curso` y el campo nuevo **`fuente`** con el crédito del cuadernillo, más `orig` (código de origen). Las de reinos que nombran el modelo llevan `m`. Se descartaron las de física y astronomía, las que dependían de una figura imposible de reconstruir y los duplicados (biol2003 está contenido en MejorSaber11). `saber-juego.js` regenerado (1265 preguntas).

**Auditoría.** Unos 20 agentes: 4 redactores (6.°–7.°, 8.°–9.°, 10.°–11.° y libros de biología) y, por lote, expertos en ciencia (7), Icfes + datos (6), currículo MEN (6) y figuras (4). Hallazgos principales:
- La hoja de respuestas del cuadernillo de 10.° tiene claves equivocadas (cn10-21, 24, 25, 29, 30 y 33): se usó la clave verificada por los expertos. También se corrigieron cn6-38 (quinua) y cn6-56 (titanio).
- Correcciones científicas: Redi (1668), síndrome de Patau, fermentación, anemia falciforme (se quitó «no sufren malaria»: los portadores la sufren menos grave), avispas del brevo, tabla de delfines, entre otras.
- Figuras: la balanza de cn6-41 contradecía la clave; varias opciones gráficas con escalas que delataban la respuesta se igualaron; textos alternativos (`aria-label`) que daban la clave se neutralizaron.
- DBA que no existen en `dba-bio.js` (p. ej. el 7.1 de física) quedaron como `sin`; el curso nunca queda por debajo del grado del DBA.
Informes completos en `revision-lote9-2026-12/`.

**Código.**
- `saber-icfes.js` (igual en los tres sitios): muestra el crédito `fuente` de las preguntas adaptadas; las opciones gráficas (`opsGraf`) ya dibujan barras y líneas; las tablas en la evaluación a dos columnas ajustan el texto en vez de cortarse.
- `herramientas/generar-saber-juego.js`: pasa `fuente` al juego.
- `MATRIZ_DBA.md`: columna Saber actualizada (6.4 +35, 6.5 +9, 7.3 +49, 7.4 +42, 8.4 +32, 8.5 +18, 9.4 +20, 9.5 +15, 9.6 +28, 10.4 +4, 11.5 +9; «sin DBA» de 152 a 261).
- `sw.js` → `bionom-v124`; `docente-datos.js?v=45`, `saber-icfes.js?v=5`, `saber-juego.js?v=22`.

**Probado.** `revisar-sintaxis.js` sin errores; `docente.html` y `juego.html` sin errores en Playwright; evaluación de 7.°/8.° con crédito, SVG y tablas bien dibujados.

**Decisión del docente (misma sesión).** cn6-9, cn6-62 y cn7-37 (cuadernillos de 6.°/7.°), que habían quedado con DBA 11.5, pasan a **«sin DBA»** con solo su tema (Ambiente, curso 7). `MATRIZ_DBA.md`: 11.5 queda con 95 preguntas Saber.

**Pendiente.** Muchas preguntas de primaria/básica quedaron «sin DBA»: no afecta el juego, pero se notan en el filtro por DBA.

---

## Versión 2.110 — 1 de diciembre de 2026 · Pendientes del desarrollo embrionario

Revisados los pendientes: **resuelto** el cigoto con los pronúcleos invisibles (la célula ahora es translúcida y se ven los dos pronúcleos; la flecha de «Citoplasma» apunta al interior); en 2/4/8 células y mórula los núcleos ya se ven por transparencia (se comprobó con capturas); el texto del embrión de 6 semanas es más corto (los controles flotantes de tamaño de letra ya no lo tapan). **Sin resolver (a propósito):** paletas y ojos pigmentados del de 6 semanas (los intentos automáticos deformaban el modelo: requieren esculpido manual), y flechas de corazón y tubo neural en 4 y 6 semanas (la escultura no los trae como partes y no se puede asegurar a qué estructura corresponde cada relieve). `sw.js` v123.

---

## Versión 2.109 — 1 de diciembre de 2026 · Auditoría de las flechas aplicada

Corregido: «Ojos» sin «párpados cerrados» desde las 28 semanas (el texto dice que abre los ojos); sin rótulos de saco, cordón o placenta cuando se ocultan; **las flechas de los cuerpos se atenúan cuando el punto queda detrás** (rayo desde la cámara) y el lado de cada rótulo queda fijo mientras se gira; se quitó «Yema del brazo» del embrión de 6 semanas (contradecía su aviso); rótulos más claros («Cavidad…», «Pronúcleos (dentro de la célula)», «Ectodermo (capa de arriba)», «Trofoblasto (formará la placenta)», «Saco amniótico (bolsa con líquido)», «Cuerpos polares (restos del óvulo)»); el cordón apunta a las arterias (sobre el cordón, no sobre la placenta); en celular se reserva más espacio abajo y la letra sube a 13,5 px; los rótulos son aria-hidden y hay una lista oculta equivalente para lectores de pantalla. `sw.js` v122.
Pendiente: en el cigoto y en 2/4/8 células los núcleos no se ven por dentro (citoplasma opaco): la flecha lo aclara con el rótulo; faltan corazón y tubo neural en los embriones de 4 y 6 semanas porque la escultura no los trae como partes.

---

## Versión 2.108 — 30 de noviembre de 2026 · Flechas con rótulos en cada etapa del desarrollo embrionario

**Pedido de un docente:** flechas que señalen las estructuras importantes en cada modelo embrionario.
**Cambios (`embrion3d.js`).** Botón «↗ Flechas» (activo por defecto, con `aria-pressed`) que dibuja rótulos a los lados con una flecha a la estructura: cigoto (zona pelúcida, citoplasma, pronúcleos, cuerpos polares), 2/4/8 células y mórula (zona pelúcida, blastómeras, núcleos), blastocisto (trofoblasto, cavidad, masa celular interna), disco trilaminar (las tres capas, cavidad amniótica, saco vitelino), embriones de 4 y 6 semanas (cabeza, arcos faríngeos, somitas, yema del brazo, cola, saco) y fetos de 12 a 40 semanas (cabeza, ojos, mano, espalda, pierna y pie, cordón, placenta, saco). Las partes del modelo se encuentran por nombre; los puntos de los cuerpos se calibraron con rayos sobre cada malla. Los rótulos se acomodan sin solaparse, se recalculan al girar y al acercar, y en celular se separan más y se oculta el crédito mientras haya flechas (vuelve al apagarlas). Se ocultan al resaltar una parte de la lista.
Límites: los puntos de los cuerpos son fijos (si se gira mucho una flecha puede apuntar a un lado oculto del cuerpo); las flechas del embrión de 4 y 6 semanas solo cubren estructuras visibles en la escultura. `sw.js` v121.
Pendiente: auditoría; pintar de color cada estructura señalada.

---

## Versión 2.107 — 30 de noviembre de 2026 · Intento de paletas en el embrión de 6 semanas

Se probaron paletas de manos y pies (elipsoides aplanados pegados a las yemas, posiciones medidas sobre la malla), pero se ven como bultos sueltos y confunden: se dejaron **desactivadas** (`PALETAS = False` en `embrion6.py`) y el texto sigue diciendo que el modelo no muestra ojos ni paletas. Alargar las yemas automáticamente tampoco funcionó (deformaba el abdomen). Para hacerlo bien hace falta esculpirlas a mano en Blender con interfaz. `sw.js` v120.

---

## Versión 2.106 — 30 de noviembre de 2026 · Auditoría del embrión de 6 semanas aplicada

El experto en embriología dijo que el modelo de 6 semanas era engañoso bajo el título «Ojos y extremidades» (no muestra ni ojos ni paletas). Cambios: la etapa se llama «Embrión de 6 semanas (modelo aproximado)» y su texto abre en negrita con «este modelo NO muestra ojos ni paletas» y remite al Atlas 3D (Carnegie 17); tamaño «≈ 10 a 14 mm»; la etapa de 4 semanas dice «entre las semanas 4 y 5»; la de 8 semanas avisa del cambio de estilo y dice «estructuras principales» (antes «todos los órganos»); el crédito del de 6 semanas es autosuficiente («se simplificó la malla… y se abrió la curvatura; no es obra del autor ni cuenta con su aval»). `sw.js` v119.
Pendiente: modelar las paletas y los ojos a mano para que el de 6 semanas deje de ser aproximado.

---

## Versión 2.105 — 30 de noviembre de 2026 · Embrión de 6 semanas esculpido (adaptación)

El de 6 semanas pasa de ser un modelo esquemático propio a una **adaptación de la escultura CC BY de Aaron Ellis**: `embrion6.py` abre la curvatura en C (coordenadas polares con peso por radio para no aplastar el abdomen), `embrion.py` lo importa igual que el de 4 semanas y el pie cita al autor, el tipo de modelo y los cambios. Datos 3,1 MB. Es una mejora modesta: queda más estirado y con la misma riqueza de detalle que el de 4 semanas, pero **sin paletas ni ojos pigmentados** (el texto lo dice); alargar las yemas automáticamente deformaba el abdomen. `sw.js` v118.
Pendiente: paletas de manos y pies esculpidas a mano; auditoría del cambio.

---

## Versión 2.104 — 30 de noviembre de 2026 · Embrión de 6 semanas y auditoría del de 4 semanas

**Búsqueda.** No hay modelos de 5 a 7 semanas con licencia libre y descargable en Sketchfab (el autor de la escultura de 4 semanas tiene uno de 8 y otro de 2 semanas, pero no son descargables). Se enriqueció el modelo propio de 6 semanas: somitas a lo largo de la espalda, ojos con pigmento, corazón más grande, arcos faríngeos, hígado y paletas, y su texto aclara que es un modelo esquemático.
**Auditoría del de 4 semanas (aplicada):** el pie dice que es una **escultura hecha por observación, no un escaneo**; edad «final de la semana 4» y «≈ 3 a 5 mm (Carnegie 12 a 14)»; los ojos son solo un engrosamiento; botón «Ocultar saco» en esas etapas; etiqueta corta «Cuerpo del embrión»; el crédito lista los cambios (malla simplificada, coloreada y orientada).
**Pendiente.** El de 6 semanas sigue siendo más simple que el de 4; lo ideal es una escultura equivalente (se puede esculpir en Blender con más tiempo o pedirla). `sw.js` v117.

---

## Versión 2.103 — 30 de noviembre de 2026 · Embrión de 4 semanas con una escultura CC BY

**Contexto.** Los modelos del Atlas 3D de Embriología son CC BY-NC-ND (no se pueden adaptar). El docente pidió buscar otra fuente libre en Sketchfab.
**Cambios.** Se revisaron los modelos de embriones y fetos con licencia CC BY (los CC0 no hay). Solo mejoró uno: «Human Embryo 4 Week» de **Aaron Ellis** (2014), que reemplaza al embrión de 4 semanas propio: tiene somitas, yemas de los brazos y arcos faríngeos. `embrion.py` lo importa y simplifica con Blender (≈ 62 000 triángulos), le agrega el saco amniótico y guarda su crédito; `embrion3d.js` muestra ese crédito (formato APA, licencia enlazada, «simplificado con Blender») bajo el visor en esa etapa; el texto de la etapa menciona somitas y arcos faríngeos. Datos: 2,3 MB. `herramientas/blender/embriones/LEEME.md` documenta fuente y pasos. `sw.js` v116.
**Pendiente.** El de 6 semanas sigue siendo propio y se ve muy distinto del de 4: conviene buscar o esculpir uno equivalente. Auditar el cambio.

---

## Versión 2.102 — 30 de noviembre de 2026 · Auditorías de los cráneos 3D (paleoantropología y MEN/accesibilidad) aplicadas

- **Textos de las tarjetas (paleoantropología):** Sahelanthropus «posiblemente caminaba erguido… se discute»; erectus «de los primeros en salir de África», uso del fuego «indicios… discutido»; «Lucy» no tiene cráneo (el modelo es de la especie); neandertal «ancestros fuera de África» y rasgo biológico; habilis «hay herramientas más antiguas»; el último botón dice «desde hace 0,3 Ma»; aviso de que un cerebro mayor no es más inteligencia; «ninguno es un fósil original» y «ramas de un mismo arbusto».
- **MEN y didáctica:** etiqueta «Profundización 10.°–11.°» (sin DBA propio; apoyo en el 9.6), dos chequeos con explicación, párrafo de la tarjeta dividido (los detalles de copias y reconstrucciones van en un desplegable).
- **Accesibilidad y uso:** la comparación de volumen usa una **fila de botones de 44 px** bajo el lienzo en lugar de etiquetas flotantes (que se cortaban en 390 px); sin WebGL se ocultan ambas tarjetas; con ahorro de datos hay botón de carga en cada tarjeta; `aria-label` con la especie y `aria-pressed`.
- **Créditos:** formato APA con año y «[Modelo 3D]», licencia enlazada y `vendor/LICENSE-three.txt` (MIT).
- Embriones: encuadre y placenta corregidos (2.101). `sw.js` v115.
- Pendiente: panel docente (`dba-bio.js`: regla «sin DBA propio» para homininos), tabla accesible de volúmenes y el modelo de *H. habilis* es una recreación interpretativa (ya se declara).

---

## Versión 2.101 — 30 de noviembre de 2026 · Revisión del desarrollo embrionario

Revisadas con capturas las 15 etapas. Ajustes: la placenta ahora crece con la edad (más pequeña a las 8 semanas, antes desproporcionada), y los embriones de 4, 6 y 8 semanas se encuadran más grandes dentro del saco. `sw.js` v113.

---

## Versión 2.100 — 30 de noviembre de 2026 · Cráneos de homininos en 3D (escaneos CC BY)

**Contexto.** El docente desbloqueó Sketchfab para el entorno y dio un token de la API (no se guardó en ningún archivo). Se descargaron seis cráneos con licencia **CC BY 4.0** (los CC BY-NC se descartaron): *Sahelanthropus* (geronimo0232), *A. afarensis*, *H. habilis*, *H. erectus* y *H. neanderthalensis* (Museo de Historia Natural de la Universitat de València) y *H. sapiens* (escáner de TC, SusanElaineJones).

**Cambios.**
- `herramientas/blender/homininos.py` (reemplaza el intento paramétrico descartado): Blender une, orienta (cara a +x, arriba +z), centra, escala a 20 cm y simplifica cada escaneo a ≈ 22 000 triángulos → `homi3d-datos.js` (1,6 MB, con autor, título, enlace y licencia de cada uno). `herramientas/blender/cranios/` tiene `rot.json` (orientaciones) y `LEEME.md` (fuentes y pasos; los .glb originales no se suben).
- `craneo3d.js` (nuevo): visor con giro, zoom, teclado, inclinación táctil y la **cita del autor bajo cada cráneo**. `evolucion.html` (sección 11): tarjeta «Los cráneos, en 3D» sincronizada con las tarjetas de las especies y con la comparación de volumen cerebral; aclara cuáles son copias, reconstrucciones o escáner y que el de *Sahelanthropus* está deformado. Todos se muestran al mismo tamaño.
- `sw.js` v112.

**Pendiente.** Auditoría con expertos (paleoantropología; MEN y accesibilidad). El de *H. sapiens* es un cráneo actual, no *H. sapiens* temprano. Los escaneos son de terceros: si el autor retira el modelo, la licencia CC BY ya concedida permite seguir usando la copia, pero conviene conservar los enlaces.

---

## Versión 2.99 — 30 de noviembre de 2026 · Pendientes: peso, nivel al final, embriones más realistas y volumen cerebral en 3D

- **Peso:** los modelos del embrión pasan de 1,8 a 1,3 MB (subdivisión de nivel 1; a cambio la piel se ve un poco más facetada). Los botones de carga manual avisan el peso (≈ 2 MB el embrión, ≈ 2,5 MB la célula) y las tarjetas 3D mencionan la licencia MIT de three.js.
- **Celular:** la etiqueta de nivel y la nota pasan al final de la tarjeta, para llegar antes al modelo.
- **Embriones de 4 y 6 semanas** más cercanos a los estadios de Carnegie 12 a 17: corazón más prominente, arcos faríngeos, prominencia del hígado y extremidades en forma de paleta.
- **Evolución humana (`evolucion.html`, sección 11):** nuevo visor `homi3d.js` «¿Qué tanto creció el cerebro?»: esferas del **mismo volumen** que el cerebro de cada especie (350, 450, 600, 900, 1450 y 1350 cm³, los valores de las tarjetas), un cubo de 1 litro de referencia y el chimpancé actual (≈ 400 cm³) rotulado como referencia, no como antepasado. Tocar una esfera abre su tarjeta. No usa Blender (son esferas). **Siguen sin cráneos 3D:** no hay fósiles con licencia libre al alcance del entorno.
- `sw.js` v111.

---

## Versión 2.98 — 30 de noviembre de 2026 · Auditorías del desarrollo embrionario 3D aplicadas, con los PDF del Atlas 3D de Carnegie

**Contexto.** El docente subió 14 PDF del *3D Atlas of Human Embryology* (estadios de Carnegie 7 a 23, Amsterdam UMC) y pidió recordar las auditorías. Dos agentes (embriología; currículo MEN, didáctica y accesibilidad) auditaron el visor.

**Con el Atlas (solo como referencia, no se copió ni redistribuyó ninguna malla: son archivos protegidos por derechos de autor).** Se verificaron edades y tamaños por estadio de Carnegie: CS7 (15–17 d, 0,43 mm), CS8 (17–19 d, 0,61 mm), CS12 (26–30 d, 2,9 mm), CS17 (42–44 d, 10,6 mm) y CS23 (56–60 d, 30 mm). Se corrigieron: disco trilaminar ≈ 0,5 mm y «días 15 a 19»; embrión en C ≈ 3 mm; embrión de 6 semanas ≈ 10 mm (antes 13). La página enlaza al Atlas (http://3datlasofhumanembryology.com) para ver los especímenes reales.

**Cambios.**
- `herramientas/blender/embrion.py` → `embrion3d-datos.js`: saco amniótico proporcionado por etapa (antes desmesurado); placenta mucho más delgada; cordón con **tres vasos trenzados** (una vena más ancha y dos arterias); masa celular interna pegada a un polo del blastocisto; saco vitelino de otro tono; cabeza ≈ ⅓ de la longitud cráneo-nalga a término y más grasa en los fetos de 36 y 40 semanas.
- `embrion3d.js`: edades con semanas cumplidas (cigoto: final de la semana 2); textos corregidos (pronúcleos con 23 cromosomas, blastocisto sale de la zona pelúcida, la cola desaparece hacia las 8 semanas, «empiezan a distinguirse», «empieza a oír», cabeza ≈ ¼ de la talla total); vista inclinada para el disco trilaminar; `aria-valuetext` de la barra de etapas; pie a 13 px y aviso del saco.
- `reproduccion.html`: etiqueta de nivel corregida (**8.°–9.°, DBA 8.5**; antes citaba por error el 7.2, que es de química), palabras clave, tercer chequeo («¿desde qué semana del embarazo se llama feto?»), explicación del chequeo de segmentación corregida («hasta la mórula») y aclaración de la convención de semanas.
- `bio.css`: botón «Pantalla completa» a 44 px de alto. `sw.js` v110.

**Pendiente.** Mover la etiqueta de nivel y la nota al final de la tarjeta (celular), avisar el peso de la descarga en el botón y bajar el peso de los datos, mencionar la licencia MIT de three.js, y hacer los modelos más parecidos a los especímenes del Atlas (los de 4 y 6 semanas siguen siendo esquemáticos: les faltan el corazón prominente, los arcos faríngeos y las extremidades en paleta). **Evolución humana:** no se encontraron cráneos 3D con licencia libre accesibles desde el entorno; sigue sin visor.

---

## Versión 2.97 — 30 de noviembre de 2026 · Desarrollo embrionario en 3D con Blender

**Contexto.** El docente pidió arreglar con Blender las animaciones de las etapas del desarrollo embrionario y de la evolución. La animación anterior del desarrollo era un esquema plano (solo mostraba el cigoto y pocas etapas).

**Cambios.**
- `herramientas/blender/embrion.py` (nuevo): 15 modelos hechos en Blender: cigoto (con pronúcleos y cuerpos polares), 2, 4 y 8 células, mórula, blastocisto (trofoblasto, cavidad y masa celular interna), disco trilaminar (ectodermo, mesodermo y endodermo, saco vitelino y cavidad amniótica), embrión en C de 4 y 6 semanas (corazón, tubo neural, ojos, yemas de las extremidades), embrión de 8 semanas y fetos de 12, 20, 28, 36 y 40 semanas (cuerpo con el modificador Skin y Subdivision, cabeza, ojos, cordón umbilical, placenta y saco amniótico), con la proporción de la cabeza que baja de ≈ 42 % a ≈ 25 % del cuerpo.
- `embrion3d-datos.js` (generado, 1,6 MB) y `embrion3d.js` (nuevo): visor con barra de etapas, edad (semanas del embarazo, como en la página), tamaño real con barra logarítmica, texto de cada etapa y lista de partes que se resaltan; botón para ocultar saco, cordón y placenta.
- `reproduccion.html` (sección 07): tarjeta «Del cigoto al feto, en 3D» (carga perezosa, solo con WebGL), etiqueta de nivel y dos chequeos con explicación (capas germinales y segmentación).
- `sw.js` v109.

**Evolución humana: no se aplicó.** Se intentó modelar cráneos de homininos de forma paramétrica en Blender, pero el resultado no se parecía a un cráneo y no era científicamente fiable, así que se descartó (no se subió). Para hacerlo bien hacen falta modelos 3D reales de fósiles con licencia libre (por ejemplo, de los repositorios de museos) o reconstrucciones de un especialista.

**Pendiente.** Los fetos son modelos didácticos (proporciones, no anatomía detallada): conviene auditarlos con un experto en embriología. Las etapas de células no muestran todos los detalles reales (por ejemplo, la compactación de la mórula). No probado en celular real.

---

## Versión 2.96 — 30 de noviembre de 2026 · Pendientes de la auditoría celular y accesibilidad

- **RE rugoso** como una sola red: las cisternas ahora están unidas por rampas y una prolongación sale hacia la envoltura nuclear (parte «Conexiones entre cisternas y con la envoltura nuclear»).
- **Membrana:** parte nueva «Colesterol (en las células animales)».
- **Centriolo:** los tripletes tienen el microtúbulo A completo y B y C incompletos, inclinados unos 40°; parte nueva «Rueda de carreta».
- **Táctil:** deslizador de inclinación vertical en el visor 3D (solo aparece en pantallas táctiles, donde el arrastre vertical desplaza la página).
- **Currículo:** etiqueta «Nivel» en la sección 3D (DBA 6.4 y 6.5; «Ver por dentro» es profundización 10.°–11.°).
- `sw.js` v108; `?v=` de los datos.

---

## Versión 2.95 — 30 de noviembre de 2026 · Auditoría de biología celular aplicada

Un agente experto en biología celular auditó los modelos. Se aplicó:
- **Membrana:** la proteína de canal ahora tiene poro central (8 hélices en anillo); cabezas «cara externa» y «cara interna, hacia el citoplasma».
- **Célula vegetal:** vacuola central grande (≈5×3,3×3,9), organelos en la periferia; pared en beige (antes verde, se confundía con los cloroplastos).
- **Bacteria:** el flagelo atraviesa membrana, pared y cápsula; un solo plásmido modelado en la escena.
- **Organelos:** cloroplasto con grana de 9 discos, ADN y almidón separados; mitocondria con matriz y crestas más contrastadas; Golgi con cisternas cis y trans; RE rugoso con ribosomas en ambas caras; nombres de las partes del ribosoma más claros.
- **Proporciones:** mitocondrias y centriolo más pequeños, con la nota «tamaños exagerados».
- **Fichas (ORG):** citoplasma sin «núcleo» para la bacteria, pili vs. fimbrias, «selectivamente permeable», analogías de la membrana y la cápsula, lisosomas se forman en el Golgi.
- `sw.js` v107; `?v=` de los datos en `celula.html`.
Pendiente: RE rugoso como red conectada con la envoltura nuclear, colesterol en la membrana, centriolo con microtúbulos A, B y C.

---

## Versión 2.94 — 30 de noviembre de 2026 · Auditoría MEN y accesibilidad de la célula 3D

Se aplicó: chip «3D» sin el emoji 🧊; lista desplegable «Elegir organelo» en la barra 3D (permite elegir con teclado o lector de pantalla, y avisa en el panel de la ficha); botones a 44 px; descripción del lienzo con las teclas; nota «Modelos 3D de elaboración propia (Blender)»; un chequeo nuevo sobre las crestas con explicación de cada opción. `sw.js` v106.

---

## Versión 2.93 — 30 de noviembre de 2026 · Célula en 3D con organelos modelados en Blender

**Contexto.** El docente pidió que el modelo de célula fuera tridimensional y más parecido al de los libros de texto en cada organelo.

**Cambios.**
- `herramientas/blender/organelos.py` (nuevo): 16 modelos hechos en Blender: mitocondria (doble membrana con crestas), núcleo (envoltura doble con poros, cromatina y nucléolo), retículo rugoso (cisternas con ribosomas), retículo liso (túbulos), Golgi (sáculos y vesículas), lisosoma, centriolos (9 tripletes), vacuola, cloroplasto (grana y lamelas), ribosoma (subunidades, ARNm y proteína), membrana (bicapa con canal), pared de celulosa, nucleoide, plásmido, flagelo y pili.
- `celula3d-datos.js` (generado, 2 MB), `vendor/three.min.js` (three.js r149), `celula3d.js` (nuevo): células animal, vegetal y bacteria cortadas, que se giran, se acercan y se tocan; «Ver por dentro» abre el organelo con la lista de sus partes (se resaltan al tocarlas); rótulos con «Mostrar nombres»; el juego «¿quién soy?» funciona igual.
- `celula.html`: interruptor 🧊 3D / ✏️ Esquema. Carga perezosa al llegar a la sección (no si hay ahorro de datos); sin WebGL se queda el esquema 2D. El juego toma los organelos de `ORG` por tipo de célula.
- `sw.js`: `bionom-v104` → `v105`. `CLAUDE.md`: fila nueva en la tabla de arquitectura.

**Pendiente.** Auditoría con agentes expertos (no se lanzó): conviene revisar que cada organelo sea fiel al libro de texto. Probado con Playwright (escritorio y celular simulado) con renderizado por software; no se probó en un celular real ni se midió el rendimiento. Los sáculos del Golgi y las cisternas del RER podrían separarse más. Las proporciones no están a escala, y los modelos 3D no llevan cita APA porque son de elaboración propia.

---

## Versión 2.92 — 30 de noviembre de 2026 · Modelos 3D con mejor dibujo

**Contexto.** El docente pidió mejorar los modelos de los tres sitios.

**Cambios.**
- `modelo3d.js`: los enlaces ahora se dibujan como cilindros con borde oscuro, color y brillo, y las esferas con una iluminación más marcada. Se puede acercar con Ctrl o Mayús + rueda (no se bloquea el desplazamiento normal de la página) y el doble toque restablece la vista.
- `sw.js`: `bionom-v103` → `v104`. `revisar-sintaxis.js` sin errores.

**Pendiente.** La geometría de la clorofila y la melanina sigue siendo un modelo muy simplificado; mejorarla requiere coordenadas reales (por ejemplo, de PubChem) y la auditoría con agentes expertos.

---

## Versión 2.91 — 26 de noviembre de 2026 · Lote 8: 9 preguntas Saber de nivel alto

**Contexto.** El docente pidió preguntas de nivel 4, el más alto de la prueba Saber 11. El banco tenía solo 13.

**Cambios.**
- `docente-datos.js` (`?v=44`): bloque nuevo «Lote 8» con 9 preguntas. Todas traen tabla y llevan `c`, `af`, `ev`, `nd`, `dba` y `curso`.
  - Hay 5 de nivel 4: meiosis, nitrógeno y fósforo, resistencia a la insulina, moscas con genes ligados y pinzones.
  - Hay 4 de nivel 3: arquea con dominios, cascada trófica, jugo frente a naranjas y ciclo menstrual sin ovulación.
  - La de arquea lleva `d:1`: solo sale cuando el docente trabaja con dominios. El bloque aplica el modelo de reinos.
- **Auditoría con 4 agentes en cadena** (informes en `revision-lote8-2026-11/`):
  - **Autor:** escribió 12 preguntas con REFERENTES_CURRICULARES.md.
  - **Biología:**
    - Resolvió las 12 a ciegas y todas coincidieron con la clave.
    - Descartó 3 que repetían situaciones del banco: papa en sal, páramo, y ratón y lagarto.
    - Precisó los contextos de meiosis, ciclo menstrual y moscas, y cambió 2 distractores poco creíbles.
  - **Evaluación Icfes, datos y tablas:**
    - En las 9 la clave era la opción más larga; igualó el largo de las opciones.
    - Bajó 4 preguntas de nivel 4 a 3, porque no exigían tanto.
    - Quitó de 2 claves los datos que las delataban.
  - **Currículo MEN:**
    - Pasó la de arquea a curso 10.
    - Puso la del jugo como «sin DBA propio».
    - Resolvió las 9 a ciegas tras la reescritura y no halló errores.
- `saber-juego.js` (`?v=21`) se generó de nuevo. Caché `bionom-v103`.
- **Pruebas con Playwright:**
  - El panel y el Juego cargan sin errores.
  - Con dominios aparece la pregunta de arquea y sin dominios no.
  - La revisión de sintaxis pasa sin errores.

**Pendiente.** `MATRIZ_DBA.md` no se actualizó con estas 9 preguntas. Son pocas y no cambian la cobertura de ningún DBA.

---

## Versión 2.90 — 26 de noviembre de 2026 · Palabras con DBA y curso, MONOSOMÍA en vez de INCLUSIÓN, contador

**Contexto.** El docente pidió hacer todos los pendientes de la revisión. Para BioNom eran tres:
- quitar la palabra INCLUSIÓN del banco de palabras, porque no mide ciencias;
- dar DBA y curso a las palabras de crucigramas, sopas, ahorcados y criptogramas;
- actualizar el contador común.

**Cambios.**
- `ahorcado-datos.js` (`?v=23`): INCLUSIÓN se cambió por **MONOSOMÍA**, con estas pistas: «Alteración cromosómica.», «A una pareja de cromosomas le falta uno.» y «Ejemplo: el síndrome de Turner, con un solo cromosoma X.». Es de 9.° (DBA 9.4).
  - La revisaron 2 agentes expertos: uno de biología y uno de currículo MEN.
  - Primero se propuso QUIASMA. El experto MEN la descartó: es profundización y repite ENTRECRUZAMIENTO.
  - El banco sigue con 41 palabras de División celular.
- **Palabras con DBA y curso** (archivos nuevos `palabras-dba.js`, igual en los tres sitios, y `palabras-dba-datos.js`, generado):
  - Un agente experto en currículo MEN dio a cada una de las 489 palabras su DBA (MEN, 2016) y el curso mínimo.
    - Reparto por curso: 6.° = 101, 7.° = 120, 8.° = 125, 9.° = 93, 10.° = 20 y 11.° = 30.
    - 51 palabras quedaron «sin DBA propio».
    - Algunas de esas 51 quedaron en cursos bajos porque su tema viene de los aprendizajes priorizados: energías renovables, nutrientes, regiones de Colombia, El Niño y La Niña.
  - En el panel docente, las pestañas de Crucigramas, Ahorcado, Sopa de letras y Criptograma tienen el selector nuevo **«Palabras hasta el curso»**.
    - El selector deja en el banco solo las palabras de ese curso o de cursos anteriores, y queda guardado en el equipo.
    - Por ejemplo, «Hasta 9.°» deja 439 de 489 palabras.
- `contador.js` (`?v=3`, el mismo archivo en los tres sitios): en ChromaNom suma las preguntas MDEC que el Juego arma al cargar.
- Caché `bionom-v102`.
- Probado con Playwright: el panel no tiene errores, el selector aparece en las cuatro pestañas y filtra bien.
- La revisión de sintaxis pasa sin errores en los 87 scripts.

**Pendiente.** Nada.

---

## Versión 2.89 — 26 de noviembre de 2026 · Banco de preguntas: preguntas MDEC con colores y sin DBA (archivo común)

**Contexto.** El docente amplió las preguntas MDEC de ChromaNom e IonNom.

**Cambios.**
- `banco-sel.js` (igual en los tres sitios): muestra las preguntas MDEC con sus colores y sin DBA, y suma el filtro «Solo método MDEC» o «Sin método MDEC».
- `contador.js` (igual en los tres sitios): cuenta también las preguntas MDEC de los otros dos sitios.
- En BioNom no hay preguntas MDEC, así que no cambia nada visible.
- Caché `bionom-v101`; `banco-sel.js?v=5` y `contador.js?v=2`. Sin pasos manuales.

---

## Versión 2.88 — 26 de noviembre de 2026 · El método MDEC no se enlaza a DBA ni estándares

**Contexto.** El docente aclaró que el método MDEC es un modelo propio y no debe enlazarse a ningún DBA o estándar.

**Cambios.** `REFERENTES_CURRICULARES.md` (igual en los tres sitios): nota nueva en la sección 3 que dice que el método MDEC es un modelo propio del docente y que sus ejercicios no se enlazan a ningún DBA ni estándar; la lista de verificación 7.1 lo excluye del requisito de DBA. En BioNom no hay ejercicios MDEC; el cambio es solo del documento común. Sin pasos manuales.

---

## Versión 2.87 — 25 de noviembre de 2026 · Revisión contra los referentes (parte 4: ciencias del juego, abiertas y palabras)

**Contexto.** Última parte de la revisión que pidió el docente (versiones 2.84 y 2.86). Dos agentes expertos en biología revisaron **1791 entradas**: el juego de opción múltiple, verdadero o falso, escribir y ordenar, más las abiertas y las palabras con pistas.

**Hallazgos (11).** Ninguna clave equivocada ni pregunta con dos correctas.
- **Pistas que daban la respuesta:** la de «agua» decía «H₂O» y la de Mendel decía «el monje de las arvejas».
- **Explicaciones precisadas:**
  - el embrión es tal hasta la semana 8 después de la fecundación, que es la 10 de embarazo;
  - hay virus de hasta 300 nm, más grandes que el límite del microscopio óptico;
  - la quitina es un indicio de parentesco, no una prueba;
  - los 6 CO₂ se cuentan por glucosa;
  - la arteria pulmonar es la que lleva sangre sin oxígeno en el adulto;
  - la rana dorada pone sus huevos en el agua o en lugares muy húmedos;
  - lisosomas no solo en la célula animal;
  - una etimología falsa;
  - el romerón cambia por los abetos.

**Cambios.** `banco.js` y `ahorcado-datos.js` (caché `bionom-v100`; `banco.js?v=31`, `ahorcado-datos.js?v=22`). `revisar-sintaxis.js` sin errores; panel y juego probados con Playwright sin errores. Informes en `revision-referentes-2026-11/`.

**Resumen de toda la revisión contra los referentes (partes 1 a 4).** Se revisaron las tres bases completas con agentes expertos independientes de tres categorías:
- **Evaluación Icfes:** 2794 preguntas Saber resueltas a ciegas, con evidencia del Marco y nivel de desempeño en todas.
- **Currículo MEN:** DBA y curso de unas 6870 entradas.
- **Ciencias:** juego, abiertas y palabras.

Ninguna clave del juego estaba equivocada. Los problemas de fondo eran las etiquetas, las pistas que delataban la clave y los distractores débiles. El banco queda con pocas preguntas de nivel 4 y con mucho uso comprensivo frente a explicación e indagación: los próximos lotes deben ir en esa dirección.

**Pendiente.** Retirar o no la palabra INCLUSIÓN (decisión del docente). Sin pasos manuales.

---

## Versión 2.86 — 25 de noviembre de 2026 · Revisión contra los referentes (parte 3: currículo MEN, DBA y curso)

**Contexto.** Sigue la revisión del banco contra `REFERENTES_CURRICULARES.md` (versión 2.84). Dos agentes expertos en currículo MEN revisaron **las 2699 entradas de BioNom**: juego, Saber, abiertas y palabras. Para cada una miraron el DBA y el curso contra los estándares, los DBA y los priorizados SED.

**Hallazgos (329).**
- **1 alto:** la pista de CARIOCINESIS decía «otro nombre de la mitosis»; ahora dice «la división del núcleo».
- **186 medios:**
  - Las etapas de la respiración celular (glucólisis, Krebs, cadena respiratoria) pasan a «sin DBA», curso 10.
  - Evolución humana y homínidos suben a curso 10, porque así lo nombra el priorizado de 10.°.
  - Ambiente y Colombia estaban casi todo en 11.5 y bajan según los priorizados SED:
    - energías renovables, curso 6;
    - causas del cambio climático, curso 7;
    - ciclos y deforestación, 7.4;
    - El Niño y La Niña, curso 8;
    - huella de carbono, curso 9.
  - Siguen en 11.5: megadiversidad, minería y tráfico de fauna.
  - Se completaron muchos DBA vacíos en funciones, nutrición, ecosistemas, sistemas y microbiología. El código genético universal pasa a 9.6, la segunda ley de la termodinámica a 8.1 y los telómeros y la ley de Poiseuille a «sin DBA», curso 10.
- **142 bajos:**
  - Deriva genética en 9.°.
  - Selección estabilizadora y disruptiva y retroalimentación positiva en 10.°.
  - Pistas de ARQUEA («enlaces éter», que es de 10.°) y de ADAPTACIÓN («seleccionada» delataba la respuesta).
- La abierta sobre inclusión de personas con síndrome de Down se reformuló como pregunta de ciencias (trisomía 21, DBA 9.4).

**Cambios.**
- `revision-ref.js`: ahora también lleva `dba` y `curso` en 228 preguntas Saber.
- `dba-ajustes.js`: 84 preguntas del juego con su DBA y curso corregidos. Otras 3 traen el DBA escrito a mano y no se tocaron (bio-j739, bio-j744 y bio-j745).
- `ahorcado-datos.js`: pistas corregidas.
- `docente-datos.js`: la abierta reformulada.
- Caché `bionom-v99`; `dba-ajustes.js?v=2`, `docente-datos.js?v=43`, `revision-ref.js?v=2` y `ahorcado-datos.js?v=21`.
- `revisar-sintaxis.js` sin errores. Probado con Playwright: el panel y el juego cargan sin errores.
- Informes en `revision-referentes-2026-11/`.

**Decisiones para el docente.**
- El experto dejó con curso de 6.° a 9.° el contenido que un estándar o un priorizado cubre aunque no tenga DBA propio. Así lo hace ya el resto del banco: pasarlo todo a 10.° vaciaría los niveles Básico y Medio de esos temas.
- Se sugiere retirar la palabra INCLUSIÓN del banco de ahorcado. No se retiró.

**Pendiente.** Falta la revisión de ciencias del juego, las abiertas y las palabras (en curso). Sin pasos manuales: no se tocó `bionom-analytics.gs`.

---

## Versión 2.85 — 25 de noviembre de 2026 · Contador de preguntas en la portada y en el panel docente

El docente pidió un **contador de preguntas** en la portada y en el panel docente que se calcule solo y cambie siempre que cambie el banco.

- **`contador.js`** (nuevo, el mismo archivo en los tres sitios): cada vez que se abre la página, después de que termina de cargar, carga los bancos en un marco invisible y cuenta el banco completo: preguntas del juego, tipo Saber 11, abiertas, palabras con pistas. No hay que actualizar ningún número a mano.
- **`index.html`** y **`docente.html`**: recuadro `#contador-preguntas` debajo del encabezado.
- Hoy muestra 2 219 (773 del juego, 917 tipo Saber 11 y 529 abiertas), más 489 palabras. Probado con Playwright en las dos páginas (mismo número en ambas, sin errores).
- Caché `bionom-v98`; `contador.js?v=1`. `revisar-sintaxis.js` sin errores. Sin pasos manuales.

---

## Versión 2.84 — 24 de noviembre de 2026 · Revisión del banco Saber contra los referentes curriculares (parte 1: evaluación Icfes)

**Contexto.** El docente pidió revisar todo el banco existente de los tres sitios contra `REFERENTES_CURRICULARES.md` (estándares, DBA, priorizados y modelo basado en evidencias del Icfes) con agentes expertos, y dejarlo en `main`. Es un trabajo grande (unas 7000 preguntas y palabras en los tres sitios) y el límite de uso cortó dos veces a los agentes, así que se publica por partes. Esta primera parte cubre **las 908 preguntas Saber de BioNom** revisadas por el experto en evaluación Saber 11 / Icfes.

**Proceso.** Cinco agentes expertos en evaluación Icfes (uno por bloque de temas) resolvieron **a ciegas** las 908 preguntas: coincidieron con la clave en **908 de 908**. Después revisaron cada pregunta contra la sección 6 de los referentes y asignaron a todas la **evidencia del Marco Saber 11.° 2019** y el **nivel de desempeño** (1 a 4). Instrucciones e informes completos en `revision-referentes-2026-11/`.

**Hallazgos (305 en total):**
- **1 de gravedad alta:** en la pregunta de Caño Cristales, la opción correcta decía que el rojo lo da «una planta acuática que florece»; lo dan los tallos y hojas de *Macarenia clavigera*. Corregida.
- **296 de gravedad media**, la gran mayoría de **etiquetas**: la regla automática de `saber-icfes.js` pone I1 a toda pregunta de uso sin afirmación escrita, y muchas eran I2 (asociar con un concepto, 4.4) o I3 (procesos de los organismos, 5.5); preguntas de salud, recursos y tecnología marcadas como uso pasan a E3; preguntas de «predecir el siguiente valor» pasan de N4 a N2 (7.4). En total se corrigieron 280 afirmaciones y 63 competencias.
- **Calidad de ítem:** distractores absurdos o que delataban la clave (por ejemplo, tres que empezaban por «Porque» o «Solo» y la correcta no), una gráfica con un rótulo equivocado («S inicio» → «Mitad de S»), una pregunta que pedía la ley de Poiseuille sin darla (se agregó el dato), una cita de Wallace y Kelsey corregida (unos 300 000 ovocitos al nacer), «fase oscura» → ciclo de Calvin, el vapeador no está «prohibido» en Colombia (está regulado). **74 correcciones de texto** aplicadas y verificadas una por una.

**Cambios.**
- `docente-datos.js`: las correcciones de texto (y se quitó un retoque de la versión 2.71 que volvía a poner los distractores viejos de la pregunta de biomoléculas).
- `revision-ref.js` (nuevo, generado): etiquetas revisadas de cada pregunta Saber (`c`, `af`, `ev`, `nd`), por la misma clave del «Banco de preguntas». Se carga después de `docente-datos.js` en `docente.html` y lo usa `herramientas/generar-saber-juego.js`.
- `banco-sel.js` (igual en los tres sitios): muestra la **evidencia** y el **nivel de desempeño** de cada pregunta, filtro nuevo «Nivel de desempeño (Icfes)», y acepta `dba`/`curso` escritos en la pregunta cuando el sitio no los calcula.
- `saber-juego.js` regenerado. Caché `bionom-v97`; `docente-datos.js?v=42`, `banco-sel.js?v=4`, `revision-ref.js?v=1`. `revisar-sintaxis.js` sin errores; `docente.html` probado con Playwright (905 de 914 preguntas con evidencia y nivel; las otras son las nuevas del lote 7 y las que oculta el modelo de reinos), filtro de nivel funcionando, sin errores.

**Lo que muestra la revisión.** El banco está muy cargado a niveles 1 y 2 (nivel 1: 294, nivel 2: 405, nivel 3: 196, nivel 4: solo 13); la correcta es la opción más larga en cerca de la mitad de las preguntas; hay grupos casi repetidos (penicilina, Virchow, líquenes, CO₂, síndrome de Down) que conviene no poner en la misma evaluación.

**Pendiente (siguientes partes).** Revisión de **currículo MEN** (DBA y curso de cada pregunta del juego, Saber, abiertas y palabras) y de **ciencias** (juego, abiertas y palabras) de BioNom; los agentes ya dejaron señalados casos para el experto MEN (código genético dentro de Nutrición, oxalato en 6.°, telómeros y Poiseuille sin DBA, inactivación del X y ventaja del heterocigoto en 9.°, Miller-Urey en 7.°, muchas de ecosistemas y Colombia con DBA vacío). Las 9 preguntas del lote 7 no entraron en esta revisión. Mejorar la regla automática de afirmación de `saber-icfes.js`. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.83 — 24 de noviembre de 2026 · Al menos 10 preguntas con figura por tema (lote 7)

El docente pidió al menos 10 preguntas por tema cuya respuesta dependa de analizar una figura. En BioNom todos los temas tenían 9 o más; células, evolución y ambiente tenían 9.

- `docente-datos.js`: 9 preguntas nuevas (3 por cada uno de esos temas) con crecimiento bacteriano en escala logarítmica, pigmento de remolacha, célula del páncreas, árbol filogenético, deriva génica, selección estabilizadora, cadena trófica con mercurio, oxígeno disuelto y balance de carbono. Todos los temas quedan con 10 o más figuras.
- `saber-icfes.js`: motor mejorado (igual que IonNom). `juego.html`, `docente-app.js`, `banco-sel.js` y el generador aceptan `esq`, `opsGraf` y opciones A–D sin barajar; `saber-juego.js` regenerado (886).
- `sw.js`: `CACHE` de `bionom-v95` a `bionom-v96`; `?v=` de las páginas subidos.
- Proceso: experto en biología (3 correcciones de redacción y de rigor), experto en Saber/MEN (reclasificó una afirmación, igualó una opción larga y asignó `dba` y `curso`) y experto en figuras.
- **Pendiente:** el curso 8–10 de algunas preguntas es criterio del auditor; probar a mano en `juego.html` una pregunta con opciones A–D. No se tocó `bionom-analytics.gs`.

---

## Versión 2.82 — 23 de noviembre de 2026 · Motor de figuras nuevo en `saber-icfes.js` (sin preguntas todavía)

El docente pidió preguntas que dependan de analizar gráficas, imágenes o tablas. El primer lote se hizo en IonNom; `saber-icfes.js` es el mismo archivo en los tres sitios y se copió aquí.

- `saber-icfes.js`: nuevos `graf:{tipo:'xy'}`, `esq:{tipo:'tp'}` / `esq:{svg}` y `opsGraf` (opciones A–D dibujadas).
- `sw.js`: `CACHE` de `bionom-v94` a `bionom-v95`.
- **Pendiente:** ningún banco de BioNom usa aún los campos nuevos; falta el lote de biología con figuras (cruces, redes tróficas, curvas de crecimiento). Detalle y auditoría en el `CHANGELOG.md` de IonNom.
---

## Versión 2.81 — 23 de noviembre de 2026 · Lote 5 del banco Saber: explicación e indagación en seis temas, con DBA, auditado por dos expertos

**Contexto.** El docente pidió continuar con lo pendiente. Este lote refuerza la explicación de fenómenos (incluidas las de ciencia y sociedad, E3) y la indagación en funciones, nutrición, reinos, ecosistemas, sistemas y división, y se construyó con el modelo basado en evidencias del Icfes y `REFERENTES_CURRICULARES.md` (regla del 23-11-2026).

**Cambios.**
- `docente-datos.js` (bloque nuevo al final): 36 preguntas Saber, 6 por tema (E1, E2, E3, N2, N3 y N4 en cada uno; 18 de explicación y 18 de indagación). 30 traen tabla o gráfica (ENSIN, OMS, FAO, NOAA, USGS, UICN, NIOSH, Guyton, Campbell, Schmidt-Nielsen, Woodwell, SEER, Hook; los inventados dicen «Datos de ejemplo»). Todas llevan `dba` verificado y `niv` donde el nivel del juego no se deduce.
- **Proceso (3 agentes):** (1) redactor; (2) experto en biología y datos: reescribió los 28 distractores que el redactor había alargado con frases de relleno, reemplazó las cifras de síndrome de Down por las de Hook (1981; el riesgo de 35 a 40 años se multiplica por más de 3), arregló un halo de antibiograma que comparaba antibióticos distintos, corrigió dos valores de Mauna Loa de 2019 y rehízo la gráfica del ciclo menstrual (el pico de LH va después del de estradiol); (3) experto en Saber/Icfes, MEN y DBA: confirmó c y af en las 36, bajó el nivel 4 de 11 a 4 (más 2 en el límite), corrigió 6 DBA y 7 `niv`, quitó absolutos delatores y un distractor absurdo (glóbulos rojos → macrófagos). Coincidencia con la clave a ciegas: 36 de 36.
- `saber-juego.js` regenerado (878). Caché `bionom-v94`; `docente-datos.js?v=40`, `saber-juego.js?v=` +1. `revisar-sintaxis.js` sin errores; páginas cargan sin errores.

**Pendiente.** El auditor de ciencias no pudo consultar fuentes en línea (contrastó de memoria): conviene que el docente revise a ojo los datos de Woodwell (DDT), la anchoveta (FAO, solo 4 puntos) y el riesgo de síndrome de Down. El lote no trae preguntas de uso comprensivo ni N1. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.80 — 23 de noviembre de 2026 · «Banco de preguntas»: selector por grado, DBA, estándar y aprendizaje priorizado

**Contexto.** El docente preguntó si las preguntas nuevas llegaban a talleres, evaluaciones y guías (sí, por sorteo) y pidió poder **escoger** las preguntas filtrando por grado, estándar y/o DBA, y que se implementen los DBA, los estándares y los aprendizajes priorizados en ciencias en los tres sitios, con una pestaña aparte.

**Cambios.**
- **Pestaña «📚 Banco de preguntas»** en `docente.html` (`banco-sel.js`, `banco-sel-cfg.js`, `referentes-men.js`): filtros por grado, DBA, estándar, aprendizaje priorizado, tema, competencia, afirmación, con tabla o gráfica y búsqueda de texto; cada referente elegido muestra su texto oficial con la fuente. Las preguntas se eligen con casillas (selección guardada en `bionom-banco-sel`); con «Usar mi selección» activo, guías, talleres y evaluaciones usan las elegidas y completan al azar si piden más. Un aviso en el panel de generación y el contador en la pestaña lo recuerdan.
- **Textos oficiales** (`referentes-men.js`, generado): 29 DBA V.1 (MEN, 2016) cotejados letra por letra con el PDF oficial; 243 Estándares Básicos (MEN, 2004) cotejados con el libro «Formar en ciencias: ¡el desafío!» (242 de 243 coincidían; el 8-9/EF-8 solo difería en la puntuación y se corrigió); 30 aprendizajes priorizados (SED Bogotá, 2025, versiones Secundaria y Media, CC BY-NC-ND 4.0: citados sin adaptar, con su fuente).
- **Relaciones** tema → DBA → estándares y priorizados: las propuso un agente experto en currículo y las **auditó otro agente independiente** (quitó 4 DBA y 4 estándares, agregó 2 y 13 y reclasificó 4 en BioNom; ajustó el grado de 8 de los 12 temas según `AUDITORIA_SECUENCIA_6-9.md`). En BioNom cada pregunta usa su DBA de `dba-bio.js`; los temas sin DBA propio heredan estándares y priorizados de los DBA «cercanos».
- Caché `bionom-v93`; `banco-sel.js?v=2`. Probado con Playwright: la pestaña carga (886 preguntas), filtra, muestra el texto oficial y una evaluación generada usa las tres preguntas elegidas.

**Pendiente.** Los DBA de biología se revisan en `dba-bio.js`, no en la tabla; muchas preguntas quedan «sin DBA propio» porque ninguno de los 29 las nombra. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

## Versión 2.79 — 23 de noviembre de 2026 · Resumen de estándares, DBA y aprendizajes priorizados (`REFERENTES_CURRICULARES.md`)

**Contexto.** El docente subió cinco documentos (Estándares Básicos de Competencias del MEN 2004, DBA de Ciencias Naturales V.1 de 2016, Aprendizajes priorizados de la SED Bogotá 2025 para básica secundaria y media, y la Guía introductoria al Diseño Centrado en Evidencias del Icfes) y pidió un resumen por grado, para biología, química y física, contra el que se revise toda pregunta nueva de los tres sitios (juego, talleres, evaluaciones, crucigramas y demás), y que las de opción múltiple sigan el modelo basado en evidencias del Icfes.

**Cambios.**
- `REFERENTES_CURRICULARES.md` (nuevo, el mismo archivo en BioNom, ChromaNom e IonNom): fuentes y cómo se combinan (el DBA fija el curso mínimo; los priorizados SED que adelantan temas, como enlace químico o termodinámica en 7.°, se usan como anticipación); estándares de 6.°–7.°, 8.°–9.° y 10.°–11.° por columna; DBA de cada grado de 6.° a 11.° con sus evidencias y código grado.número; priorizados SED por grado y componente con sus evidencias por competencia; qué cubre cada sitio; progresión por eje; competencias; modelo DCE del Icfes (dominio, afirmación, evidencia, tarea), componentes, tabla de equivalencias entre los códigos `af` de los sitios (I1…N4) y las afirmaciones y evidencias del Marco 2019, niveles de desempeño, anatomía del ítem, distractores y tareas modelo; y una lista de verificación obligatoria para todo contenido y otra para las preguntas de opción múltiple.
- `CLAUDE.md`: regla nueva «todo contenido se revisa contra `REFERENTES_CURRICULARES.md`» (también la reciben los agentes expertos de las auditorías).

**Pendiente.** Los DBA de física no tienen módulo en ningún sitio (quedan citados para cuando una pregunta toque física). No se revisó el banco existente contra el resumen: se aplica a lo nuevo. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.78 — 23 de noviembre de 2026 · Lote 3 del banco Saber: uso comprensivo, N1 y nivel 4, auditado por dos expertos

**Contexto.** El docente pidió el siguiente lote enfocado en lo que quedó corto (preguntas de uso comprensivo I1–I3, indagación N1 y nivel 4), con tablas y gráficas de libro de texto.

**Cambios.**
- `docente-datos.js` (bloque nuevo al final): 36 preguntas Saber en funciones, nutrición, reinos, sistemas, división y reproducción (18 de uso comprensivo, 6 de explicación y 12 de indagación, 6 de ellas N1). Las 36 traen tabla o gráfica (OMS, UICN, USDA, Guyton, Alberts, Campbell, Hook, Wallace y Kelsey, Weaver; los inventados dicen «Datos de ejemplo»). Todas llevan `dba` verificado y varias `niv`.
- **Proceso:** (1) un agente redactó el lote; (2) un experto en biología y datos corrigió 17: las cifras de síndrome de Down no coincidían con Hook (1981), la pregunta del hongo quítrido tenía una opción cuya premisa era cierta, la gestación humana mezclaba 280 y 266 días sin aclarar que son 40 semanas desde la última menstruación, valores de hibernación de la marmota, ovocitos (el dato de los 25 años quedó como interpolado) y Eijkman (salvado, no cáscara); (3) un experto en Saber/Icfes, MEN y DBA reformuló una pregunta de pepsina y tripsina que era de explicación y no de uso, quitó palabras delatoras en 11 preguntas, corrigió 5 DBA (14: 7.3; 15: 8.5; 19, 21 y 22: «sin») y 9 niveles (`niv`). Coincidencia con la clave a ciegas: 36 de 36 en ambas auditorías.
- `saber-juego.js` regenerado. Caché `bionom-v92` (tras mezclar con la 2.77); `docente-datos.js?v=39`, `saber-juego.js?v=18`. `revisar-sintaxis.js` sin errores; páginas sin errores en Playwright.

**Pendiente.** Revisión del docente por muestreo, sobre todo de los datos de Hook y Wallace y Kelsey. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.77 — 23 de noviembre de 2026 · Auditoría de las fotos de «Grupos» con tres agentes expertos y correcciones

**Contexto.** El docente pidió continuar con los pendientes de la versión 2.76: foto de planaria, auditoría con agentes expertos (regla de `CLAUDE.md`) y revisar el resto del sitio por emojis que representen mal un grupo.

**Agentes (3, independientes).** Biología/taxonomía (abrió las 19 fotos a ciegas), licencias y citas APA y accesibilidad, y currículo MEN/didáctica (Mayer) con barrido de emojis engañosos en todo el sitio.

**Cambios.**
- `reproduccion.html`: foto de planaria (*Dugesia*) junto a la de lombriz en «Platelmintos y anélidos»; textos corregidos: planarias se reproducen por **fisión** (regenerar no es reproducirse), el caracol pala tiene sexos separados, artrópodos pasa a «asexual y sexual» (partenogénesis), musgos y helechos también se propagan por fragmentos o rizomas, la rana carga renacuajos a «pequeñas charcas» (no bromelias) y es la variedad verde menta, el pie de peces nombra el bocachico (*P. magdalenae*), el de gimnospermas nombra *Pinus banksiana*, esponja solo a nivel de género y mariposas «más de 3000». Orden del panel: título y etiqueta, fotos con cita, texto, ejemplo y al final la animación. Botones con `aria-pressed`; cita APA más legible.
- `fotos-datos.js`: planaria, título de esponja y medusa como en Commons, año de la tortuga (2012). `fotos.js`: la foto con pie ya no repite el pie como texto alternativo.
- Emojis engañosos corregidos: coral (`reinos.html`, pez → 🌊), invertebrados (🐌 → 🕷️), Protozoa (🦠 → 💧, distinto de bacterias), lombriz de tierra sin oruga (`funciones.html`), Schwann (🐸 → 🔬, `celula.html`), humano y jaguar de la portada (`index.html`), Explosión cámbrica (🐙 → 🦐, `evolucion.html`).
- Las 19 licencias, autores y años se verificaron contra Commons (todas coinciden). Caché `bionom-v91`; `fotos-datos.js?v=11`, `fotos.js?v=2`.

**Pendiente.** Foto de peces de baja calidad (*Prochilodus lineatus* en agua turbia; no es colombiana) y la del cóndor es una silueta: reemplazar si aparece algo mejor con licencia libre. La foto de helecho es hawaiana (*Cibotium*), no un *Cyathea* colombiano. Los emojis de otras páginas que el agente marcó como aceptables (🦠 para virus y bacterias, íconos de módulo) no se tocaron. Sin pasos manuales.

---

## Versión 2.76 — 22 de noviembre de 2026 · «Grupos» de Reproducción: fotos reales en vez de emojis

**Contexto.** El docente vio en el celular que la lista de grupos de `reproduccion.html` mostraba un **pez** para los cnidarios, una **oruga** (larva de artrópodo) para platelmintos y anélidos, una **estrella genérica** para equinodermos, una **gota** para protistas y una **esponja de cocina** para poríferos. Daba una idea equivocada de cada reino y pidió que cada grupo se represente con un ejemplar lo más cercano posible a un representante típico. Los emojis de medusa, coral y otros no sirven (son de la versión 12 en adelante: salen como rectángulos negros en el Windows del docente), así que se usaron fotos reales según la «Regla de imágenes».

**Cambios.**
- `reproduccion.html`: los 18 grupos pasan de emoji a foto real. Cada botón muestra una miniatura circular y el panel del grupo muestra la foto con su pie y su cita APA debajo (antes del título). Se agregó `FPIE` (pie de cada foto). Ejemplares: *E. coli* (SEM), *Paramecium*, champiñón *Agaricus*, musgo con cápsulas, helecho con soros, conos de pino, orquídea *Cattleya trianae*, esponja de vaso, medusa *Aurelia*, lombriz roja californiana, caracol pala, mariposa morfo, estrella de cojín del Caribe, cardumen de *Prochilodus* (género del bocachico), rana dorada, tortuga caná, cóndor andino y chucha.
- `fotos-datos.js`: 18 entradas nuevas (`g_<grupo>`); `img/fotos/g_*.jpg` (800 px) y `g_*_s.jpg` (miniaturas de 128 px). Todas de Wikimedia Commons con licencia CC0, dominio público, CC BY o CC BY-SA.
- Caché `bionom-v90`; `fotos-datos.js?v=10` en todas las páginas. `revisar-sintaxis.js` sin errores; página probada con Playwright en pantalla de celular (0 errores, 0 imágenes rotas).

**Pendiente.**
- Estas fotos no pasaron aún por la auditoría con agentes expertos que exige `CLAUDE.md` (revisión de biología, licencias y accesibilidad): solo las revisó el autor a ojo. Conviene pedirla.
- «Platelmintos y anélidos» usa una lombriz de tierra (anélido); falta una foto de planaria para el otro grupo.
- La foto de la tortuga caná no trae año en Commons (se cita «s. f.»). La de peces es de *Prochilodus lineatus* (sábalo), pariente del bocachico, no el bocachico mismo.
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.75 — 22 de noviembre de 2026 · Lote 2 del banco Saber: 36 preguntas con tablas y gráficas, auditadas por dos expertos

**Contexto.** El docente pidió seguir con el siguiente lote, con tablas y gráficas «de libro de texto», y que toda auditoría la hagan agentes expertos de cada categoría (regla nueva en `CLAUDE.md`).

**Cambios.**
- `docente-datos.js` (bloque nuevo al final): 36 preguntas Saber en célula, ecosistemas, ambiente, Colombia, evolución y genética (6 por tema: 2 de explicación y 4 de indagación). 23 traen tabla o gráfica con datos reales de Mauna Loa/NOAA, IDEAM, Chargaff, Hershey–Chase, Mendel, Lenski, Grant y MacArthur–Wilson; los inventados dicen «(Datos de ejemplo.)». Todas llevan `dba`; 5 llevan `niv:3`.
- **Proceso:** un agente redactó el lote; un segundo agente (biología y visualización de datos) verificó cada cifra contra su fuente y corrigió 4 preguntas (espectro de la clorofila a, curva de glucosa, Lenski, pH de ALOHA) y 8 con ajustes menores; un tercero (Saber/Icfes y MEN) revisó competencia, afirmación, calidad de ítem y asignó DBA, y arregló contextos que regalaban la clave (cubo, hielo, herbario), la pregunta de islas (Cuba y La Española) y distractores absurdos. Coincidencia con la clave a ciegas: 36 de 36 en ambas auditorías.
- `saber-juego.js` regenerado (806 preguntas). Caché `bionom-v89`; `docente-datos.js?v=38`, `saber-juego.js?v=17`. `revisar-sintaxis.js` sin errores; páginas cargan sin errores.

**Pendiente.** El lote no trae preguntas de uso comprensivo (I1–I3) y casi no hay de nivel 4 ni de nivel 1: compensar en el siguiente. La evidencia numerada «7.1/8.2» no está en el repositorio. Las cifras reales están contrastadas por un agente, pero conviene que el docente revise a ojo los datos de IDEAM. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.74 — 22 de noviembre de 2026 · Banco Saber de biología: 36 preguntas más de explicación e indagación

**Contexto.** El docente pidió continuar con las preguntas pendientes de los tres sitios (un lote por sitio), llevando cada tema hacia ~30 por competencia y reforzando la indagación. En BioNom se escogieron los temas con menos explicación e indagación: funciones, nutrición, reinos, división celular, sistemas y reproducción.

**Cambios.**
- `docente-datos.js` (bloque nuevo al final): 36 preguntas Saber originales, 6 por tema (2 de explicación y 4 de indagación). 12 traen tabla o gráfica (las cifras inventadas dicen «Datos de ejemplo» y las reales «Valores aproximados»). Hay 1 de ciencia, tecnología y sociedad (E3) y 6 sobre cómo se construye el conocimiento (entre ellas, Harvey, Beaumont y Spallanzani).
- Las respuestas correctas se igualaron en largo con los distractores (la más larga en 22 de 36, solo 4 por 1,3 veces o más).
- `saber-juego.js` regenerado (773 preguntas). Caché `bionom-v87`; `docente-datos.js?v=36`, `saber-juego.js?v=15`.
- Probado: `node herramientas/revisar-sintaxis.js` sin errores; `docente.html` y `juego.html` cargan sin errores con Playwright.

**Cuentas nuevas (explicación / indagación).** funciones 13 / 17; nutrición 15 / 16; reinos 15 / 17; división 20 / 17; sistemas 18 / 17; reproducción 20 / 17.

**Auditoría con agente experto (ciencias naturales, Saber 11/Icfes y MEN).** Coincidió con la clave en 36 de 36; 2 aprobadas, 11 con ajuste menor y 23 corregidas. Se aplicó todo: opciones absurdas o con palabras delatoras cambiadas por errores conceptuales reales, la pregunta de microscopía con clave ambigua reformulada, opciones equivalentes en altitud y glóbulos rojos corregidas, tabla de la cebolla ajustada, gráficas con ejes equidistantes (pH) y más puntos (longitud cabeza-nalgas, según Hadlock et al., 1992), y las de indagación N4 con predicción para evaluar. La correcta es la más larga en 11 de 36. Caché `bionom-v88`; `docente-datos.js?v=37`, `saber-juego.js?v=16`.

**Pendiente.** Revisión del docente por muestreo; probar en pantalla las etiquetas largas del eje x de la pregunta de masa del animal (frecuencia cardíaca); falta asignar `dba` con `dba-bio.js` a las preguntas nuevas. Siguen por debajo de 30 por competencia casi todos los temas, y las evidencias 7.1 y 8.2 y los ítems de nivel 4. Sin pasos manuales (no se tocó `bionom-analytics.gs`).

**Aclaración sobre la huella de carbono.** La lista de pendientes anterior la mencionaba, pero ya estaba hecha en la versión 2.62 («Mi huella y la de mi comunidad»).

---

## Versión 2.73 — 19 de noviembre de 2026 · Aviso de uso de IA según la Directiva 002 de 2026

**Contexto.** El docente compartió la Directiva 002 de 2026 de la Secretaría General de Bogotá (uso de IA generativa en comunicaciones institucionales, radicada el 8 de octubre de 2026) y pidió aplicar a los sitios los arreglos que resultaran de revisarla. La directiva (numerales 3.4 y 4.1.8) pide declarar cuando la IA generó sustancialmente el texto de una pieza pública, y que en caso de duda se declare.

**Cambios.**
- `bio.js`: el pie de todas las páginas agrega «Parte de este contenido fue generado con apoyo de inteligencia artificial y revisado y aprobado por el docente Harvey Bárcenas Morales.» (clase `aviso-ia`).
- Caché `bionom-v85`; `bio.js?v=30` en todas las páginas. Probado con Playwright en cuatro páginas (portada, módulo, juego y panel docente): aviso presente y sin errores.

**Pendiente.** Preguntar a rectoría o a la SED si el material del aula cuenta como «comunicación institucional»; mientras tanto se declara. No se tocó `bionom-analytics.gs`.

---

## Versión 2.73 — 19 de noviembre de 2026 · Banco Saber de biología: 96 preguntas nuevas de explicación e indagación

**Contexto.** El docente pidió ampliar los bancos hacia ~30 preguntas por tema y por competencia, empezando por química y siguiendo con biología, y reforzar sobre todo la **indagación**, lo más débil en las instituciones. En BioNom, la explicación (8 a 22 por tema) y la indagación (8 a 16) eran las competencias más cortas.

**Cambios.**
- `docente-datos.js` (bloque nuevo al final): 96 preguntas Saber originales, 8 por tema en los 12 temas: 1 de uso, 3 de explicación y 4 de indagación (48 de indagación, la mitad del lote). 24 de las de indagación traen su tabla o su gráfica; 10 son de ciencia, tecnología y sociedad. Escritas con el estilo del cuadernillo del Icfes y la matriz del Marco de referencia 2019; las cifras inventadas terminan con «(Datos de ejemplo.)».
- **Auditoría independiente** (un agente resolvió las 96 a ciegas y las contrastó con el Marco): coincidió con la clave en 96 de 96; 60 aprobadas, 23 con ajuste menor y 13 por corregir. Se aplicó el informe completo: un error científico (Q51, ciclo hormonal: la LH se dispara con estrógenos altos a mitad de ciclo), explicaciones que no correspondían, contextos que adelantaban la respuesta, datos incoherentes (Q63, Q69, Q88) y distractores de opinión o costo cambiados por errores conceptuales reales; la idea lamarckiana quedó como distractor en 3 preguntas, no en 7. La opción correcta es la más larga en 20 % de las preguntas y nunca por más de 8 caracteres.
- `saber-juego.js`: regenerado con `node herramientas/generar-saber-juego.js` (739 preguntas).
- Caché `bionom-v86`; `docente-datos.js?v=35`, `saber-juego.js?v=14`. `node herramientas/revisar-sintaxis.js`: sin errores. Se probó con Playwright que `docente.html` y `juego.html` cargan sin errores.

**Pendiente.** Una revisión del docente por muestreo (sobre todo indagación). Llegar a 30 por competencia en cada tema (hoy, por ejemplo, funciones tiene 11 de explicación y 13 de indagación; nutrición, 13 y 12). Las evidencias del marco 7.1 y 8.2 casi no tienen preguntas y faltan ítems de nivel 4. Las preguntas nuevas no traen DBA escrito a mano: lo deduce `dba-bio.js` (revisar `MATRIZ_DBA.md` si se quiere el conteo exacto). No se tocó `bionom-analytics.gs`.

---

## Versión 2.72 — 19 de noviembre de 2026 · Pregunta J89 de Evolución

**Contexto.** El docente pidió revisar la pregunta «Dos especies emparentadas solo pueden vivir en el mismo lugar», cuya palabra «solo» delataba que era falsa.

**Cambio.** `banco.js`: ahora dice «Dos especies emparentadas pueden vivir en continentes distintos» (verdadero), con explicación nueva
(marsupiales de Australia y América) y las mismas dos pistas. Sigue siendo del DBA 9.6. Caché `bionom-v84`; `banco.js?v=30`.

---

## Versión 2.71 — 19 de noviembre de 2026 · Fase 3 de la auditoría: datos de ejemplo, distractores y dominancia incompleta

**Contexto.** El docente pidió terminar los tres retoques que quedaban de los informes.

**Cambios.**
- `docente-datos.js`: 27 preguntas Saber con cifras inventadas (frecuencia cardíaca, páramo, aves, etiquetas, glucosa, etc.) ahora
  terminan con «(Datos de ejemplo.)». No se marcaron las de datos reales (Lindeman, CO₂ de Hawái, citocromo c, Mendel, nevado).
- `banco.js` y `docente-datos.js`: distractores más creíbles en 10 preguntas (extinción de dinosaurios, panspermia, presión arterial,
  actividad física, población, embriones, fósil de 200 millones de años, bacterias, moléculas comunes). Las respuestas correctas no cambian.
- `genetica.html`: la dominancia incompleta se escribe CᴿCᴿ, CᴿCᴮ y CᴮCᴮ (letra base con superíndice) en el texto, los selectores y el
  cuadro de Punnett, en vez de RR/RB/BB que parecía mezclar dos genes. El cuadro de Punnett recibe un rotulador de alelos opcional.
- Caché `bionom-v83`; `banco.js?v=29`, `docente-datos.js?v=34`, `saber-juego.js?v=13`.

**Sin cambiar.** J89 de Evolución («solo pueden vivir en el mismo lugar»): corregir la palabra delatora exige invertir la
respuesta y su explicación; queda para una revisión de esa pregunta.

---

## Versión 2.70 — 19 de noviembre de 2026 · Fase 3 de la auditoría: retoques menores

**Contexto.** El docente pidió seguir con los retoques menores de los informes.

**Cambios.**
- `ahorcado-datos.js`: dos palabras que eran fragmentos (EFECTO, DIÓXIDO) pasan a TERMÓMETRO y DESHIELO; CADENA y RED ya no
  repiten la pista 3.
- `sistemas.html` y `banco.js`: el intestino delgado mide de 3 a 5 metros en una persona viva (los 6 m son medidos tras la muerte).
- `reproduccion.html`: la tabla de métodos anticonceptivos queda de mayor a menor eficacia y se quitó una frase sin fuente
  («muy usado por adolescentes en Colombia»).
- `dogma-anim.js`: nota del sentido 5′→3′ en la transcripción y del uso del ARNm por varios ribosomas.
- Caché `bionom-v82`; `banco.js?v=28`, `ahorcado-datos.js?v=20`, `dogma-anim.js?v=3`.

**Pendiente.** Marcar «datos de ejemplo» en algunas preguntas Saber con cifras, mejorar la plausibilidad de unos pocos
distractores, y la notación RR/BB de dominancia incompleta (opcional). El resto de los informes ya está aplicado.

---

## Versión 2.69 — 19 de noviembre de 2026 · Fase 3 de la auditoría: abiertas repetidas y retoques de redacción

**Contexto.** El docente pidió terminar la fase 3: parejas de Saber de Evolución y Genética, abiertas duplicadas y retoques menores.

**Cambios.**
- `docente-datos.js`: se quitaron 8 preguntas abiertas que repetían otra (estatura y Punnett, transgénicos, Lamarck y Darwin,
  homólogos y análogos, mutaciones, eutrofización y fijación de nitrógeno). Se reescribieron 4 para que pidan algo distinto
  (anemia falciforme, fragmento de ADN TAC CGA ATT, agua de lluvia en una región pavimentada y antibióticos sobrantes). Cada DBA
  sigue con 20 o más abiertas y cada tema con 40 o más.
- Retoques de los informes: Linneo «popularizó y sistematizó» el sistema binomial; halófilas «unas 10 veces» más sal; aceite de
  inmersión por índice de refracción; *Lactobacillus delbrueckii* subsp. *bulgaricus*; Mendel «presenta en 1865 y publica en
  1866»; especiación «en condiciones naturales»; huevos con cáscara de insectos; agua del cuerpo entre 50 y 65 %; bomba de
  sodio entre una cuarta y una tercera parte; pistas que revelaban la respuesta (cromosomas, Acuerdo de París «se adoptó»),
  «varios tipos de acciones», región de menor densidad de población, Genoma Humano «descifrar la secuencia», frailejón «su
  género es Espeletia». Muchos otros retoques de los informes ya estaban hechos en las versiones 2.57 a 2.65.
- Caché `bionom-v81`; `banco.js?v=27`, `docente-datos.js?v=33`, `ahorcado-datos.js?v=19`, `microlab.js?v=6`.

**Decisión.** Las parejas de Saber de Genética (falciforme, insulina, Dolly) y de Evolución (ballenas, río y especiación) se
dejaron: preguntan cosas distintas con el mismo caso y los DBA 9.5 y 7.4 están justo en 20 de Saber.

**Pendiente.** Algunos retoques menores de los informes B, C y D (marcar datos «de ejemplo», plausibilidad de distractores,
rótulos 5′/3′ en `dogma-anim.js`, orden de la tabla de métodos anticonceptivos) quedan para otra sesión.

---

## Versión 2.68 — 19 de noviembre de 2026 · Fase 3 de la auditoría: duplicados y pistas de verdadero/falso

**Contexto.** El docente pidió seguir con los duplicados y las preguntas de verdadero/falso de la fase 3.

**Cambios.**
- `banco.js`: se quitaron 35 preguntas del Juego que repetían la misma idea de otra del mismo tema (por ejemplo, cóndor, mutualismo,
  hábitat, Acuerdo de París, órganos análogos y homólogos, clonación y transgénicos). Se dejó la mejor redactada de cada pareja.
  No se tocaron las parejas que piden algo distinto ni las que se repiten a propósito por modelo de reinos.
- `docente-datos.js`: se quitaron 17 preguntas Saber con el mismo caso y la misma pregunta (por ejemplo, el maíz y el viento,
  el marsupial, el banano clonado, la eutrofización, la deriva genética y los antibióticos y la gripa).
- `banco.js`: las 87 preguntas de verdadero/falso que no tenían pistas ahora tienen dos (una general y una concreta, sin la
  respuesta). Ya ninguna queda sin pistas.
- Se comprobó que cada DBA sigue con 20 o más preguntas (Juego, Saber y abiertas), cada tema con 40 o más del Juego, Saber y
  cortas para los laberintos (División justo en 40 cortas). `saber-juego.js` regenerado.
- Caché `bionom-v80`; `banco.js?v=26`, `docente-datos.js?v=32`, `saber-juego.js?v=12`.

**Pendiente.** Las parejas de Evolución y Genética que se dejaron porque piden cosas distintas con el mismo caso (Saber), las
abiertas duplicadas, y retoques menores de redacción de los informes A–D.

---

## Versión 2.67 — 19 de noviembre de 2026 · Fase 3 de la auditoría: opciones de largo parecido

**Contexto.** El docente pidió seguir con la fase 3 (calidad de las preguntas). Se midió que la respuesta correcta era la más larga
en el 44 % de las preguntas del Juego y el 51 % de las Saber, lo que permite acertar sin saber.

**Cambios.**
- `banco.js`: dos bloques `A()` reescriben las opciones de unas 60 preguntas del Juego para que la correcta ya no sea claramente
  la más larga. Las de 4 o más palabras con correcta ≥1,3 veces más larga que las demás bajaron de 64 a 4.
- `docente-datos.js`: bloque `S()` que reescribe las opciones de 16 preguntas Saber (la correcta sigue de primera en el archivo).
  Las que quedan con razón ≥1,3 bajaron de 66 a 53 (la mayoría son respuestas cortas de un sustantivo, naturales).
- `saber-juego.js` regenerado. Caché `bionom-v79`; `banco.js?v=25`, `docente-datos.js?v=31`, `saber-juego.js?v=11`.

**Pendiente de la fase 3.** Duplicados señalados en los informes, 92 preguntas verdadero/falso sin dos pistas (la mayoría
anteriores), y retoques menores de redacción de los informes A–D. Revisar-sintaxis: 80 scripts sin errores.

---

## Versión 2.66 — 19 de noviembre de 2026 · Arreglo urgente: el panel docente no cargaba

**Qué pasó.** En la versión 2.61 un retoque de la redacción del aviso del filtro de curso dejó mal escrita una línea de
`docente-app.js` (`+'+(c.dba…`). Eso es un error de sintaxis: el script no se leía y **el panel docente no generaba nada** en las
versiones 2.61 a 2.65 publicadas. No se vio antes porque las pruebas de esas versiones se hicieron antes de ese retoque o solo
sobre los datos. El juego y las páginas de contenido no se afectaron.

**Arreglo.** Se corrigió la línea; el aviso de «Solo un DBA» y de «Sin DBA propio» se ve bien (por ejemplo «Solo el DBA 9.6 (de
cualquier curso): hay…»). Se probó el panel con varios temas, cursos y DBA y las 17 páginas del sitio: sin errores de consola.
**Prevención:** nuevo `herramientas/revisar-sintaxis.js` (revisa 80 scripts: todos los `.js` y los de las páginas) y una regla en
`CLAUDE.md` para correrlo antes de cada commit. Caché `bionom-v78`; `docente-app.js?v=19`.

**Pendiente.** Lo de la fase 3 (ver la versión 2.65).

---

## Versión 2.65 — 19 de noviembre de 2026 · Auditoría, fase 3 (parcial): calidad de las preguntas

**Contexto.** Continuación de la auditoría: pistas que regalaban la respuesta, distractores absurdos y enunciados defectuosos.

**Cambios**
- **`banco.js`:** bloque «Ajustes de calidad» (función `A(tema, comienzo, cambios)`) con 45 ajustes: pistas nuevas que ya no
  regalan la respuesta (Caño Cristales, Chiribiquete, el gas de las vacas, los hongos, la ATP sintasa, el corazón del pez y de
  la rana, los helechos, el mercurio…); distractores plausibles en las de biotecnología (CRISPR, bioética, transgénicos, prueba de
  ADN, genoma, maíz Bt, datos genéticos); enunciados corregidos (bosque seco «más amenazado», contaminantes del humo, peces óseos de
  agua dulce, estrella de mar «en algunas especies», auxinas, semanas del feto «11 de embarazo, 9 después de la fecundación»).
- **`docente-datos.js`:** cadena molde en la pregunta del ARNm; «¿qué estructura…» de la foto 51; transmisión independiente
  de los cromosomas; llegada a América «más de 15 000 años (la fecha se discute)»; índice mitótico y temperatura de la levadura
  verosímiles; la tabla de CO₂ sin variable de confusión (plaza sin árboles); distractores de biotecnología.
- `AUDITORIA_DBA_2026-11.md` con el estado de cada fase. `saber-juego.js` regenerado. Caché `bionom-v77`; `?v=` de `banco.js`
  (24), `docente-datos.js` (30) y `saber-juego.js` (10).

**Pendiente.** En el Juego la correcta es la más larga en 44 % de las preguntas (17 % por 1,3 veces o más); en Saber, 51 % (11 %).
Un acortamiento automático solo sirvió en 9 casos y cambiaba el sentido de algunos, así que queda para reescribir a mano.
También los duplicados y las 92 preguntas de verdadero/falso sin pistas.

---

## Versión 2.64 — 19 de noviembre de 2026 · Auditoría, fase 4: contenido que respalda las preguntas

**Contexto.** El docente decidió **agregar el contenido** que respalda las preguntas que la auditoría halló sin base
(respuesta 2), y dejar fuera el contenido sensible hasta que haya política pública (respuesta 1).

**Páginas (con chequeos nuevos en cada sección)**
- **Ambiente §09 «Clima, acuerdos y residuos»:** tiempo y clima, sumideros y albedo, Protocolo de Montreal y Acuerdo de
  París (Colombia: neutralidad de carbono hacia 2050, Ley 2169 de 2021; las metas se actualizan), 3 R, economía circular,
  microplásticos, compost y clima y salud (dengue). El simulador aclara que muestra el calentamiento de largo plazo y que los
  corales dependen de lo que hagamos.
- **Ecosistemas §10 «Más piezas»:** descomponedores, tabla de fotosíntesis y respiración con predicción de la tala, especie
  clave, biomagnificación, polinización, microbios útiles y uso responsable del agua. La barra «Siguiente» pasa al final.
- **Regiones §06:** tarjeta económica, guardaparques, hipopótamos del Magdalena Medio e investigación de especies del entorno.
- **Sistemas §11 a §13:** la sangre (componentes, coagulación, circulación mayor y menor), cómo se forma la orina y «Mis
  hábitos y mis sistemas» (los seis sistemas); bocio, amilasa, alergias y autoinmunidad; «Inmune» en el clasificador; la zona
  normal de glucosa aclara «en ayunas».
- **Célula:** «respirar no es la respiración celular», chequeo de comparación y citoesqueleto. **Reinos:** la mula y el concepto
  de especie, los líquenes y las especies endémicas.
- **Genética §05b:** probabilidades, trihíbrido, cruce de prueba y Rh; la 2.ª y la 3.ª ley con la meiosis; mutaciones
  cromosómicas, síndrome de Down, cariotipo y mutaciones somáticas; biotecnología ambiental; «dominante no es más frecuente»; el
  chequeo de bioética ya no contradice el lente social. **Evolución:** teoría e hipótesis, «no sobreviven los más fuertes»,
  formación de un fósil, convergencia y aviso sobre las cifras de ADN compartido.
- `MATRIZ_DBA.md` con lo agregado. Todas las páginas sin errores ni desbordes a 390 y 1100 px.

**Pendiente.** Fase 3 (calidad de las preguntas: largo de las opciones, pistas, duplicados) y ajustar las preguntas a lo nuevo.
Quedan sin hacer (no se pidieron o falta verificar): un árbol de parentesco en Reinos, más sobre el sistema óseo y muscular,
una red trófica con los organismos locales del estudiante, manglares y agricultura amigable.

---

## Versión 2.63 — 19 de noviembre de 2026 · Herramienta privada del docente (sin cambios en el sitio)

**Contexto.** El docente pidió una herramienta privada para su cuenta de Claude, armada con los bancos de preguntas
y palabras de los sitios. Por un momento quedó en este repositorio (carpeta `skill/` y
`herramientas/armar-skill-banco.js`). El docente pidió que no se publicara aquí, así que se retiró: vive solo en su
cuenta.

**Cambios en el repositorio.** Ninguno en el sitio. Se agregaron y luego se borraron `skill/` y
`herramientas/armar-skill-banco.js`, y la fila que se había puesto en `CLAUDE.md`.

**Pendiente.** Nada en el sitio. Sin pasos manuales.

---

## Versión 2.62 — 19 de noviembre de 2026 · «Mi huella y la de mi comunidad» (reflexión individual y comunitaria)

**Contexto.** La auditoría señaló que la «calculadora» de huella de carbono de `ambiente.html` no tenía factores de
emisión ni fuentes, pesaba igual todas las preguntas, podía estigmatizar («tu huella es alta») y no distinguía lo que
decide una persona de lo que decide su familia o su colegio. El docente pidió una herramienta que muestre el nivel
**individual y comunitario (casa o colegio)** y que **busque una reflexión en el estudiante**.

**Cambios en `ambiente.html` (sección 07, ahora «Mi huella y la de mi comunidad»)**
- Tres ámbitos: **Yo**, **Mi casa** y **Mi colegio**, con 6 preguntas cada uno (trayectos, comida, compras, agua, residuos y
  desperdicio; transporte, electricidad, agua, residuos, comida y viajes de la familia; transporte, energía, agua,
  residuos, cafetería y zonas verdes del colegio).
- Cada respuesta da un **peso relativo** («pesa poco» a «pesa mucho»), no kilos de CO₂, y cada área dice **quién puede
  cambiarla**: yo, mi familia, el colegio o la ciudad. Sin etiquetas como «tu huella es alta».
- El resultado separa **lo que puedo cambiar yo** de **lo que se cambia entre varios**, y compara los ámbitos lado a lado.
- **Reflexión guiada:** preguntas propias de cada ámbito y una de cierre (qué puedo yo solo y qué solo se logra entre
  muchos), con cuadros de texto que se guardan en el equipo y botón para imprimir o guardar en PDF.
- **Compromisos:** cinco personales y cinco de la comunidad (casa o colegio). Se guardan en el equipo
  (`bionom_compromisos2`, `bionom_huella_resp`, `bionom_huella_ref`).
- Aviso de que la herramienta no mide kilos de CO₂ y de que una calculadora de verdad usa factores de emisión.
- La barra de la página ahora dice «Mi huella».

**Pruebas (Playwright).** En 1100 y 390 px: se responden los tres ámbitos, aparece la comparación, la reflexión y los
compromisos se guardan y se recuperan al recargar; sin errores de consola.

**Pendiente.** Fases 3 a 5 (calidad de preguntas, contenido que respalda las preguntas). Sin pasos manuales.

---

## Versión 2.61 — 19 de noviembre de 2026 · Auditoría, fase 2: etiquetas de DBA y curso, y «sin DBA»

**Contexto.** La auditoría mostró 252 de 1 432 preguntas con un curso menor que el grado de su DBA (defecto de las
reglas de `dba-bio.js`) y contenido forzado al DBA «más cercano». El docente pidió marcar con **«sin DBA»** lo que
ningún DBA nombra (respuesta 3 de sus decisiones, interpretada así).

**Cambios**
- **`dba-bio.js`:** el curso de cada pregunta nunca es menor que el grado de su DBA (0 contradicciones de 1 432). Nueva
  etiqueta **`sin`** por reglas: en Ecosistemas (relaciones entre especies, nicho, poblaciones), Colombia (geografía
  ecológica), Evolución (origen del universo y de la vida), Reproducción (demografía), Nutrición (biomoléculas y dieta),
  Funciones vitales comparadas y División (inclusión). Funciones y Nutrición ya no se atan al DBA «más cercano» salvo lo
  que sí nombra el DBA (regulación, hábitos). Sistemas: lo de reproducción va al 8.5. La especiación ya no es 10.°.
- **`dba-ajustes.js` (nuevo):** 60 ajustes pregunta por pregunta tomados de las listas de la auditoría (fase luminosa y
  cadena respiratoria en 10.°, biotecnología en 10.°, líquenes en 7.4, etc.). Clave «tema|comienzo del enunciado».
- **Panel docente:** nueva opción «Sin DBA propio» en el selector «Solo un DBA», con su explicación. Ambiente (DBA 11.5)
  aparece desde 11.° y el panel avisa que sube de curso.
- **Se agregaron 5 preguntas Saber** (3 de 7.4 y 2 de 9.5) porque el reetiquetado dejó esos DBA en 18 y 19: todos siguen
  con 20 o más (Juego, Saber y abiertas). Sin DBA propio hay 130 del Juego, 122 Saber y 95 abiertas.
- `MATRIZ_DBA.md` con el conteo exacto y `CLAUDE.md` actualizado. `saber-juego.js` regenerado (659). Caché `bionom-v74`;
  `?v=`: `dba-bio.js` 3, `docente-app.js` 18, `docente-datos.js` 29, `saber-juego.js` 9.

**Pendiente.** Fases 3 a 5 y la herramienta de huella de carbono (ver `AUDITORIA_DBA_2026-11.md`).

---

## Versión 2.60 — 19 de noviembre de 2026 · Auditoría, fase 1: errores de hecho

**Contexto.** Tras la auditoría de la versión 2.59, el docente respondió las decisiones: (1) **no** agregar contenido
sensible (consentimiento y abuso, ruta legal de la interrupción del embarazo, salud mental, conductas
alimentarias, líneas de ayuda) hasta que aparezca política pública al respecto; (2) **agregar el contenido** que
respalda las preguntas sin base; (3) «sin…», que se interpretó como **«sin DBA»** para lo que ningún DBA nombra
(si el docente quería otra cosa, revertir); (4) la huella de carbono debe ser una herramienta de reflexión a nivel
individual y comunitario (casa o colegio). Esta versión hace la fase 1 del plan: errores de hecho.

**Corregido**
- **Ambiente:** el simulador de CO₂ ya no llama «Nivel actual» a 390-410 ppm; el inventario de emisiones de Colombia
  usa los datos de 2014 (IDEAM, 2018: 55 % uso del suelo, 35 % energía, 6 % residuos, 4 % procesos industriales),
  calculados a partir de las cifras publicadas.
- **Regiones:** páramo «1 a 12 °C» y nival «menos de 1 °C» (coherentes con 6 °C por 1 000 m); Caño Cristales pasa de
  «sabana» a «humedal»; palma de cera «50 a 60 m»; «menos del 1 % de la superficie terrestre».
- **Ecosistemas:** el jaguar y el águila arpía ya no son «consumidores terciarios» sin más (según lo que coman);
  retamo espinoso «sin herbívoros ni enemigos naturales»; «casi toda» la energía; regla del 10 % «entre 5 y 20 %»;
  peces pequeños «comen plantas, algas y restos»; suelos «de tierra firme».
- **Célula:** la analogía confusa de la atmósfera como membrana se reemplaza por la del colador con aviso sobre el efecto
  invernadero. **Reinos:** termófilas (desde ~45 °C), euglena mixótrofa, esponjas sin tejidos verdaderos, «Filo o
  división», arqueas («no se ha demostrado…») y el ranking de Colombia citado como Instituto Humboldt (2024).
- **Nutrición:** sello «Exceso en grasas trans» (los sellos pueden cambiar: hay un proyecto de 2026 para reemplazar la
  Res. 810; no se pudo confirmar); La Guajira con causas múltiples. **Sistemas:** el riñón filtra unos 180 L al día.
  **Funciones:** el armadillo se refugia bajo su caparazón. **Reproducción:** musgos y helechos ya no se presentan como
  «asexual». **Genética:** la animación avisa que su secuencia está simplificada. **Evolución:** vida «entre 3500 y
  3800 millones de años», genoma «casi todo» (completo en 2022), frailejones ~140 (subtribu), homininos y «no es una
  escalera», habilis, neandertal 1-2 %, miles con espacio fino (1 000).
- **Preguntas:** la fresa (planta, no fruta); Ecosistemas S37 (la clave estaba invertida); las bolsas sobre flores ahora
  usan ahuyama (flores femeninas y masculinas separadas: el tomate se autopoliniza); Archaeopteryx «dinosaurios y
  aves»; ranking de Colombia con su fuente. `saber-juego.js` regenerado. Caché `bionom-v73`.

**Pendiente.** Fases 2 a 5 del plan de `AUDITORIA_DBA_2026-11.md`: etiquetas y «sin DBA», herramienta de huella,
contenido que respalda las preguntas, calidad de las preguntas. Las líneas de ayuda y el contenido sensible quedan
fuera por decisión del docente.

---

## Versión 2.59 — 19 de noviembre de 2026 · Auditoría total contrastada con los DBA (solo informes, sin correcciones)

**Contexto.** El docente pidió enviar un agente experto en biología y didáctica para hacer una auditoría
total de las páginas y las preguntas, contrastando con los DBA. Se enviaron cuatro auditores en paralelo (uno
por bloque de temas, porque son 13 páginas y unas 2 560 piezas) con lectura solamente: no modificaron el sitio.

**Qué se agregó (solo documentos)**
- `AUDITORIA_DBA_2026-11.md`: resumen (9 críticos, 97 medios, 86 menores), hallazgos verificados por mí, patrones
  transversales, cobertura de cada DBA, cosas sin verificar, plan de corrección en cinco fases y las decisiones
  que le tocan al docente.
- `auditoria-2026-11/`: los cuatro informes completos (A: célula, división y reinos; B: ecosistemas, Colombia y
  ambiente; C: sistemas, funciones, nutrición y reproducción; D: genética y evolución) y `volcar-preguntas.js`.
- `CLAUDE.md`: fila nueva en la tabla de arquitectura.

**Lo más importante.** No hay claves incorrectas en el Juego ni ambigüedades que invaliden, salvo la pregunta
Saber S37 de Ecosistemas (clave invertida). Los chequeos de las páginas están bien. Los problemas son de
coherencia: 252 de 1 432 preguntas con curso menor que el grado de su DBA (defecto de mis reglas de `dba-bio.js`);
unas 35 preguntas de Ambiente, Ecosistemas y Colombia sobre lo que las páginas no enseñan; claves que se delatan
por ser las más largas; pistas que regalan la respuesta; duplicados. Errores de hecho puntuales: la fruta de la
fresa, los límites de temperatura del páramo, el rótulo del simulador de CO₂ y el sello de grasas trans.

**Pendiente: todo.** No se corrigió nada. Ver el plan en `AUDITORIA_DBA_2026-11.md` (sección 7) y las decisiones
del docente (sección 8). Sin pasos manuales (no se tocó `bionom-analytics.gs`; tampoco el sitio, así que no se
subió el caché).

---

## Versión 2.58 — 18 de noviembre de 2026 · Todas las preguntas con su DBA y filtro «Solo un DBA»

**Contexto.** El docente aceptó etiquetar con su DBA las preguntas de los otros ocho DBA, para que el
conteo sea exacto y el panel pueda filtrar por DBA.

**Cambios**
- **`dba-bio.js`:** `BIO_DBA.dba(pregunta, tema)` da el DBA de cada pregunta: el escrito a mano (`dba`) o
  el deducido por tema y palabras clave del enunciado y la respuesta correcta (`DBA_TEMA`; la primera regla
  que coincide gana y, si ninguna, el DBA por defecto del tema). Funciones vitales y Nutrición y salud no
  tienen DBA propio: reciben el más cercano (7.3 o 8.4). También `dbasDeTemas` para el selector.
- **`docente.html` y `docente-app.js`:** selector nuevo «Solo un DBA» (junto al curso). Con un DBA escogido
  salen solo sus preguntas (Saber 11, Juego y abiertas) de cualquier curso; el panel muestra su texto oficial
  y cuántas hay. La lista de DBA depende de los temas marcados.
- **El conteo exacto mostró huecos que el estimado por palabras clave ocultaba**, y se completaron:
  7.4 (ciclos y agua) tenía 10 del Juego y 19 Saber: +15 del Juego, +4 Saber y +6 abiertas; 9.5 (expresión
  del ADN): +8 del Juego, +4 abiertas; 10.4 (biotecnología): +8 abiertas. Todo con `dba`, `curso` y `niv`.
- **Conteo final por DBA (Juego / Saber 11 / abiertas), todos de 20 o más:** 6.4: 84/87/64; 6.5: 73/50/39;
  7.3: 110/106/80; 7.4: 25/23/20; 8.4: 128/123/107; 8.5: 50/50/40; 9.4: 44/49/38; 9.5: 27/20/21;
  9.6: 88/67/46; 10.4: 27/22/23; 11.5: 96/83/59. Totales: 752 del Juego, 680 Saber, 537 abiertas.
- `MATRIZ_DBA.md` con el conteo exacto; `CLAUDE.md` actualizado. `saber-juego.js` regenerado (654).
- `sw.js`: caché `bionom-v72`; `?v=` de `docente-app.js` (17), `dba-bio.js` (2), `banco.js` (22),
  `docente-datos.js` (27) y `saber-juego.js` (7).

**Pruebas (Playwright).** Evolución 9.6, Genética 10.4 y 9.5, Colombia y Ambiente 11.5, Ecosistemas y
Ambiente 7.4 y Célula y División 6.4: el selector muestra solo los DBA de los temas marcados y las
preguntas coinciden con el DBA escogido. Sin errores en el panel ni en el juego.

**Pendiente**
- Las etiquetas por palabras clave (no escritas a mano) son criterio de BioNom: conviene que el docente
  revise las que le parezcan mal puestas y las corrija en `DBA_TEMA` o con `dba` en la pregunta.
- Funciones vitales y Nutrición y salud siguen sin DBA propio.
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.57 — 18 de noviembre de 2026 · Lo que faltaba de los DBA en los temas y 20 preguntas o más por DBA

**Contexto.** El docente pidió subir a los temas lo que faltara de los DBA y crear al menos 20
preguntas para cada uno. Al revisar el contenido de las páginas se corrigió un diagnóstico: en la
versión 2.56 se dijo que no había nada del ancestro común, pero «Las evidencias de la evolución»
ya tenía homologías, fósiles, ADN y embriones; faltaban la teoría nombrada, el árbol de parentesco
y la distribución geográfica. También faltaba por completo «Colombia megadiversa».

**Contenido nuevo**
- **`evolucion.html`** (DBA 9.6): la sección 09 nombra la teoría del ancestro común y suma dos
  pestañas. **Ancestro común:** árbol de parentesco interactivo (humano, chimpancé, perro, pollo,
  atún, levadura): al tocar un organismo se resalta el ancestro común, con los millones de años y las
  diferencias en el citocromo c. **Dónde viven:** biogeografía (marsupiales, Galápagos, islas sin
  ranas, convergencia). Incluye tres chequeos.
- **`genetica.html`** (DBA 10.4): lentes social, bioético y ambiental; tarjeta del Proyecto Genoma
  Humano (la sección ya tenía transgénicos, clonación, CRISPR, reproducción asistida y pruebas de
  ADN); chequeo de bioética.
- **`regiones.html`** (DBA 11.5): sección nueva 06 «Colombia, país megadiverso: ¿qué significa y qué
  lo amenaza?» (implicaciones sociales, ambientales y culturales; minería, ganadería, tala,
  carreteras, agricultura y tráfico de especies) con dos chequeos. El «Reto» pasa a la sección 07.
- **Corrección:** `regiones.html` y `reinos.html` decían «segundo país más biodiverso del mundo»;
  según el Instituto Humboldt (2024) Colombia es cuarto en biodiversidad general y primero en aves,
  orquídeas y mariposas. Ahora dicen «uno de los países megadiversos».

**Preguntas** (todas con `dba` y `curso`; la primera opción es la correcta y las opciones tienen largo parecido)
- **`banco.js` (Juego):** 24 por cada DBA 9.6, 10.4 y 11.5 (18 o 19 de opción múltiple y 5 o 6 de
  verdadero/falso), con 2 pistas y explicación.
- **`docente-datos.js` (Saber 11):** 20 por cada DBA 9.6, 10.4 y 11.5 (7 de uso, 7 de explicación y 6
  de indagación, con 4 tablas y 3 gráficas por DBA entre las tres), más 4 de 7.3 y 6 de 9.5; y 34
  abiertas (evolución 6, genética 10, Colombia 6, ecosistemas 8 con las de 7.4).
- `saber-juego.js` regenerado (651 preguntas); `juego.html` toma el nivel `niv` de cada una.
- **`MATRIZ_DBA.md`** con la cobertura y el conteo de preguntas por DBA; `CLAUDE.md` ajustado.
- `sw.js`: caché `bionom-v71`; `?v=` de `banco.js` (21), `docente-datos.js` (26) y `saber-juego.js` (6).

**Pruebas (Playwright).** Sin errores de consola ni desbordes a 390 y 1200 px en Evolución,
Genética, Regiones y Reinos; el árbol responde a cada organismo; el panel por curso suma las
preguntas nuevas (por ejemplo, Genética pasa de 54 Saber hasta 9.° a 78 hasta 10.°); el juego carga.

**Pendiente**
- Las cifras del árbol (citocromo c y fechas) son aproximadas y de tablas clásicas: conviene
  revisarlas si se van a citar en una evaluación.
- Los datos de las tablas y gráficas marcados «de ejemplo» son inventados.
- En el celular en vertical los rótulos del árbol son pequeños (~12 px): usar «Pantalla completa».
- Los DBA 6.4, 6.5, 7.3, 7.4, 8.4, 8.5, 9.4 y 9.5 ya tenían 20 preguntas o más por palabras clave (conteo
  aproximado, no etiquetado); no se volvieron a etiquetar.
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.56 — 18 de noviembre de 2026 · Filtro por curso según los DBA en el panel docente

**Contexto.** El docente prefirió un filtro por **curso** (no por nivel) que use los Derechos
Básicos de Aprendizaje (DBA) de cada tema. Pasó el PDF oficial (DBA Ciencias Naturales V.1,
MEN 2016), porque la red de la sesión no permitía descargarlo.

**Cambios**
- **`dba-bio.js` (nuevo):** los DBA de biología de 6.° a 11.° con su texto oficial, el curso base
  de cada tema y reglas por palabras clave para dar a cada pregunta su curso mínimo. Se
  evalúan el enunciado y la opción correcta (no la explicación ni los distractores: antes una
  explicación que nombraba Krebs subía preguntas generales). Una pregunta puede traer `curso`
  a mano.
- **`docente.html` y `docente-app.js`:** el selector de nivel de la versión 2.55 se cambia por
  «Curso de los estudiantes» (6.° a 11.°; 11.° = todo). Filtra Saber, Juego y abiertas (guías,
  talleres y evaluaciones), muestra cuántas preguntas hay hasta ese curso, y despliega el DBA
  del curso para los temas marcados, con su cita. Si un tema no tiene al menos 15 preguntas
  Saber hasta ese curso (p. ej. Genética en 6.°: los DBA la trabajan desde 9.°), sube al primer
  curso que las tiene y el panel avisa. Las preguntas oficiales del Icfes solo desde 10.°. La
  cabecera de la hoja dice «Preguntas según los DBA hasta N.°».
- **Respiración celular:** según los DBA, la respiración celular y la mitocondria son de **6.°**
  (DBA 6.4) y su comparación con la fotosíntesis, de **7.°** (DBA 7.3). Las etapas (glucólisis,
  Krebs, cadena, ATP sintasa, Mitchell) no están en ningún DBA: **10.°**. Las 12 preguntas nuevas
  y las abiertas llevan su `curso` a mano (por ejemplo el lactato en la carrera y la grasa que
  se pierde: 7.°; el modelo de la ATP sintasa: 10.°).
- **`MATRIZ_DBA.md` (nueva)** con la cobertura de cada DBA de biología; `CLAUDE.md` actualizado.
- `sw.js`: caché `bionom-v70` y `dba-bio.js` en `ASSETS`; `?v=` de `docente-app.js` (16) y
  `docente-datos.js` (25). El juego sigue con sus tres niveles (`nivel-bio.js`).

**Pruebas (Playwright).** Evaluación de La célula en 6.°, 7.°, 8.°, 10.° y 11.°: en 6.° salen las
de mitocondria y no las de levadura ni Krebs; desde 7.° la fermentación y el lactato; Krebs, ATP
sintasa y Mitchell solo desde 10.°. Genética y Sistemas en 6.° suben a 9.° y 8.° con aviso. Sin
errores de consola.

**Pendiente**
- **Falta la teoría del ancestro común** (DBA 9.6: distribución geográfica, fósiles, homologías,
  comparación de ADN): no hay página ni preguntas.
- El mapeo pregunta-curso es criterio de BioNom: conviene que el docente revise lo que le parezca
  fuera de grado y lo corrija en `dba-bio.js` (`BASE` y `CURSOS`) o con `curso` en la pregunta.
- Funciones vitales y Nutrición no tienen DBA propio: se ligaron a 7.° 3 y 8.° 4.
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.55 — 18 de noviembre de 2026 · Filtro de nivel en el panel docente y revisión de respiración celular

**Contexto.** Al revisar si había preguntas suficientes para evaluar en secundaria, se vio que el
panel docente no tenía filtro por grado (el juego sí): una evaluación para 6.° podía traer
preguntas de 10.°–11.° como Krebs o la ATP sintasa. El docente pidió empezar por el filtro y
revisar específicamente la respiración celular.

**Cambios**
- **`nivel-bio.js` (nuevo):** las reglas de nivel que estaban dentro de `juego.html`, ahora
  compartidas por el juego y el panel (`nivelDe`, `BIO_NIVEL.de`). Una pregunta puede traer
  `niv` escrito a mano. Nuevas palabras de profundización: FADH, gradiente de protones,
  quimiosmosis, fosforilación, aceptor final (más piruvato, ATP sintasa, crestas y NADH).
- **`docente.html` y `docente-app.js`:** selector «Nivel de los estudiantes» (Básico 6.°–7.°,
  Medio 8.°–9.°, Completo 10.°–11.°; Completo = todo, como antes). Filtra las preguntas Saber 11,
  las del Juego y las abiertas, en guías, talleres y evaluaciones; se recuerda en el equipo; la
  cabecera de la hoja dice «Nivel: …» si no es Completo; y un mensaje cuenta cuántas preguntas
  hay con ese nivel. Un tema con menos de 15 preguntas Saber en ese nivel sube al siguiente
  (en Básico: Genética, Evolución y Funciones) y el panel avisa. Las preguntas oficiales del
  Icfes (son de Saber 11) solo se usan desde Medio.
- **Respiración celular:** las 12 preguntas Saber nuevas llevan su nivel a mano, porque la
  explicación menciona Krebs o glucólisis y el cálculo automático subía de más preguntas
  generales (por ejemplo «¿de dónde viene el CO₂ que exhalas?», que es de 8.°–9.°) y dejaba en
  Básico las de Mitchell y el lactato. Quedó: Básico (masa de pan, semillas germinando); Medio
  (músculo sin oxígeno, CO₂ del pan, grasa que se pierde, glucosa con y sin oxígeno, lactato);
  Completo (matriz y Krebs, piruvato, veneno de la cadena, ATP sintasa, Mitchell). Las abiertas
  «Compara la respiración con oxígeno y la fermentación» (Medio) y «dónde ocurre cada etapa»
  (Completo) tienen nivel fijo.
- **`herramientas/generar-saber-juego.js`** pasa `niv` al juego; `saber-juego.js` regenerado y
  `juego.html` lo lee. Caché `bionom-v69`; `?v=` de `docente-app.js` (15), `docente-datos.js`
  (24) y `saber-juego.js` (5); `nivel-bio.js` en `ASSETS`.

**Pruebas (Playwright).** Evaluación de La célula con 30 Saber en cada nivel: en Básico no sale
ninguna pregunta de Krebs, ATP sintasa ni Mitchell; en Medio salen la fermentación, el lactato y
la glucosa con y sin oxígeno; en Completo sale todo. Sin errores de consola en el panel ni en el
juego.

**Pendiente**
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).
- El juego calcula el nivel sin el contexto de la pregunta y el panel sí lo incluye: puede haber
  alguna diferencia menor entre los dos.
- Las guías y lecturas de la sesión 2 no se filtran por nivel (solo las preguntas).
- Siguen pendientes las preguntas de indagación con tabla o gráfica (hoy 1 por tema).

---

## Versión 2.54 — 18 de noviembre de 2026 · Animación de la respiración celular y preguntas nuevas

**Contexto.** El docente preguntó qué había sobre respiración celular. La consulta mostró que
solo había texto en pasos (sección 09 de «La célula»), preguntas sueltas y 5 palabras del
ahorcado: sin figura de dónde ocurre cada etapa y sin preguntas Saber del tema. Pidió preparar
la animación y las preguntas.

**Cambios**
- **`respiracion-anim.js` (nuevo) y `celula.html`:** animación «La respiración celular, paso a
  paso» (tarjeta nueva en la sección 09, con botón de pantalla completa y marcada como
  Profundización 10.°–11.°). 12 pasos en 4 capítulos: glucólisis (citoplasma), ciclo de Krebs
  (matriz), cadena respiratoria con ATP sintasa (crestas) y sin oxígeno (fermentación láctica y
  alcohólica). Cada carbono de la glucosa es un punto gris que termina como CO₂; un contador
  muestra los ATP (2, 4 y luego 30 a 32). Estilos `rc-*` dentro de `celula.html`.
- **`docente-datos.js`:** 12 preguntas tipo Saber 11 de La célula (4 uso comprensivo, 4
  explicación, 4 indagación; una con tabla y una con gráfica) y 4 abiertas, todas con su
  explicación. La célula pasa a 61 Saber y 44 abiertas.
- **`banco.js`:** 16 preguntas nuevas del juego de La célula (12 de opción múltiple con
  opciones cortas y 4 de verdadero/falso), con 2 pistas y explicación. La célula: 72, de ellas
  64 cortas para los laberintos.
- **`ahorcado-datos.js`:** 6 palabras nuevas (glucólisis, piruvato, Krebs, crestas, NADH,
  lactato). La célula: 46.
- **`juego.html`:** `piruvato`, `atp sintasa`, `crestas` y `nadh` cuentan como nivel Completo
  (10.°–11.°).
- **`saber-juego.js`** regenerado (`node herramientas/generar-saber-juego.js`: 588 preguntas).
- **`CLAUDE.md`:** fila nueva para `respiracion-anim.js` en la tabla de arquitectura.
- `sw.js`: caché `bionom-v68` y el archivo nuevo en `ASSETS`; `?v=` subidos de `banco.js` (20),
  `ahorcado-datos.js` (17), `docente-datos.js` (23) y `saber-juego.js` (4).

**Pruebas.** Con Playwright (Chromium): sin errores de consola en `celula.html`, `juego.html` y
`docente.html`; los 12 pasos se dibujan sin valores inválidos; la animación se ve bien en el
celular en vertical (sin desbordar) y trae el botón de pantalla completa.

**Pendiente**
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).
- En el celular en vertical los rótulos de la animación quedan pequeños: conviene usar el botón
  «Pantalla completa» (gira a horizontal).
- No se agregó hoja de referencia de respiración celular ni se actualizó `MATRIZ_MEN.md`.
- En `banco.js` hay 4 preguntas repetidas de antes (ordenar fases de la mitosis y tres de
  reinos); no se tocaron.

---

## Versión 2.53 — 16 de noviembre de 2026 · Lo que faltaba de la auditoría de las hojas de referencia

**Contexto.** El docente pidió completar lo que quedó pendiente en la versión 2.52.

**Cambios**
- **Sistemas del cuerpo:** las figuras pasan de 4 a 2 por página para que se lean los rótulos
  (circulatorio y excretor); la hoja queda de **6 páginas** (nutrición; transporte y excreción;
  relación y coordinación; sostén y defensa; «¿qué sistemas trabajan cuando…?» y tejidos).
  `referencias.css` (v10).
- **Ecosistemas:** pirámide de energía dibujada bajo la regla del 10 %; los pisos térmicos
  indican que sus límites son aproximados y dependen de la fuente (IGAC).
- **Errores frecuentes:** caja nueva al final de la primera página de ocho hojas (niveles,
  célula, división celular, clasificación, sistemas, biomoléculas, código genético y
  ecosistemas; las de método, microscopio y Mendel ya la tenían).
- `sw.js`: caché `bionom-v67`.

**Pendiente.** Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.52 — 16 de noviembre de 2026 · Correcciones de las hojas de referencia tras la auditoría

**Contexto.** Un auditor independiente revisó las 11 hojas de referencia (¿sirven como
repaso para secundaria?) y señaló errores y vacíos. Se corrigió lo verificable.

**Cambios en `referencias.html`**
- **Clasificación:** la clave dicotómica ya no se contradice con su ejemplo (el champiñón
  entra por «pluricelular»; se quitó «y tiene tejidos»); nota sobre las algas pluricelulares
  (kelp, protistas) y sobre los virus; pared celular de las bacterias (peptidoglucano); el
  modelo de 6 reinos cita también a Cavalier-Smith (1998).
- **Código genético:** «GAG → GUG» en el sexto aminoácido de la proteína madura (sin la
  Met inicial) y nota sobre el sentido 3′→5′ del molde y 5′→3′ del ARNm.
- **División celular:** nombres de las fases de la meiosis I y II y una fila nueva en la
  tabla: qué se separa en la anafase (cromátidas en mitosis y meiosis II; homólogos en la
  anafase I).
- **Mendel:** recuadro «Errores frecuentes»; los grupos ABO dicen que hay tres alelos y se
  menciona el factor Rh.
- **Ecosistemas:** la cadena de ejemplo se presenta como «simplificada». **La célula:**
  lisosomas en plantas «pocos (la vacuola ayuda)».
- `sw.js`: caché `bionom-v66`.

**Pendiente (no se hizo)**
- Rótulos muy pequeños en las fotos de los sistemas del cuerpo (circulatorio, excretor).
- Pirámides de energía, límites de los pisos térmicos con fuente, caja «Errores frecuentes»
  en cada hoja y más detalle de errores/pruebas en otras hojas.
- Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---

## Versión 2.51 — 14 de noviembre de 2026 · Enlaces a las hojas de referencia también arriba de cada tema

**Contexto.** El docente pidió que cada sección enlace la guía de referencia que le
corresponde (lo había pedido antes en ChromaNom). En BioNom las 13 páginas de tema ya
tenían el recuadro «Hojas de referencia de este tema», pero solo al final de la página.

**Cambios**
- `bio.js`: el mismo recuadro se agrega también justo debajo del título de cada página
  de tema, con las mismas hojas (por ejemplo, Genética: genética mendeliana y código
  genético). El de abajo se conserva.
- `bio.css`: estilo del recuadro de arriba. `sw.js`: caché `bionom-v65`; `?v=29`
  en todas las páginas.

**Pendiente.** Sin pasos manuales (no se tocó `bionom-analytics.gs`).

---
## Versión 2.50 — 13 de noviembre de 2026 · Pantalla completa en los ciclos de la materia y otras simulaciones que faltaban

**Contexto.** El docente reportó que los ciclos de la materia (Ecosistemas)
no tenían la opción de pantalla completa.

**Causa.** La detección automática de `bio.js` solo buscaba simulaciones
dentro de recuadros (`.card`, `.lado`, `.cuerpo-wrap`). Los ciclos están en
pestañas sueltas, y había otras en el mismo caso.

**Cambios**
- `ecosistemas.html`: los ciclos (agua, carbono, nitrógeno) quedan en un
  contenedor con `data-pantalla`.
- También se agregó el botón a: Los cromosomas (División), La flor y El
  sistema reproductor humano (Reproducción), Más allá de Mendel y el
  experimento de Mendel (Genética), Lamarck vs. Darwin y Las evidencias de
  la evolución (Evolución), el experimento de Pasteur (Célula) y «De la
  célula al sistema» (Sistemas). Quedan **65 simulaciones** con el botón.
- `bio.js` (v28): la detección también reconoce los contenedores `.anat`,
  `.crom-fig` y `.jir`, los grupos de pestañas sueltos y los pasos animados
  que no están en un recuadro, para que las simulaciones nuevas no se
  escapen.
- `bio.css` (v28): en pantalla completa, los dibujos dentro de pestañas se
  ajustan a la altura de la pantalla (en el celular horizontal ya no se
  cortan abajo).
- `sw.js`: `CACHE` → `bionom-v64`.

**Pruebas.** Playwright: revisión de todas las páginas de temas sin
simulaciones sin botón; ciclos en pantalla completa en computador y en
celular horizontal; sin errores ni desbordes en el sitio.

**Pendiente.** Nada nuevo.

## Versión 2.49 — 13 de noviembre de 2026 · Diagramas libres de los sistemas del cuerpo en la hoja de referencia

**Contexto.** El docente pidió que en la hoja de referencia de Sistemas se
usaran imágenes libres de los sistemas, que se ven mejor que los dibujos del
sitio.

**Cambios**
- `img/fotos/` y `fotos-datos.js` (v9): ocho diagramas de Wikimedia Commons,
  casi todos con rótulos en español, cada uno con su cita APA:
  digestivo y esqueleto (Mariana Ruiz Villarreal, dominio público),
  respiratorio (obra derivada de LadyofHats, dominio público), circulatorio
  (Edoarado, CC0), excretor (J. March i Nogué, CC BY-SA 3.0; numerado, con su
  leyenda en español tomada de la descripción del archivo), nervioso
  (Medium69 y Jmarchn, CC BY-SA 4.0), endocrino (OpenStax modificado,
  CC BY-SA 3.0) y linfático (Ortisa, CC BY 3.0).
- `referencias.html`: la hoja «Sistemas del cuerpo humano» queda de **4
  páginas**: 1) tabla de sistemas; 2) digestivo, respiratorio, circulatorio
  y excretor; 3) nervioso, endocrino, óseo e inmune (cuatro por página para
  que los rótulos se lean impresos); 4) «¿qué sistemas trabajan cuando…?» y
  los cuatro tejidos en fotos más grandes. Ya no usa los dibujos de
  `cuerpo.js` (la página `sistemas.html` sigue igual).
- `referencias.css` (v9) y `referencias.js` (v5, ajuste que puede achicar
  hasta 50 %); `sw.js`: `CACHE` → `bionom-v62`.

**Pruebas.** Playwright: las 4 páginas caben sin tapar el pie, las 8 imágenes
cargan con su cita; sin errores ni desbordes en el sitio.

**Pendiente.** Si el docente quiere estos diagramas también en la página
`sistemas.html`, se pueden agregar.

**Corrección posterior (misma versión).** El docente confirmó que la hoja puede quedar de 4 páginas si se ve bien y la información es correcta. Se verificó la leyenda del diagrama excretor contra la imagen: el número 1 es el corchete que agrupa las partes 2 a 6 (sistema urinario); la leyenda se aclaró así.

## Versión 2.48 — 13 de noviembre de 2026 · Imágenes en las demás hojas de referencia

**Contexto.** El docente pidió revisar en cuáles de las demás hojas de
referencia hacían falta imágenes o dibujos y dejarlas de dos páginas.
Se revisaron las 8 restantes y en todas una página de imágenes ayuda (son
temas muy visuales o de procedimiento), así que las 11 quedan de 2 páginas.

**Cambios (`referencias.html`, página 2 de cada hoja)**
- **Niveles de organización:** la escalera de los 13 niveles con un ejemplo
  real en cada uno (átomo y molécula dibujados; mitocondria, glóbulo rojo,
  músculo cardíaco, corazón, sistema circulatorio, guacamaya, jaguares,
  parque, humedal, páramo y la Tierra en foto).
- **Método científico:** 10 materiales de laboratorio dibujados con su uso,
  y un ejemplo completo de tabla y gráfica de líneas (fríjol con luz y en
  oscuridad) con lista para revisar la gráfica y su interpretación.
- **Clasificación:** foto de un representante de cada grupo, marcando dónde
  queda en los modelos de 5, 6 y 7 reinos, y clave dicotómica con ejemplo.
- **Sistemas del cuerpo:** los 8 sistemas en el cuerpo (dibujos de
  `cuerpo.js`, los mismos de `sistemas.html`), tabla «¿qué sistemas trabajan
  cuando…?» y fotos de los cuatro tejidos.
- **Biomoléculas:** esquema de monómeros a polímeros de las cuatro
  biomoléculas, tabla de colores de las pruebas de laboratorio y el plato
  saludable dibujado.
- **Genética mendeliana:** los 7 rasgos de la arveja, retrato de Mendel,
  cuadro de Punnett dihíbrido coloreado (9:3:3:1) y símbolos de una
  genealogía con el ejemplo del albinismo.
- **Código genético:** estructura del ADN rotulada, nucleótido, tabla ADN y
  ARN, y dibujo de la traducción en el ribosoma.
- **Ecosistemas:** red trófica de los Llanos, ciclo del agua y ocho fotos de
  ecosistemas de Colombia.
- `referencias.js` (v4) dibuja el cuerpo por sistemas con `cuerpo.js`;
  `referencias.css` (v7) con los estilos nuevos. Todas las fotos llevan su
  cita APA.
- `sw.js`: `CACHE` → `bionom-v61`.

**Pruebas.** Playwright: las 22 páginas caben sin tapar el pie, todas las
fotos cargan con su cita, cada página revisada en imagen; tres hojas
marcadas dan un PDF de 6 páginas; sin errores ni desbordes en el sitio.

**Pendiente.** Nada nuevo.

## Versión 2.47 — 13 de noviembre de 2026 · Imágenes en las hojas de célula, microscopio y división celular

**Contexto.** El docente consideró que a las hojas de referencia de La
célula, El microscopio y División celular les faltaban imágenes, y autorizó
que esas hojas queden de dos páginas.

**Cambios**
- `referencias.html`: página 2 en esas tres hojas, con dibujos nuevos
  rotulados (pensados para imprimir; los del sitio son interactivos y solo
  muestran el nombre al tocar) y micrografías reales de `img/fotos`, cada
  una con su cita APA:
  - **El microscopio:** microscopio con 14 partes rotuladas, cómo preparar
    láminas (cebolla, mejilla, Elodea), cómo dibujar lo observado y seis
    fotos de muestras (cebolla con lugol, mejilla con azul de metileno,
    Elodea, bacterias del yogur, frotis de sangre y el corcho de Hooke, 1665).
  - **La célula:** célula animal y célula vegetal rotuladas, cuatro fotos al
    microscopio óptico (cebolla, mejilla, Elodea, *E. coli*) y cuatro
    organelos al microscopio electrónico (núcleo, mitocondrias, cloroplasto,
    aparato de Golgi).
  - **División celular:** las seis fases de la mitosis dibujadas (2n = 4),
    un cromosoma rotulado, un esquema de la meiosis (2n → 2 células n → 4
    células n), cuatro fotos de mitosis en raíz de cebolla y meiosis en el
    polen de lirio, y cómo reconocer cada fase en la foto.
- `referencias.js` (v3): las hojas pueden tener varias páginas
  (`<article class="hoja" data-hoja="id" data-pag="2">`). Se ven, se
  escogen en el menú y se descargan juntas; el encabezado dice «página 1 de
  2»; el menú y las tarjetas avisan «(2 páginas)». Pone la cita APA de cada
  foto (`FOTO_APA`). El ajuste automático también puede achicar un poco una
  página con muchas figuras.
- `referencias.css` (v4): estilos de figuras y fotos; el menú selector ya no
  se sale de la pantalla en celulares angostos (390 px).
- `sw.js`: `CACHE` → `bionom-v60`.

**Pruebas.** Playwright: las 14 páginas caben sin tapar el pie; todas las
fotos cargan y tienen cita; «La célula» da un PDF de 2 páginas y «El código
genético», de 1; sin errores ni desbordes en las 17 páginas.

**Pendiente.** Nada nuevo.

## Versión 2.46 — 13 de noviembre de 2026 · Menú selector en las hojas de referencia

**Contexto.** El docente pidió un menú selector para escoger cuál de las
hojas de referencia se va a descargar o imprimir.

**Cambios**
- `referencias.html`, `referencias.css`, `referencias.js` (v2): recuadro
  selector arriba de la lista:
  - **Una hoja:** menú desplegable con las 11 hojas y botones «Ver» y
    «Descargar o imprimir».
  - **Varias hojas en un solo PDF:** casillas para marcar las que se
    quieran, con «Marcar todas», «Quitar todas» y «Descargar o imprimir las
    marcadas (N)». Reemplaza el botón de descargar todas.
  - Las tarjetas siguen debajo («O escoge desde las tarjetas»).
  - El enlace `referencias.html?hoja=id` deja esa hoja escogida en el menú.
- `sw.js`: `CACHE` → `bionom-v59`.

**Pruebas.** Playwright: el menú abre la hoja escogida; una hoja da un PDF
de 1 página y tres hojas marcadas, uno de 3 páginas, sin página en blanco
al final.

**Pendiente.** Nada nuevo.

## Versión 2.45 — 13 de noviembre de 2026 · Hojas de referencia para descargar en PDF

**Contexto.** El docente pidió, como en IonNom (guía en PDF) y ChromaNom
(página «Referencia»), hojas de referencia descargables, con logo y marca de
agua, que sirvan de resumen básico para consultar en cualquier momento y
para mejorar los procesos de los estudiantes. Como mínimo, la tabla del
código genético.

**Cambios**
- `referencias.html`, `referencias.css`, `referencias.js` (nuevos): página
  «Hojas de referencia» con 11 hojas de una página carta:
  1. Niveles de organización de la vida (del átomo a la biosfera).
  2. Método científico e informe de laboratorio (hipótesis «si…, entonces…,
     porque…», variables, tablas y gráficas, partes del informe, seguridad).
  3. El microscopio óptico (partes, aumento total, campo, cómo medir,
     pasos para enfocar, tinciones).
  4. La célula (teoría celular, procariota/eucariota, organelos animal y
     vegetal, cómo distinguirlas al microscopio, transporte, fotosíntesis y
     respiración con 30 a 32 ATP).
  5. División celular (ciclo, fases de la mitosis, meiosis, tabla
     comparativa).
  6. Clasificación (categorías con el ser humano y la guacamaya bandera,
     nombre científico, tres dominios, modelos de 5, 6 y 7 reinos tal como
     en `reinos.html`, tabla de grupos con ejemplos de Colombia).
  7. Sistemas del cuerpo humano (órganos, función, con qué trabajan,
     homeostasis, hábitos).
  8. Biomoléculas y nutrición (monómeros, funciones, alimentos, pruebas de
     laboratorio: lugol, Benedict, Biuret, Sudán III; kcal por gramo, IMC,
     plato saludable del ICBF).
  9. Genética mendeliana (vocabulario, leyes, Punnett paso a paso,
     proporciones, grupos ABO, herencia ligada al X).
  10. **El código genético** (tabla de 64 codones con colores, cómo leerla,
      pares de bases, ejemplo resuelto ADN → ARNm → ARNt → proteína, anemia
      falciforme, propiedades del código y los 20 aminoácidos).
  11. Ecosistemas (componentes, niveles tróficos, regla del 10 %,
      relaciones entre especies, ciclos, pisos térmicos de Colombia).
  Cada hoja lleva el logo de BioNom, la marca de agua y el pie con la
  licencia. El contenido se agranda solo hasta llenar la página sin tapar
  el pie (probado: las 11 salen en una sola página en PDF). Botones «Ver»
  (visor en pantalla, también en el celular), «Descargar PDF» (cuadro de
  imprimir con solo esa hoja; el PDF toma el nombre de la hoja) y
  «Descargar todas en un solo PDF». Enlace directo `referencias.html?hoja=codigo`.
- `bio.js` y `bio.css` (v27): «📋 Referencia» en el menú y, al final de cada
  página de tema, el recuadro «Hojas de referencia de este tema» con sus
  hojas.
- `genetica.html`: botón «Descargar esta tabla (hoja de referencia en PDF)»
  debajo de la tabla del código genético.
- `sw.js`: las tres páginas nuevas y `icons/logo.png` en la caché; `CACHE`
  → `bionom-v58`.
- `README.md` y `CLAUDE.md`: la página nueva documentada.

**Pruebas.** Playwright: las 11 hojas en PDF de una página, revisadas en
imagen; lista, visor y enlace directo en celular; sin errores en las 17
páginas.

**Pendiente.** Nada nuevo.

## Versión 2.44 — 13 de noviembre de 2026 · La pantalla completa ya queda en horizontal

**Contexto.** El docente reportó que al activar la pantalla completa en el
celular la pantalla giraba a horizontal e inmediatamente volvía a vertical,
aunque se girara el teléfono.

**Causa (reproducida con Playwright).** Dos problemas juntos:
1. Cada una de las simulaciones de la página escuchaba el aviso «cambió la
   pantalla completa». Las que no estaban activas creían que se había salido
   y soltaban el giro (`screen.orientation.unlock()`) justo después de que la
   activa lo pedía: se registraban un «lock» y cuatro «unlock» seguidos.
2. `manifest.json` tenía `"orientation": "portrait-primary"`, que obliga a la
   app instalada a quedarse en vertical; al soltar el giro volvía a vertical
   y no hacía caso al girar el teléfono.

**Cambios**
- `bio.js` (v26): cada simulación recuerda si ella estaba en pantalla
  completa y solo suelta el giro cuando ella misma sale. Ahora queda un solo
  «lock» al entrar y un solo «unlock» al salir.
- `manifest.json`: `"orientation": "any"`, para que la app instalada siga el
  giro del teléfono.
- `sw.js`: `CACHE` → `bionom-v57`.

**Paso manual.** La app instalada actualiza su `manifest.json` por su cuenta
(Chrome lo revisa cada cierto tiempo, puede tardar hasta un día). Si sigue
sin girar después de actualizar, desinstalar la app y volver a instalarla.

**Pendiente.** Nada nuevo.

## Versión 2.43 — 13 de noviembre de 2026 · Genética: sin explicaciones repetidas sobre el ARN

**Contexto.** Quedaban dos animaciones pequeñas en la sección 9 («El ARN y
la copia del ADN») que repetían lo que ahora explica la animación grande de
la sección 10. El docente pidió decidir lo más pedagógico.

**Decisión (principios de Mayer).** Coherencia y redundancia: no explicar
lo mismo dos veces en secciones vecinas. Preentrenamiento: la sección 9 se
queda con los conceptos (los tres tipos de ARN) que preparan la animación.
Práctica de recuperación: las preguntas van justo después de ver el proceso.

**Cambios**
- `genetica.html`:
  - Sección 9 renombrada «Los tres tipos de ARN» (menú: «Tipos de ARN»).
    Conserva las tres tarjetas, agrega un puente hacia la sección 10 y una
    pregunta nueva: «¿Qué tipo de ARN lleva los aminoácidos hasta el
    ribosoma?», con la explicación de cada error.
  - Se quitaron las animaciones «El trabajo del ARN mensajero» y «¿Cómo se
    copia el ADN?», con su código.
  - Sus dos preguntas («¿Por qué la célula necesita el ARN mensajero…?» y
    «¿Qué ARN participa en la replicación?») pasaron a quedar justo después
    de la animación «Del gen a la proteína, paso a paso».
- `dogma-anim.js` (v2): los pasos de replicación y el de procesamiento del
  ARNm muestran la marca «Profundización 10.°–11.°», como estaban antes.
- `README.md`: descripción de Genética actualizada.
- `sw.js`: `CACHE` → `bionom-v56`.

**Pruebas.** Playwright: sin errores en las 16 páginas; Genética queda con 7
preguntas de chequeo.

**Pendiente.** Nada nuevo.

## Versión 2.42 — 13 de noviembre de 2026 · Del gen a la proteína, paso a paso (replicación, transcripción y traducción)

**Contexto.** El docente pidió quitar el traductor de letras de «Del gen a la
proteína» y dejar una sola animación, del nivel de la del ribosoma, con la
explicación completa paso a paso de replicación, transcripción y traducción.
Mostró además el esquema del NHGRI de la transcripción (núcleo, ARN
polimerasa, procesamiento del ARNm y salida por el poro nuclear). También
pidió mejorar la tabla del código genético, que se veía mal.

**Cambios**
- `dogma-anim.js` (nuevo, reemplaza a `ribosoma-anim.js`): una sola
  animación de 16 pasos en tres capítulos, con la misma secuencia (inicio de
  la beta-globina, con un intrón corto simplificado):
  - Replicación (4): el ADN y sus pares A–T y C–G; la helicasa abre;
    primasa y ADN polimerasa copian (cadenas nuevas en verde); dos
    moléculas iguales (semiconservativa).
  - Transcripción (5): la ARN polimerasa llega al gen; copia la cadena molde
    abriendo una burbuja (dice «frente a A pone U»); se suelta el pre-ARNm
    con su intrón; procesamiento (se corta el intrón, capuchón y cola
    poli-A); el ARNm sale por el poro nuclear al citoplasma.
  - Traducción (7): se arma el ribosoma en AUG con el ARNt de metionina;
    llega el segundo ARNt; enlace peptídico; avanza un codón; se repite;
    codón de parada y factor de liberación; la proteína se pliega.
  Botones Reproducir todo/Pausa, Anterior, Siguiente paso, Desde el
  inicio, botones por capítulo y puntos para saltar a cualquier paso, con
  título y explicación de cada uno. Solo se mueve cuando está a la vista y
  respeta «reducir movimiento».
- `genetica.html`: se quitaron el traductor viejo (filas de letras y su
  código) y la tarjeta «La traducción de cerca»; queda la tarjeta nueva con
  pantalla completa (en el celular horizontal, botones y texto al lado del
  dibujo) y el crédito al NHGRI. Las funciones que usa Mutaciones se
  conservan.
- Tabla del código genético rehecha: 1.ª base a la izquierda, 2.ª arriba y
  3.ª a la derecha, cada una con su color; aminoácidos en etiquetas de
  color con el nombre completo al pasar el dedo; «Parada» en gris; AUG
  marcado como inicio; guía de lectura con un ejemplo.
- `sw.js`: `dogma-anim.js` en la caché en lugar de `ribosoma-anim.js`;
  `CACHE` → `bionom-v55`.

**Pruebas.** Playwright: los 16 pasos revisados uno por uno en imagen,
reproducción automática, botón Siguiente, pantalla completa en computador
y en celular horizontal, Mutaciones sigue funcionando y sin errores en las
16 páginas.

**Pendiente.** La sección «ARN y replicación» conserva sus dos animaciones
pequeñas (pedidas antes por una docente); si el docente prefiere, se pueden
quitar ahora que esta animación cubre todo.

## Versión 2.41 — 13 de noviembre de 2026 · La traducción de cerca: ribosoma y ARN de transferencia

**Contexto.** El docente mostró el esquema de traducción del National Human
Genome Research Institute (NHGRI): ribosoma sobre el ARNm, dos ARNt a la vez,
la cadena que pasa de uno a otro y el ARNt vacío que sale. La animación que
había mostraba un solo ARNt a la vez. Pidió además que tuviera pantalla
completa.

**Cambios**
- `ribosoma-anim.js` (nuevo): animación propia inspirada en el esquema del
  NHGRI, con la misma secuencia del traductor (AUG GUG CAU CUG…). En cada
  codón: llega el ARNt al sitio A con su anticodón y su aminoácido; enlace
  peptídico (la cadena pasa al ARNt del sitio A); el ribosoma avanza un codón y
  el ARNt vacío sale. Al final, en UAA, entra el factor de liberación, se
  suelta la proteína y el ribosoma se separa. Botones Reproducir/Pausa,
  Siguiente codón y Reiniciar, con un texto que explica cada momento. Solo se
  mueve cuando está a la vista, respeta «reducir movimiento» y en pantallas
  angostas acerca la vista al ribosoma.
- `genetica.html`: tarjeta nueva «La traducción de cerca» en «Del gen a la
  proteína», con crédito al NHGRI (Talking Glossary, *Translation*) y botón de
  pantalla completa. En pantalla completa se oculta el párrafo de
  introducción y, en el celular horizontal, el texto y los botones quedan al
  lado del dibujo.
- `bio.css` (v26): en el modo de respaldo (iPhone) la barra del sitio, el
  índice, la barra inferior y el recuadro flotante ya no tapan la simulación.
- `sw.js`: `ribosoma-anim.js` agregado a la caché; `CACHE` → `bionom-v54`.

**Pruebas.** Playwright en computador, en celular vertical y en celular
horizontal, con la pantalla completa real y con la de respaldo: sin errores ni
desbordes.

**Pendiente.** Nada nuevo.

## Versión 2.40 — 13 de noviembre de 2026 · El ARN de transferencia en el traductor «Del gen a la proteína»

**Contexto.** El docente preguntó si ya estaba el ARN de transferencia en la
pestaña «Traducción (ribosoma)» de Genética. Solo aparecía en la animación por
pasos y en una tarjeta: en el traductor interactivo no se veía.

**Cambios**
- `genetica.html`: fila nueva «ARN de transferencia (anticodón y el
  aminoácido que trae)». En cada paso de la traducción llega, debajo de su
  codón, el ARNt con su anticodón complementario (UAC frente a AUG…) y su
  aminoácido encima; los ya usados quedan tenues. En el codón de parada dice
  «Parada: no entra ARNt». En la transcripción, la fila explica qué hará el
  ARNt.
- El codón resaltado del ARNm ahora es el mismo que se acaba de leer (antes iba
  un paso adelante del texto), y el texto nombra el anticodón.
- `sw.js`: `CACHE` → `bionom-v53`.

**Pruebas.** Playwright en computador y celular: sin errores ni desbordes.

**Pendiente.** Nada nuevo.

## Versión 2.39 — 13 de noviembre de 2026 · Explicaciones propias en las preguntas con datos

**Contexto.** El docente pidió explicaciones propias para las preguntas tipo Saber del juego.

**Cambios.** Las 12 preguntas con tabla o gráfica tienen su propia explicación (campo `exp` en `docente-datos.js`): leen los datos, hacen la cuenta y explican por qué se descarta cada idea equivocada. El generador y `juego.html` las usan cuando existen. `bionom-v52`.

**Pendiente.** Las demás (unas 560) siguen con la explicación general; se escribirán por tema.

---
## Versión 2.38 — 13 de noviembre de 2026 · Pantalla completa en todas las simulaciones

**Contexto.** El docente pidió poder ver en pantalla completa la simulación de
las polillas de Evolución y luego, en general, «cualquier experimento o
simulación», para verla bien en el celular y en el video beam.

**Cambios**
- `bio.js` (v25): nuevo componente de pantalla completa. Busca solo las
  simulaciones de las páginas de temas (dibujos interactivos, gráficas,
  deslizadores, animaciones por pasos) y les pone arriba el botón
  «⛶ Pantalla completa» / «✕ Salir de pantalla completa». Quedan **58
  simulaciones** con botón en las 12 páginas de temas (la portada, el juego, el
  panel docente y el laboratorio de microscopía no lo llevan: ya ocupan toda la
  pantalla). En Android gira el celular a horizontal; en vertical recuerda
  «Gira el celular para verla más grande». En iPhone, que no permite pantalla
  completa en una página, usa un modo de respaldo que llena la pantalla y se
  cierra con el botón o con Esc.
- `bio.css` (v25): en pantalla completa la figura crece sin salirse de la
  pantalla, la figura y su explicación quedan lado a lado en horizontal, y se
  esconden el control de tamaño de letra y el botón de narración para que no
  tapen la simulación.
- Marcadas a mano las que la detección no encontraba: el cuerpo por dentro
  (Sistemas), el mapa de regiones naturales, el cuadro de Punnett, «Del gen a
  la proteína», las mutaciones y la huella de carbono.
- `evolucion.html`: en pantalla completa el bosque de las polillas se agranda.
- `sw.js`: `CACHE` → `bionom-v51` (aviso «Nueva versión disponible»).
- `CLAUDE.md`: regla nueva: toda simulación nueva debe tener el botón.

**Pruebas.** Playwright en computador (1366×768), iPhone vertical y
horizontal: abrir y salir en 7 páginas, sin errores ni desbordes en las 16
páginas.

**Pendiente.** Nada nuevo. Sigue pendiente lo de versiones anteriores
(redesplegar `bionom-analytics.gs` y correr `recalcularAhora()`).

## Versión 2.37 — 13 de noviembre de 2026 · Preguntas de indagación con tablas y gráficas

**Contexto.** El docente pidió seguir con las preguntas de indagación que traen sus datos en una tabla o una gráfica, como la prueba Saber 11, también en el juego.

**Cambios.**
- **`saber-icfes.js`:** nuevo dibujo de **gráficas** (líneas o barras, una o dos series) en SVG. Una pregunta con `tabla` o `graf` se dibuja sola en la evaluación y en el juego.
- **`docente-datos.js`:** 12 preguntas nuevas, una por tema, con sus datos: razón superficie ÷ volumen de las células, ADN en el ciclo celular (gráfica), presas y depredadores (gráfica), cruce de arvejas, polillas y selección natural, frecuencia cardíaca (gráfica), azúcar en bebidas, reinos, temperatura basal (gráfica), glucosa en sangre (gráfica), temperatura según la altitud y CO₂ atmosférico (gráfica de barras).
- **`juego.html`, `saber-juego.js`:** el generador las pasa al juego, que las muestra sobre la pregunta.
- **Versión:** `bionom-v50` y `?v` de los archivos cambiados. `CLAUDE.md`: se documentan `tabla` y `graf`.

**Verificación.** Con Playwright: evaluación y juego muestran bien las tablas y gráficas, sin errores.

---

## Versión 2.36 — 13 de noviembre de 2026 · Las preguntas tipo Saber también entran al juego

**Contexto.** El docente pidió que las preguntas tipo Saber 11 (con situación, tabla o figura) también salgan en el **juego**, en el tema que les corresponde.

**Cambios.**
- **`saber-juego.js` (nuevo)** y **`herramientas/generar-saber-juego.js` (nuevo):** el generador pasa las preguntas Saber de `docente-datos.js` que aún no están en el juego a un archivo compacto (565 preguntas). Si cambian las preguntas del panel docente, hay que volver a correr `node herramientas/generar-saber-juego.js`.
- **`juego.html`:** esas preguntas se suman a `BANCO_BIO` en su tema (cada tema pasó de unas 90 a unas 140 de opción múltiple), con la situación arriba y el crédito del Icfes en las oficiales. Respetan el nivel (Básico, Medio, Completo).
- **`sw.js`:** `saber-juego.js` en la lista.

**Verificación.** Con Playwright: partida de prueba completa y sin errores.

**Pendiente.** Las explicaciones y pistas del juego para estas preguntas son generales por competencia; falta escribir explicaciones propias.

---

## Versión 2.35 — 13 de noviembre de 2026 · Fotos y animación en Evolución

**Contexto.** El docente envió capturas de Evolución y señaló que faltaban
imágenes, animaciones o fotos reales en tres partes: hitos de la línea del
tiempo que mostraban solo un emoji, la simulación de Miller y Urey (solo un
número y un texto) y los pinzones de Darwin (solo texto).

**Cambios en `evolucion.html`.**
- **Línea del tiempo, fotos con cita APA:**
  - Fijismo: retrato de Linneo;
  - Teoría sintética: mosaico de Dobzhansky con su frase «Nada en biología
    tiene sentido si no es a la luz de la evolución»;
  - 1953: Rosalind Franklin en su microscopio;
  - Proyecto Genoma Humano: el cariotipo humano (`d_cario`, ya existente);
  - CRISPR: Charpentier y Doudna.
- **Pinzones de Darwin:** fotos reales (iNaturalist, Galápagos) de cada tipo
  de pico antes del clasificador: pinzón terrestre mediano (semillas), pinzón
  cantor (insectos), pinzón de los cactus sobre una flor de cactus y pinzón
  carpintero (herramienta).
- **Miller y Urey:** animación SVG del aparato:
  - el matraz hierve y las partículas circulan (vapor, gases y aminoácidos);
  - saltan chispas en la esfera;
  - el agua cambia de color con los días (transparente → rosada → café);
  - los aminoácidos se acumulan en la trampa.
  Solo se anima cuando está a la vista; con «reducir movimiento» se dibuja
  quieta.
- `fotos-datos.js`: 8 fotos nuevas.

**Pruebas.** Con Playwright en Pixel 7: las 5 fotos de la línea del tiempo y
las 4 de los pinzones cargan con su cita; la animación cambia con el control;
las 16 páginas sin errores ni desbordes.

**Versiones.** `fotos-datos.js?v=8`, `sw.js` → `bionom-v49`.

---

## Versión 2.34 — 12 de noviembre de 2026 · Más indagación en las preguntas tipo Saber

**Contexto.** El docente pidió continuar con lo que había quedado pendiente de la revisión con el modelo basado en evidencias del Icfes: subir la proporción de preguntas de **indagación** (la competencia con más preguntas en la prueba Saber 11 y la más débil en los tres sitios) y, en IonNom, darle **contexto** a las preguntas tipo Saber que no lo tenían.

**Cambios.**
- **`docente-datos.js`:** 58 preguntas nuevas de indagación, para que **cada tema tenga al menos 8** (antes entre 2 y 4, salvo Evolución). Piden analizar datos (ósmosis, frecuencia cardíaca, glucosa, germinación, aves en cafetales con sombra, material particulado en Bogotá), diseñar experimentos con variables controladas, evaluar predicciones y reconocer cómo se construyó un conocimiento (Hooke, Harvey, Redi, Lind, Griffith, Mutis, Keeling). Opciones del mismo largo y forma.
- **Resultado:** indagación pasa de 7 % a **16 %** de las 582 preguntas tipo Saber. Ninguna tiene la correcta delatada por su largo.
- **Versión de la app:** `sw.js` → `bionom-v48` y `docente-datos.js?v=20`.

**Verificación (Playwright).** La clave sigue coincidiendo con el examen (9 combinaciones de temas y códigos); el juego, incluidas las preguntas oficiales del Icfes con los niveles, carga sin errores.

**Pendiente.** Ninguno de esta revisión.

---

## Versión 2.33 — 12 de noviembre de 2026 · Doble columna sin huecos y distractores al estilo del Icfes

**Contexto.** El docente pidió dos cosas: (1) que las evaluaciones impresas no dejen columnas en blanco y aprovechen la doble columna aunque algunas preguntas sean largas por sus tablas, figuras o contexto; y (2) revisar los bancos de preguntas tipo Saber y los del juego con el modelo basado en evidencias del Icfes, inspirado en el cuadernillo de 2026, y hacer los ajustes necesarios.

**Cambios.**
- **`saber-icfes.js` (el mismo archivo en los tres sitios): nuevo acomodador de doble columna** (`colocar`). Antes las preguntas iban en columnas CSS «balanceadas» (ChromaNom, BioNom) o en filas de a dos (IonNom), y una pregunta larga dejaba la otra columna vacía. Ahora:
  - hay dos columnas reales que se llenan en orden: primero la izquierda hasta abajo y luego la derecha;
  - si una pregunta no cabe en el hueco que queda, se adelanta una de las siguientes (hasta 6 más allá) que sí quepa, y al final se **renumeran** todas en el orden en que quedaron;
  - la clave, la matriz de competencias y la hoja de respuestas usan ese mismo orden final (verificado: el número de cada pregunta coincide en examen, clave y matriz);
  - una pregunta con figura que no cabe por poco reduce su figura (hasta el 60 %);
  - una pregunta muy alta (tabla ancha o figura grande) se prueba a todo el ancho, donde ocupa menos alto;
  - al terminar las preguntas, las dos columnas quedan parejas, y si sobra una sola pregunta va a todo el ancho;
  - las tablas del cuadernillo se ajustan al ancho de la columna;
  - la matriz de competencias se parte en tablas de 8 filas para que no se salga de la hoja.
- **`docente-app.js`:** la hoja del estudiante se acomoda con el acomodador y se renumera; la clave y su matriz se arman con ese mismo orden (probado con 9 combinaciones de temas y códigos: coinciden siempre).
- **Revisión de los bancos con el modelo del Icfes.** El defecto más grave que se encontró fue que en muchas preguntas la opción correcta era la más larga y detallada, y las incorrectas eran cortas y obviamente falsas («No pasa nada», «Producen nieve»). Así el estudiante acierta por descarte sin usar la competencia. Las preguntas del Icfes tienen opciones del mismo largo y estructura, y cada distractor representa un error típico de razonamiento. Se reescribieron **los distractores de 595 preguntas** (no se tocó la correcta ni el enunciado) para que sean del mismo largo, tengan la misma forma («Sí, porque…/No, porque…», «Porque…») y sean errores plausibles:

| | Saber: correcta delatada por su largo (antes → ahora) | Juego (antes → ahora) |
|---|---|---|
| BioNom | 242 → 0 | 94 → 0 |
| ChromaNom | 96 → 0 | 53 → 0 |
| IonNom | 63 → 0 (más 6 que vienen del juego) | 41 → 0 |

  Se midió con la regla: la correcta es la más larga, mide más de 1,6 veces el promedio de las otras y les saca más de 15 caracteres. El cambio se aplicó directamente en los archivos de datos, buscando cada pregunta por su contexto y su enunciado.
- **`docente-datos.js`** (242 preguntas tipo Saber, incluidas las 24 de indagación de la versión 2.28, que tenían el mismo defecto) y **`banco.js`** (94 preguntas del juego). Los laberintos conservan al menos 40 preguntas cortas por tema.
- **Versión de la app:** `sw.js` → `bionom-v47` y `?v=` de `banco.js`, `docente-datos.js`, `docente-app.js` y `saber-icfes.js`.

**Verificación (Playwright).** Evaluación de Célula, Reinos, Genética y Ecosistemas con 16 preguntas: 4 hojas de preguntas llenas, sin columnas vacías; la clave coincide con el examen; el juego y el panel docente cargan sin errores. También se probó el juego con los niveles nuevos de la versión 2.31: las preguntas oficiales del Icfes reciben su nivel y salen con su contexto, figura y crédito.

**Pendiente.**
- La indagación sigue baja (7 % de las preguntas tipo Saber frente a cerca del 38 % en la prueba real).

---

## Versión 2.32 — 12 de noviembre de 2026 · En el juego manda el tema; el nivel ajusta la dificultad

**Contexto.** El docente pidió que el juego deje escoger el tema que se esté
trabajando en el momento, sin importar el nivel. En la 2.31, el nivel Básico
desactivaba Genética y Funciones vitales.

**Cambios en `juego.html`.**
- Todos los temas se pueden escoger siempre, en cualquier nivel.
- Si un tema tiene menos de 8 preguntas del nivel escogido, se usan las del
  nivel siguiente que alcance. El botón lo indica («56 preguntas · nivel
  Medio») y aparece el aviso «Genética se trabaja sobre todo desde 8.° y 9.°:
  se usan sus preguntas de nivel Medio». Vale también para crucigrama, sopa y
  ahorcado.
- «Todos los temas» reúne solo los temas propios de ese nivel. En Básico no
  salen Genética ni Funciones vitales, comprobado en 25 partidas.
- Enlace con tema y nivel: `juego.html?nivel=basico&tema=genetica`.
- `docente.html`: el recorrido por grado explica ese enlace y la lista de
  temas.

**Pruebas.** Con Playwright en Pixel 7: Genética en Básico (con su aviso), el
enlace con tema y nivel, ahorcado de Genética en Básico, y «Todos los temas»
en Básico, sin errores.

**Versiones.** `sw.js` → `bionom-v46`.

---

## Versión 2.31 — 12 de noviembre de 2026 · Niveles en el juego y pendientes de la auditoría de secuencia

**Contexto.** El docente pidió seguir con los pendientes de la auditoría de
secuencia. Canceló el selector de grado de las páginas (no se publicó) y pidió,
en su lugar, que el **juego** tenga niveles: Básico (6.°–7.°), Medio (8.°–9.°)
y Completo (10.°–11.°).

**1. Niveles en el juego (`juego.html`).**
- Paso nuevo «1 · Escoge tu nivel», con 🌱 Básico, 🌿 Medio y 🌳 Completo.
  Queda guardado en el equipo (`bionom_nivel_juego`) y se puede fijar con un
  enlace: `juego.html?nivel=basico|medio|completo`.
- Cada pregunta y palabra recibe su nivel mínimo, según los Estándares del
  MEN:
  - **Completo:** la profundización (éter y éster, potencial de acción,
    cebador, Okazaki, Krebs, selección estabilizadora y disruptiva, deriva,
    Poiseuille, termodinámica, PCR…);
  - **Medio:** genética, evolución, reproducción y funciones comparadas
    (salvo lo de 6.°–7.° que tienen: universo, extinciones, eras, pubertad,
    flor, reproducción asexual), y en los demás temas alelos, meiosis,
    arqueas, dominios y hormonas;
  - **Básico:** lo demás.
- Los temas con menos de 8 preguntas en el nivel escogido quedan desactivados
  («Desde el nivel Medio»): en Básico, Funciones vitales y Genética.
  Preguntas disponibles: unas 456 en Básico, 675 en Medio y 691 en Completo.
- El Modo Estudiante envía `nivel_juego`. `bionom-analytics.gs` lo guarda en
  la columna nueva «Nivel del juego» de Registro; las hojas que ya existían
  reciben el encabezado sin perder datos.

**2. Pendientes de la auditoría de secuencia.**
- **Recorrido sugerido por grado** (`docente.html`, recuadro desplegable
  arriba de las pestañas): qué módulos y secciones trabajar en 6.°, 7.°, 8.°,
  9.° y en la profundización de 10.°–11.°, con el nivel del juego de cada
  grado y sus enlaces.
- **Bomba de sodio y potasio** (B6): en `celula.html` quedó la idea para 6.°
  (gasta energía para mover sustancias cuesta arriba); el dato de las neuronas
  pasó a `sistemas.html`, en la sección de la neurona.
- **`MATRIZ_MEN.md`** (B7): tabla de grado sugerido y nivel del juego.
- **Laboratorio de microscopía** (`microlab.js`):
  - los retos cumplidos, la tabla de observaciones y las láminas rotas se
    guardan en el equipo (`bionom_microlab`) y siguen ahí al recargar;
  - botón «Empezar el laboratorio de nuevo».

**Pruebas.** Con Playwright:
- los tres niveles del juego: temas desactivados en Básico, el nivel se
  recuerda y el enlace `?nivel=medio` funciona;
- crucigrama en nivel Básico;
- la tabla del microscopio después de recargar y al empezar de nuevo;
- el recorrido del panel docente;
- las 16 páginas sin errores.

**⚠️ Paso manual (cuando se active el Modo Estudiante).** `bionom-analytics.gs`
cambió: copiarlo al editor de Apps Script, crear una nueva versión de la
implementación y ejecutar `recalcularAhora()`.

**Versiones.** `microlab.js?v=5`, `sw.js` → `bionom-v45`.

---

## Versión 2.30 — 12 de noviembre de 2026 · El laboratorio de microscopía en su propia página, en horizontal

**Contexto.** El docente prefirió el laboratorio de microscopía en una página
aparte, para que se vea mejor, y pidió que en el celular se use en horizontal,
con todos los controles a un lado.

**Cambios.**
- **`microscopio.html` (nueva)**, subpágina de *La célula*
  (`padre:'celula'` en `MODULOS`; aparece en la barra de subpáginas, en «Más»
  y en la portada). Tiene:
  - palabras clave (ocular, objetivo, aumento total, diafragma, tinción y
    aceite de inmersión);
  - el laboratorio (`microlab.js`) con las fotos reales para comparar;
  - tres chequeos: aumento total, para qué se tiñe y para qué sirve el aceite;
  - el recuadro «Escribe tu conclusión».
- **Celular en horizontal** (`orientation:landscape` y alto ≤ 560 px):
  - se ocultan el menú, la barra inferior, la subbarra, la narración y el
    control de tamaño de letra;
  - el ocular queda grande a la izquierda (fijo) y los cuatro grupos de
    controles a la derecha, en dos columnas que caben en la pantalla;
  - los retos, la medición y la tabla siguen abajo, en la misma columna.
- **Celular en vertical:**
  - en lugar del laboratorio aparece «Gira tu celular», con el botón
    «Pantalla completa en horizontal»: pantalla completa y bloqueo de
    orientación con `screen.orientation.lock`, que funciona en Android y en la
    app instalada;
  - en iPhone el navegador no permite girar la pantalla solo: el aviso pide
    girarlo a mano y el laboratorio se acomoda;
  - un enlace permite usarlo en vertical de todos modos;
  - en computador hay un botón de pantalla completa.
- **`celula.html`:**
  - la sección del microscopio conserva las partes, la calculadora, la
    preparación de la lámina y sus dos chequeos;
  - el laboratorio se cambió por un botón grande «Abre el laboratorio de
    microscopía»;
  - «Siguiente» va al laboratorio, y en `division.html` «Anterior» vuelve a
    él.
- `sw.js`: `microscopio.html` agregado a `ASSETS`.

**Pruebas.** Con Playwright:
- Pixel 7 e iPhone 13 en horizontal: sin menú, ocular a la izquierda y
  controles a la derecha, sin desbordes;
- Pixel 7 en vertical: aviso de girar y la opción de usarlo en vertical;
- en computador y en Pixel 7 horizontal, el laboratorio completo: los 5
  retos, la lámina rota, 100× sin y con aceite, la medición, la conclusión
  guardada y el informe;
- las 16 páginas sin errores.

**Versiones.** `bio.js?v=23`, `sw.js` → `bionom-v43`.

---

## Versión 2.29 — 12 de noviembre de 2026 · Fotos reales para comparar en el laboratorio de microscopía

**Contexto.** El docente preguntó si las muestras del laboratorio de
microscopía usaban fotos reales. No: lo que se ve por el ocular es un dibujo
generado por el programa, porque tiene que cambiar con cada objetivo, enfoque,
diafragma y tinción. El docente pidió agregar fotos reales con su cita APA.

**Cambios.**
- `microlab.js`: debajo del ocular hay un recuadro **«Así se ve en un
  microscopio real»**. Aparece al cumplir el reto de cada muestra, con la foto
  real, su pie explicativo y la cita APA (con `FOTO()` de `fotos.js`). Antes
  de cumplir el reto dice «Cumple el reto de esta muestra para compararla con
  una foto real».
- **Fotos de cada muestra:**
  - cebolla: `k_cebolla`;
  - mejilla con azul de metileno: `k_cheek`;
  - Elodea: `k_elodea`;
  - frotis de sangre teñido con un neutrófilo: `m_frotis`, nueva
    (Chaurasiya, A. K., CC BY-SA 4.0);
  - bacterias del yogur, *Lactobacillus bulgaricus* a través del ocular:
    `m_yogur`, nueva (Bondarev.gal, CC BY 4.0).
- `fotos-datos.js`: 2 fotos nuevas (132 en total).

**Pruebas.** Con Playwright en computador y en Pixel 7: en las 5 muestras, la
foto aparece al cumplir el reto, carga bien y lleva su cita APA. Sin errores
ni desbordes.

**Versiones.** `fotos-datos.js?v=7`, `microlab.js?v=4`, `sw.js` →
`bionom-v42`.

---

## Versión 2.28 — 12 de noviembre de 2026 · Preguntas oficiales del Icfes y modelo basado en evidencias

**Contexto.** El docente compartió el *Cuadernillo de preguntas Saber 11.º, Prueba Ciencias Naturales* del Icfes (2026) y pidió usar sus preguntas, dando el crédito, y revisar que las preguntas del juego y sobre todo de las herramientas docentes sigan el **modelo basado en evidencias** de la prueba (competencias → afirmaciones → evidencias) para fortalecer esas competencias. También pidió decidir qué pregunta va en cuál de los tres sitios.

**Diagnóstico de los bancos tipo Saber (antes de esta sesión).** La competencia de cada pregunta se tomó de su marca (`c`) o, si no la tenía, se estimó por el enunciado:

| Competencia (Icfes) | En la prueba real (cuadernillo 2026) | ChromaNom | IonNom | BioNom |
|---|---|---|---|---|
| Uso comprensivo del conocimiento científico | 26 % | 60 % | 39 % | 68 % |
| Explicación de fenómenos | 36 % | 28 % | 46 % | 29 % |
| Indagación | 38 % | 12 % → 19 % con las nuevas | 14 % | 3 % → 7 % con las nuevas |
| Preguntas sin contexto (situación, tabla o gráfica) | 0 | 0 | 610 de 736 | 0 |

La indagación (analizar datos, controlar variables, evaluar predicciones, sacar conclusiones) es la competencia con más preguntas en la prueba y la más débil en los tres sitios.

**Cambios.**
- **Reparto de las 50 preguntas del cuadernillo:** biología → BioNom (17: preguntas 5, 10, 11, 12, 16, 20, 21, 24, 34, 36, 38, 39, 40, 44, 46, 47 y 49); química general e inorgánica → IonNom (17: 1, 2, 3, 4, 7, 8, 15, 18, 19, 23, 27, 28, 29, 30, 33, 35 y 37); química orgánica → ChromaNom (2: 41 y 50). Las 14 de física (6, 9, 13, 14, 17, 22, 25, 26, 31, 32, 42, 43, 45 y 48) no se usan porque ningún sitio trabaja física.
- **`saber-icfes.js` (nuevo, el mismo archivo en los tres sitios):** guarda las tres competencias de la prueba y sus afirmaciones oficiales; da la competencia y la afirmación de cada pregunta (la que trae marcada o, si no la trae, una estimada por el tipo de tarea del enunciado); escoge las preguntas de la evaluación **repartidas entre las tres competencias** (meta cercana al cuadernillo: 30 % uso, 35 % explicación, 35 % indagación), con prioridad a las preguntas oficiales (hasta la mitad de la prueba) y a las que tienen contexto; y arma las figuras, el crédito de cada pregunta oficial y la **matriz de la evaluación** (número, competencia, afirmación, componente y fuente, sin respuestas).
- **Preguntas oficiales:** se copian **sin cambios** (los términos de uso del Icfes prohíben transformarlas), con sus opciones en el orden original (no se barajan, así coinciden con la clave del Icfes), las figuras recortadas del cuadernillo y debajo el crédito «Pregunta N del Cuadernillo de preguntas Saber 11.º, Prueba Ciencias Naturales (Icfes, 2026). Uso académico, sin ánimo de lucro.». Al final de la evaluación sale la cita completa del cuadernillo.
- **Figuras:** cada imagen lleva su tamaño fijo; sin eso, la paginación medía la hoja antes de que la imagen cargara y la figura se salía de la hoja (se vio en la prueba con Playwright).
- **`icfes-datos.js` (nuevo):** 17 preguntas oficiales en sus temas (Genética 5, 16, 38; Evolución 10, 11; Ambiente 12, 46; Reinos 20, 24, 40; Ecosistemas 21, 44; Nutrición 34; Célula 36, 49; Sistemas 39, 47), cada una con explicación y dos pistas de BioNom (no son del Icfes). Imágenes en `img/icfes/`.
- **`docente-datos.js`:** 24 preguntas nuevas de **indagación** (2 por tema) con su afirmación del Icfes: ósmosis en papa, levadura, fases de la mitosis, frecuencia cardíaca, germinación, Mendel, resistencia a antibióticos, conejos y zorros, páramo, oxígeno de un río, etc. La indagación pasa de 13 a 37 preguntas.
- **`docente-app.js` y `docente.html`:** la evaluación usa la selección por competencias; casilla nueva **«Priorizar preguntas oficiales del Icfes»** (marcada). En la **clave** cada pregunta dice su competencia, las oficiales traen su explicación y al final sale la **matriz de la evaluación**. En la hoja del estudiante sale el crédito de cada pregunta oficial y la cita del cuadernillo.
- **`juego.html`:** entran al juego, en su tema, las 14 preguntas oficiales que tienen opciones escritas (las de opciones dibujadas, 10, 24 y 44, quedan solo para las evaluaciones). Salen con su contexto, figura y crédito, sin barajar las opciones, con las pistas y la explicación de BioNom.
- **Versión de la app:** `sw.js` → `bionom-v42`, con los dos archivos nuevos en `ASSETS`.

**Verificación (Playwright).** Evaluación de Célula, Reinos, Genética y Ecosistemas con 14 preguntas: figuras dentro de la hoja, crédito, clave con competencias y matriz; juego con la pregunta 21 (red trófica) en celular: figura, crédito, pista y explicación. Sin errores en la consola.

**Pendiente.**
- La indagación sigue baja (7 % frente a ~38 % en la prueba): conviene seguir escribiendo preguntas con datos, tablas y gráficas.
- Las afirmaciones «estimadas» de la matriz se asignan por palabras del enunciado; si alguna queda mal, se marca a mano con `c` y `af` en `docente-datos.js`.

---

## Versión 2.27 — 12 de noviembre de 2026 · Laboratorio de microscopía, orden de secciones, chequeos y conclusiones

**Contexto.** El docente pidió cuatro cosas de las pendientes de la auditoría
de secuencia (`AUDITORIA_SECUENCIA_6-9.md`):
- una simulación completa tipo laboratorio en la sección del microscopio;
- reordenar las secciones de Reproducción y Evolución;
- más chequeos en Reproducción;
- el recuadro de conclusión en los laboratorios.

**1. Laboratorio virtual de microscopía (`microlab.js`, nuevo, en `celula.html`).**
- **Muestras:** epidermis de cebolla (sin teñir, lugol o azul de metileno),
  células de la mejilla, Elodea, frotis de sangre y bacterias del yogur.
- **Procedimiento completo:**
  - preparar y poner la lámina;
  - encender la luz y graduar el diafragma (las células sin teñir se ven
    mejor con el diafragma más cerrado);
  - objetivos de 4×, 10×, 40× y 100×;
  - tornillo macrométrico y micrométrico;
  - aceite de inmersión a 100×.
- **Realismo:**
  - el campo visual real de cada objetivo (4500, 1800, 450 y 180 µm), con
    las células dibujadas a escala en micrómetros;
  - el desenfoque crece con el aumento;
  - usar el tornillo grande con 40× o 100× rompe la lámina;
  - sin aceite, 100× se ve borroso.
- **Retos y registro:** 5 retos que se marcan solos (cebolla con lugol,
  mejilla con azul, cloroplastos de la Elodea, glóbulo blanco, bacterias a
  1000×) y una tabla de observaciones que se llena sola.
- **Medición:** el estudiante cuenta células a lo largo del campo de 1800 µm
  y calcula su tamaño (unos 250 µm).
- `microlab.js` agregado a `ASSETS` de `sw.js`.

**2. Orden de las secciones** (el orden recomendado por la auditoría). Se
movieron las secciones completas, con el índice «En esta página», la
numeración y los botones «Anterior/Siguiente» al final. Se comprobó que no se
perdió ninguna palabra.
- **Reproducción:** tipos → grupos → flor → sistema humano → ciclo →
  embarazo → desarrollo embrionario → anticonceptivos → ITS → natalidad.
- **Evolución:** ideas → origen del universo y de la vida → año de la
  Tierra → extinciones → jirafas → simulación → pinzones → selección
  artificial → evidencias → ballenas → evolución humana → endémicas → tipos de
  selección y variación (profundización).

**3. Chequeos en Reproducción:** de 4 a 11, con un chequeo en cada sección
que no tenía:
- clones del banano;
- esporas del helecho;
- el ovario se vuelve fruto;
- el espermatozoide define el sexo;
- la LH y la ovulación;
- dónde ocurre la fecundación;
- ITS sin síntomas.

**4. «Escribe tu conclusión» (componente nuevo en `bio.js` y `bio.css`).**
- Recuadro con nombre, curso, hipótesis, resultados, conclusión y «lo haría
  distinto».
- Se guarda solo en el equipo (`bionom_conclusion_<lab>`).
- Botón para imprimir o guardar en PDF un informe con la tabla de datos del
  laboratorio.
- Uso: `<div class="conclusion" data-lab="…" data-tabla="id" data-titulo="…">`.
- Está en el laboratorio de la papa, la campana de Priestley, la
  microscopía y la levadura.

**Pruebas.** Con Playwright en computador y en Pixel 7:
- la microscopía completa sin errores: los 5 retos, la lámina rota, 100× sin
  y con aceite, y la medición de 257 µm;
- la conclusión se conserva al recargar y el informe se abre para imprimir;
- los 11 chequeos de Reproducción tienen la respuesta correcta sin
  «data-por»;
- las 15 páginas sin errores ni desbordes.

**Versiones.** `bio.js?v=22`, `bio.css?v=23`, `microlab.js?v=2`, `sw.js` →
`bionom-v41`.

**Pendiente.**
- Selector de grado (`BIO_GRADO`) y guía de recorrido por grado.
- La tabla de observaciones del microscopio no se guarda al recargar la
  página: lo escrito en la conclusión sí se guarda.

---

## Versión 2.26 — 12 de noviembre de 2026 · Orden y profundidad para 6.° a 9.°

**Contexto.** El docente pidió que el auditor experto en biología y en los
lineamientos del MEN revisara si el orden y la profundidad de los contenidos
están bien para sexto a noveno. El informe está en
`AUDITORIA_SECUENCIA_6-9.md`: 6 acciones de prioridad alta, 10 media y 7
baja. El docente pidió aplicar las prioritarias y las de profundidad.

**Prioritarias (A1–A6).**
- **A1–A2. Nuevo orden de los módulos** (`MODULOS` en `bio.js`, menú, tarjetas
  de la portada y botones «Anterior/Siguiente»): Célula → División → Reinos →
  Ecosistemas → Ecosistemas de Colombia → Ambiente → Sistemas (Funciones,
  Nutrición) → Reproducción → Genética → Evolución → Juego. Así lo de
  6.°–7.° va primero. Se corrigió además el «Siguiente» de Ecosistemas de
  Colombia, que se saltaba Ambiente.
- **A3.** Distintivo morado «Profundización 10.°–11.°» (`.nivel-prof` en
  `bio.css`) en:
  - las etapas de la fotosíntesis y la respiración (célula);
  - la neurona (sistemas);
  - la mecánica de fluidos (funciones);
  - tipos de selección y variación y deriva (evolución);
  - la replicación (genética);
  - el laboratorio de la levadura (reinos);
  - la termodinámica (ecosistemas).
- **A4.** La meiosis de `division.html` ya no da por sabidos los alelos: los
  explica ahí mismo, con su definición emergente.
- **A5.** Sección nueva **«El microscopio»** en `celula.html`: partes que se
  iluminan paso a paso en un dibujo, calculadora del aumento total (ocular ×
  objetivo), cómo preparar la lámina de cebolla, cuidados y dos chequeos.
- **A6.** La tabla de bacterias y arqueas de `reinos.html` ya no habla de
  enlaces éter y éster ni de histonas en lenguaje técnico.

**Profundidad.**
- **8.°–9.° hipótesis sobre el origen de un grupo:** sección nueva «¿De dónde
  vienen las ballenas?» en `evolucion.html`, con 6 evidencias, un chequeo y
  un espacio para escribir la hipótesis propia.
- **8.°–9.° contaminación atmosférica:** sección nueva en `ambiente.html` con
  lluvia ácida, smog y ozono (arriba y abajo), y dos chequeos.
- **8.°–9.° etiquetas de alimentos:** sellos de advertencia de la Ley 2120 de
  2021 y cómo comparar dos productos, con un chequeo, en `nutricion.html`.
- **Temas que el juego preguntaba y ninguna página enseñaba:**
  - sucesión ecológica y especies pioneras (ecosistemas, con chequeo);
  - radiación adaptativa y coevolución (evolución);
  - faringe, laringe y bulbo raquídeo (sistemas);
  - donante y receptor universal (genética);
  - fibrosis quística (genética);
  - estuario (regiones);
  - endotermos y ectotermos (reinos).
- **Vocabulario de 6.°–7.°:**
  - se quitaron «70S» y «80S» en `celula.html`;
  - la PCR se explica con palabras sencillas;
  - en `celula.html`, palabras clave nuevas (glucosa y ATP) y un enlace a
    las moléculas de la vida de Nutrición.

**Pruebas.** Con Playwright: las 15 páginas sin errores ni desbordes en
computador y celular; la cadena «Siguiente» y la de «Anterior» completas en
el nuevo orden; el microscopio, las pestañas del aire y la portada en el
nuevo orden.

**Versiones.** `bio.js?v=21`, `bio.css?v=22`, `sw.js` → `bionom-v40`.

**Sin hacer (prioridad media y baja del informe).**
- Selector de grado (`BIO_GRADO`) para filtrar secciones y preguntas.
- Reordenar las secciones dentro de Reproducción y Evolución.
- Marcar el ciclo del nitrógeno para 7.°.
- Guía de recorrido por grado.
- Más chequeos en Reproducción.
- Recuadro «Escribe tu conclusión» en los laboratorios.

---

## Versión 2.25 — 11 de noviembre de 2026 · Rectángulo blanco en los modelos 3D del mapa de niveles

**Contexto.** El docente envió una captura del celular: en los modelos 3D del
mapa de niveles (portada) aparecía un rectángulo blanco grande que tapaba
media animación.

**Causa (reproducida con Playwright, Pixel 7).** Era el rótulo «tamaño:
0,1 nm» estirado de arriba abajo. En la revisión de UI/UX (2.23) la regla
general `.zoom-box .esc{bottom:8px}` quedó después de la regla de los modelos
3D `.m3d-box .esc{bottom:auto;top:8px}`. Como las dos tenían la misma
especificidad, ganó la general y el rótulo quedó pegado arriba y abajo a la
vez.

**Arreglo (`index.html`).** La regla pasa a ser `.zoom-box.m3d-box .esc`, que
gana siempre sin importar el orden. Verificado en los niveles con modelo 3D y
con foto de los tres ejemplos, en celular y computador: el rótulo mide 25 px
de alto.

**Versión de la app.** `sw.js` → `bionom-v39`. Primero se había publicado sin
subir `CACHE`, y por eso no salía el aviso «Nueva versión disponible» en la
app instalada. **Regla:** subir `CACHE` en cada publicación, aunque solo cambie
un `.html`, para que aparezca el aviso.

---

## Versión 2.24 — 11 de noviembre de 2026 · Estándares del MEN reforzados y foto del incendio

**Contexto.** De lo que quedó para decidir en la versión 2.23, el docente
escogió los dos primeros puntos: reforzar los cinco estándares del MEN que la
auditoría v2 encontró flojos y cambiar la foto del incendio forestal, en la
que casi no se veía el fuego.

**`evolucion.html`.**
- Sección nueva **«Tipos de selección natural»** (10.°–11.°), con gráfica de
  antes y después y dos chequeos:
  - direccional: *Aedes aegypti* resistente a insecticidas;
  - estabilizadora: peso al nacer;
  - disruptiva: pinzón *Pyrenestes*;
  - sexual: gallito de roca andino.
- **«Del Big Bang a la Tierra»** (6.°–7.°), en 5 pasos: expansión, Hubble
  (1929), radiación de fondo (1965), elementos fabricados en las estrellas y
  formación del Sistema Solar. Incluye foto del campo ultraprofundo del
  Hubble con cita APA y un chequeo.
- **Clima en las eras geológicas** (8.°–9.°): columna «Clima» en la tabla,
  dato de los páramos en las glaciaciones (más de 140 especies de
  *Espeletia*) y chequeo del Carbonífero (insectos gigantes por el oxígeno).

**`reinos.html`.**
- Sección nueva **«Dentro de cada reino: plantas y animales»** (8.°–9.°),
  con pestañas, un clasificador de 9 plantas, otro de 10 vertebrados y dos
  chequeos:
  - plantas: briofitos, helechos, gimnospermas y angiospermas;
  - las cinco clases de vertebrados y los invertebrados.
- **Laboratorio virtual de la levadura** (10.°–11.°): azúcar y temperatura
  como variables, globo animado, tabla de resultados, variables controladas,
  hipótesis y un chequeo.

**`ecosistemas.html`.** Chequeo de la segunda ley de la termodinámica, con el
chigüiro y el jaguar.

**Foto del incendio.** `a_incendio` ahora es una foto con llamas visibles
(Trincado, P., Pirque, Chile, CC BY 2.0). El pie aclara que la foto es de
Chile.

**`banco.js`.** 12 preguntas nuevas: 7 de evolución y 5 de reinos.
**`MATRIZ_MEN.md`.** Tabla de actualización con dónde se trabaja cada estándar
reforzado.

**Pruebas.** Con Playwright en computador y en Pixel 7: las 15 páginas sin
errores ni desbordes. Funcionan la gráfica de selección, los clasificadores y
la levadura (a 35 °C da 188 mL y a 70 °C, 0).

**Versiones.** `fotos-datos.js?v=6`, `banco.js?v=18`, `sw.js` → `bionom-v38`.

**Pendiente.** El crucigrama del juego en el celular con palabras largas: el
cambio va en `retos.js`, que es compartido con ChromaNom e IonNom.

---

## Versión 2.23 — 11 de noviembre de 2026 · Auditoría experta (ciencia, MEN, Mayer) y revisión técnica y de UI/UX

**Contexto.** El docente pidió dos revisiones a fondo con agentes: una
auditoría de un experto doctor en ciencias naturales, en los Estándares
Básicos de Competencias y en aprendizaje multimedia; y una revisión de un
ingeniero senior en programación, diseño gráfico y UI/UX, que también
ajustara los visuales. Informes completos: `AUDITORIA_2026-11-v2.md` y
`REVISION_TECNICA_2026-11.md`.

**1. Auditoría científica y didáctica: 45 hallazgos (7 altos, 16 medios y 22
bajos), todos aplicados salvo los que se indican abajo.**
- En los bancos (subido antes, en el commit de la auditoría v2):
  - arqueas metanógenas como productoras del metano;
  - microbios del rumen;
  - el polen ya no aparece como gameto;
  - pisos térmicos, alvéolos, El Niño y antibióticos coherentes con las
    páginas;
  - la pregunta de las algas ya no sale con 7 reinos (`m:'56'`);
  - pistas de RESPIRACIÓN (30 a 32 ATP), BIOACUMULACIÓN y HOMÍNIDO;
  - guías y Detective (Woese en 1990, «ProMeAnaTe», la yema de avestruz).
- En las páginas:
  - las bacterias no hacen mitosis (`division.html`, `reproduccion.html`);
  - el rumen y el camuflaje del insecto palo (`funciones.html`);
  - el año de la Tierra: «última hora» y la cordillera Oriental el 31 de
    diciembre (`evolucion.html`);
  - la vida y el agua, el mercurio, biomagnificación (`nutricion.html`);
  - la pastilla de emergencia ahora muestra el dato por relación y no por
    año; el tiburón ballena; los anticonceptivos sin «implantación»
    (`reproduccion.html`);
  - Linneo, Monera, enzimas de extremófilos y la clave dicotómica
    (`reinos.html`);
  - Ibagué en el piso templado y la rana dorada del Cauca (`regiones.html`,
    `evolucion.html`);
  - el mangle negro (`ecosistemas.html`);
  - la tarjeta de Reinos y el oxígeno del cuerpo (`index.html`);
  - el chequeo de Pasteur explica cada error, más Ruska y el agua destilada
    (`celula.html`);
  - el estándar de 8.°–9.° en `MATRIZ_MEN.md`.
- Probado: la pastilla de emergencia y el chequeo de Pasteur, en el
  navegador.

**2. Revisión técnica y UI/UX (15 páginas, en computador, tableta, Pixel 7 e
iPhone 13).** No había errores de consola, archivos 404 ni desbordes. Se
arregló:
- **Contraste (WCAG AA):** nueva variable `--cn-naranja-tx` para texto
  naranja y `--cn-azul` más oscuro; categorías UICN, bases del ADN y Punnett
  más legibles.
- **Genética en el celular:** el ADN en dos filas.
- **Áreas táctiles más grandes:** instalar, puntos de los pasos, órganos y
  leyendas.
- **Subpáginas:** `funciones.html` y `nutricion.html` cargan el control de
  letra y el botón de instalar.
- **Foco visible con teclado.**
- **Batería:** la animación de la citocinesis solo corre cuando está a la
  vista.
- **Versiones:** `bio.css?v=21`, `pwa-install.js?v=14`, `sw.js` →
  `bionom-v37`.

**Sin resolver (para decidir con el docente).**
- Estándares MEN que la auditoría encontró flojos:
  - tipos de selección natural (10.°–11.°);
  - clima en las eras geológicas (8.°–9.°);
  - origen del universo (6.°–7.°);
  - clasificar dentro de cada reino (8.°–9.°);
  - experimento con microorganismos en alimentos (10.°–11.°).
- Foto `a_incendio` poco clara: buscar otra.
- Crucigrama del juego en el celular con palabras largas: el cambio va en
  `retos.js`, que es compartido con ChromaNom e IonNom.

---

## Versión 2.22 — 11 de noviembre de 2026 · Animaciones del ARN mensajero y de la replicación

**Contexto.** Una docente le comentó al docente que en la replicación faltaba
la función y la animación de lo que hace el ARN mensajero. En
`genetica.html`, sección «El ARN y la copia del ADN», el ARNm solo tenía una
tarjeta que se voltea, y la replicación eran tres pasos de texto sin figura.
Aclaración científica que quedó en la página: el ARN mensajero no participa
en la replicación (actúa en la síntesis de proteínas); el ARN que sí participa
es el **cebador** que pone la primasa.

**Cambios en `genetica.html`.**
- Nueva figura por pasos **«El trabajo del ARN mensajero»** (SVG animado,
  `window.pasoARNm`), en 5 pasos:
  1. Se copia en el núcleo: transcripción con la ARN polimerasa, a partir del
     ADN TACCACGTGGACATT.
  2. Sale por un poro de la envoltura nuclear.
  3. El ribosoma se arma sobre el codón de inicio AUG y llega el ARNt con
     UAC y metionina.
  4. Lectura de tres en tres: GUG, CAC y CUG traen valina, histidina y
     leucina.
  5. Codón de parada UAA: la proteína se suelta y el ARNm se reusa y luego
     se destruye.
- La replicación ahora tiene **figura animada** (`window.pasoReplica`) y un
  paso nuevo: helicasa, **cebador de ARN** (primasa), ADN polimerasa (con una
  mención a los fragmentos de Okazaki) y resultado semiconservativo (cadena
  vieja + cadena nueva).
- Dos chequeos nuevos con explicación de cada error: para qué sirve el ARNm y
  qué ARN participa en la replicación.
- Con «reducir movimiento» del sistema, cada paso se dibuja sin animación.

**`banco.js`.** Tres preguntas nuevas de genética para el juego y los
laberintos (función del ARNm, el cebador y el ARNm que sale del núcleo).

**Pruebas.** Con Playwright en computador y en celular (Pixel 7): los 9
pasos se dibujan sin errores, no hay desborde y los chequeos explican las
opciones equivocadas.

**Versiones.** `banco.js?v=17`, `sw.js` → `bionom-v36`.

**Antes de esta versión (11-11-2026).** Se subieron a `main` las
correcciones de la auditoría v2 en los bancos (`banco.js`,
`docente-datos.js`, `ahorcado-datos.js`) y el informe
`AUDITORIA_2026-11-v2.md`.

**Pendiente.**
- Aplicar en las páginas las correcciones de la auditoría v2: división,
  evolución, nutrición, reproducción, reinos, funciones, regiones,
  ecosistemas, célula y portada.
- Esperar la revisión técnica y de UI/UX que está en curso.

---

## Versión 2.21 — 11 de noviembre de 2026 · Se arregla lo que quedaba pendiente

**Contexto.** El docente pidió arreglar lo faltante. Se revisaron los
pendientes del historial y de la auditoría (`AUDITORIA_2026-11.md`) y se
resolvió todo lo que se puede hacer con código.

**1. Explicaciones fuera de la vista en el celular (pendiente de la 2.18).**
- Se midió con Playwright (Pixel 7) dónde la explicación aparecía fuera de la
  pantalla al tocar algo: el cuerpo humano de Sistemas (30 casos), la clave
  dicotómica de Reinos, las partes de la célula, las fases de la mitosis, el
  plato saludable y otros.
- `bio.js` y `bio.css`: si la explicación nueva queda fuera de la vista, se
  muestra una copia en un **recuadro flotante** abajo (máximo 30 % de la
  pantalla), con «Ir allá ↓» y «✕». Sus botones funcionan, porque tocan los
  botones originales. Se cierra solo cuando la explicación original queda a
  la vista. **La página no se mueve sola.** No se usa en la portada, el juego
  ni el panel docente.

**2. Modelo de reinos en los resultados del Modo Estudiante (pendiente de la 2.20).**
- `juego.html` envía `modelo_reinos` (por ejemplo «6 reinos con 3 dominios»).
- `bionom-analytics.gs`: nueva columna «Modelo de reinos» al final de la hoja
  Registro. Una hoja que ya existía recibe el encabezado sin perder datos, y
  las filas migradas se completan con celdas vacías (`rellenarFilas_`).

**3. Narración por pasos (recomendación 2 de la auditoría).** Si el
estudiante escuchó una sección con «🔊 Escuchar», al pasar de paso (botones o
puntos) o de pestaña se lee solo el texto nuevo, sin volver a tocar el botón.
Probado: al pasar al paso 2 de «Cadenas tróficas» se lee solo ese paso.

**4. Lectura completa de las preguntas abiertas y del Detective
(recomendación 5).**
- Detective: 60 historias, 5 o más por tema, todas con 8 frases dudosas, sin
  repetidas ni fórmulas con paréntesis.
- Preguntas abiertas (480): el contenido científico está correcto. Se
  corrigió «propone» por «propón» (3), se aclaró el ejemplo de los ojos
  azules (modelo sencillo de un gen), se suavizó «la deforestación es la
  principal fuente de emisiones» a «una de las principales», y se cambiaron 8
  preguntas casi repetidas dentro del mismo tema por preguntas nuevas (especie
  clave, restauración ecológica, ranas de Colombia, huella de carbono del
  transporte, deshielo y nivel del mar, polinización y fecundación, controles
  del embarazo, Whittaker y los hongos). Todos los temas siguen con 40 o más.

**Versiones.** `bio.js?v=20`, `bio.css?v=20`, `docente-datos.js?v=18`,
`sw.js` → `bionom-v35`.

**⚠️ Pasos manuales (cuando se active el Modo Estudiante en 2027).**
1. Copiar `bionom-analytics.gs` al editor de Apps Script y crear una nueva
   versión de la implementación (Implementar → Administrar implementaciones →
   Editar → Nueva versión).
2. Ejecutar `recalcularAhora()` para reescribir las hojas de estadísticas.
3. Cambiar `MODO_ESTUDIANTE_ACTIVO` a `true` y pegar la URL en
   `APPS_SCRIPT_URL` de `juego.html`, y probar con el código `110106`.

**Lo que no se puede hacer con código.** Grabar la voz del docente para la
narración (recomendación 1) y revisar cada año las cifras ambientales.

---

## Versión 2.20 — 11 de noviembre de 2026 · Todo el material de reinos sigue el modelo del docente

**Contexto.** El docente aceptó extender el modelo de reinos que escoge (5, 6 o
7 reinos, con o sin los 3 dominios) a las guías, las evaluaciones, el juego y
el resto del material, que seguían usando 5 reinos.

**Cómo funciona.**
- `bio.js`: nuevo `window.BIO_CLASIF` (se carga antes que los bancos). Lee el
  modelo guardado en el equipo (`bionom_clasificacion`) o el del enlace
  `?reinos=6&dominios=si`, y lo guarda. `vale(m)` y `valeD(d)` dicen si una
  pregunta sirve en ese modelo. `reinos.html` usa el mismo valor.
- Marcas en los datos: `m:'5'`, `'6'`, `'7'`, `'56'` o `'67'` = solo en esos
  modelos; `d:1` = solo si se trabajan los dominios. Lo que nombra el modelo
  («en el modelo de cinco reinos», Whittaker, Woese) sirve en todos.
- `banco.js` (juego, laberintos): 3 preguntas quedan solo para 5 reinos y 2 de
  dominios solo con dominios; 18 preguntas nuevas para 6 y 7 reinos y
  dominios. Cada modelo tiene entre 55 y 66 preguntas de reinos (45 o más
  cortas).
- `docente-datos.js`: la lectura de la guía (párrafos de los reinos y de los
  dominios), el mapa de ideas (esquema del modelo), los aprendizajes previos,
  las preguntas tipo Saber (3 de Protista quedan para 5 y 6 reinos; 8 nuevas
  para 6 y 7; la clave dicotómica y los distractores ya no dicen «Monera» en
  6 y 7), las abiertas (con 40 o más en todo modelo) y el detective.
- `ahorcado-datos.js` (ahorcado, sopa, crucigrama, criptograma): palabras
  nuevas EUBACTERIA, ARCHAEBACTERIA, PROTOZOA y CHROMISTA; MONERA solo en 5
  reinos y PROTISTA no sale en 7.
- `docente.html`: recuadro «Modelo de reinos que usa en clase» arriba de las
  pestañas, con el enlace del juego para los estudiantes. Al cambiarlo la
  página se recarga.
- `juego.html`: aviso con el modelo que se está usando. Con el enlace del
  docente (`juego.html?reinos=7&dominios=si`) el celular del estudiante queda
  con ese modelo.
- `reinos.html`: el recuadro del enlace muestra también el del juego.
- Probado con Playwright: con 7 reinos y dominios, la guía y la evaluación de
  reinos ya no mencionan Monera, el juego arranca y ninguna página tiene
  errores.
- Versiones: `bio.js?v=19`, `banco.js?v=16`, `ahorcado-datos.js?v=16`,
  `docente-datos.js?v=17`, `sw.js` → `bionom-v34`.

**Pendiente.** El Modo Estudiante guarda las respuestas igual que antes; las
estadísticas no distinguen el modelo con que se respondió.

---

## Versión 2.19 — 11 de noviembre de 2026 · Mapa conceptual de reinos con el modelo del docente

**Contexto.** El docente notó que en el panel docente, pestaña «Mapa
conceptual», el tema de reinos solo generaba el mapa de 5 reinos, aunque en
`reinos.html` ya se puede escoger el modelo de 5, 6 o 7 reinos, con o sin
dominios.

**Cambios.**
- `docente-datos.js`: al final, `DOCENTE_DATOS.MAPAS_EXTRA` con cinco
  variantes del esquema de reinos: 6 reinos, 7 reinos, y 5, 6 y 7 reinos con
  los 3 dominios (con dominios, el mapa va Seres vivos → dominios → reinos).
- `extras.js`: `MP.temas()` acepta esas variantes opcionales (`base:'reinos'`)
  y las pone en la lista justo debajo del tema base. Sin `MAPAS_EXTRA` funciona
  igual que antes. **Este archivo es compartido con ChromaNom e IonNom:** si
  allá se copia la versión nueva, el cambio es compatible.
- Probado con Playwright: la lista muestra las 6 opciones de reinos y cada
  una genera su mapa sin errores; en el de 7 reinos se usaron palabras cortas
  para que quepan los 7 recuadros.
- Versiones: `docente-datos.js?v=16`, `extras.js?v=14`.

**Pendiente.** Las guías (lectura y mapa de ideas de la sesión 2), las
evaluaciones y el juego siguen usando el modelo de 5 reinos.

---

## Versión 2.18 — 11 de noviembre de 2026 · Ya no salta la página, modelos 3D y fotos reales en el mapa de niveles

**Contexto.** El docente reportó que en varias páginas, en el celular, la
pantalla bajaba sola al hacer un ejercicio o mover un deslizador. También pidió
que en el mapa de niveles de la portada la imagen de cada nivel fuera un modelo
3D o una foto real (el dibujo de una cara soplando no decía nada del átomo), y
que en la línea del tiempo de `celula.html` Robert Brown tuviera una orquídea y
Schleiden una célula vegetal.

**Página que bajaba sola (`bio.js`, `bio.css`).**
- Se reprodujo con Playwright simulando un Pixel 7 y tocando todos los botones,
  opciones, fichas y deslizadores de cada página: hubo saltos de hasta 1000 px
  (huella de carbono, laboratorio de nutrición, red trófica, genética...).
- Causa: el desplazamiento automático hacia la explicación que se agregó en la
  versión 2.13 (contigüidad espacial). **Se quitó por completo.** Tras el
  cambio, la misma prueba no muestra saltos al resolver ejercicios. Solo se
  mueve la página donde es a propósito: «Empezar reto» en Regiones, tocar un
  nivel en el mapa de la portada y el botón Escuchar de la narración.
- Los deslizadores llevan `touch-action:none`: al arrastrarlos no se mueve la
  página.

**Modelos 3D y fotos en el mapa de niveles (`index.html`, `modelo3d.js` nuevo).**
- `modelo3d.js` dibuja modelos 3D que giran solos y se pueden girar con el
  dedo, sin librerías: átomos de oxígeno, carbono y hierro (modelo de capas,
  con aviso de que no está a escala) y moléculas de ADN, clorofila y melanina
  (bolas y varillas, simplificadas). Uso: `M3D.montar(elemento,'adn')`.
- Del nivel organelo a la biosfera, cada ejemplo (tu cuerpo, frailejón y
  jaguar) muestra una foto real con su pie y su cita APA: mitocondria y
  cloroplasto al microscopio electrónico, músculo cardíaco, tricomas, hueso
  compacto, modelo del corazón, roseta de frailejón, ojos del jaguar, sistema
  circulatorio, esqueleto de jaguar, Hombre de Vitruvio, Guatapé, frailejonal
  y bosque de frailejones de Sumapaz, jaguares, Parque Simón Bolívar,
  guacamaya en Antioquia, selva desde el aire, la Tierra desde el espacio y la
  laguna de Chingaza. 21 fotos nuevas (129 en total).

**Línea del tiempo de la célula (`celula.html`).** Robert Brown: foto de la
orquídea *Cattleya trianae* (flor nacional). Schleiden: células de epidermis
de cebolla.

**Versiones.** `bio.js?v=18`, `bio.css?v=19`, `fotos-datos.js?v=5`,
`modelo3d.js?v=1` (agregado a `ASSETS`), `sw.js` → `bionom-v33`.

**Pendiente / sin resolver.**
- La explicación de las figuras ya no se acerca sola en el celular: si en
  algún ejercicio queda lejos de lo que se toca, conviene acercarla en el
  propio diseño de esa sección, sin mover la página.
- Siguen pendientes los puntos de la versión 2.17 (selector de reinos en el
  juego y el panel docente; redesplegar `bionom-analytics.gs`).

---

## Versión 2.17 — 11 de noviembre de 2026 · Subpáginas, más fotos libres y modelo de reinos escogido por el docente

**Contexto.** El docente recordó tres cosas: que todo el sitio cuelga del mapa
de niveles de organización y de allí se despliega; que, cuando se pueda, se
usen fotos de bancos libres; y que las páginas nuevas vayan como subpáginas de
los temas principales para no desordenar el menú. Después pidió que en los
mapas de reinos se pueda escoger la clasificación que da el docente: 5, 6 o 7
reinos, con o sin dominios.

**Subpáginas (`bio.js`, `bio.css`, `index.html`).**
- En `MODULOS` una página puede tener `padre`. *Funciones vitales comparadas*
  y *Nutrición y salud* ahora son subpáginas de *Sistemas del cuerpo*.
- Las subpáginas ya no salen en el menú de arriba (allí queda marcado su tema
  principal). En el menú «Más» del celular salen sangradas con ↳ bajo su tema.
- Nueva barra de subpáginas arriba de cada página de la familia:
  «Sistemas del cuerpo › Funciones vitales comparadas › Nutrición y salud».
- En la portada siguen en el mapa de niveles (organismo, sistema, órgano y
  molécula) y sus tarjetas salen como «Subpágina de Sistemas del cuerpo».

**Fotos de bancos libres con cita APA (13 nuevas, 107 en total).**
- `nutricion.html`: mosquito *Aedes aegypti*, Alexander Fleming, colonias de
  *Penicillium* y un melocactus (agua).
- `funciones.html`: esquema de la branquia, dormidera (*Mimosa pudica*) y
  drosera.
- `ecosistemas.html` (suelo): perfil real de un suelo tropical.
- `evolucion.html`: aparato de Miller y Urey (en español) y el límite K-Pg.
- `regiones.html` (placas): mapa de las placas del Caribe y norte de los Andes.
- `reinos.html`: ganado romosinuano (variedades) y euglena (reino Protozoa).

**Modelo de reinos escogido por el docente (`reinos.html`).**
- Panel nuevo al inicio: «¿Con qué clasificación trabaja tu clase?» con
  5, 6 o 7 reinos y «Sin dominios / Con 3 dominios». La elección se guarda en
  el dispositivo (`bionom_clasificacion`) y se repite en la sección del mapa y
  en el reto, siempre sincronizada.
- Enlace para los estudiantes: `reinos.html?reinos=6&dominios=si` abre la
  página ya con ese modelo (el panel muestra el enlace y un botón Copiar).
- Se ajustan solos: el mapa de la clasificación (con dominios y 5 reinos,
  Monera queda unido a los dominios Bacteria y Archaea, con una nota), los
  grupos de colores, las tarjetas de «Los N reinos» (Eubacteria, Archaebacteria
  / Bacteria, Archaea, Protozoa, Chromista, con la etiqueta de su dominio), los
  filtros, la clave dicotómica (pregunta nueva del peptidoglucano y organismo
  nuevo «Arquea de las salinas»; dice el dominio cuando aplica) y el reto de
  clasificar.

**Versiones.** `bio.js?v=17`, `bio.css?v=18`, `fotos-datos.js?v=4`, `sw.js`
→ `bionom-v32`.

**Pendiente / sin resolver.**
- El juego y el panel docente siguen preguntando con el modelo de 5 reinos
  (y algunas preguntas mencionan dominios). Si el docente lo quiere, se puede
  agregar el mismo selector al generador docente.
- Paso manual que sigue pendiente desde la versión 2.16: copiar
  `bionom-analytics.gs` al editor de Apps Script, crear una nueva versión de la
  implementación y luego ejecutar `recalcularAhora()`.

---

## Versión 2.16 — 11 de noviembre de 2026 · Cobertura completa de los Estándares Básicos de Competencias del MEN

**Contexto.** El docente pidió evaluar, con los lineamientos del MEN, si los
temas y explicaciones cubren todas las competencias de los Estándares Básicos
de Competencias en Ciencias Naturales, y agregar páginas y preguntas donde
faltara. Compartió el PDF oficial (*Estándares Básicos de Competencias*, MEN
2004). La evaluación completa, estándar por estándar, está en `MATRIZ_MEN.md`.

**Resultado de la evaluación.** De 72 estándares de biología, salud y ambiente
de sexto a undécimo, 41 ya estaban cubiertos, 7 estaban en parte y 24 faltaban.

**Páginas nuevas.**
- `funciones.html` · **Funciones vitales comparadas** (8.°-9.° y 10.°-11.°):
  digestión, respiración (clasificador), circulación con corazones de 2, 3 y 4
  cavidades, excreción (amoníaco, urea, ácido úrico), regulación nerviosa y
  hormonal con fitohormonas y experimento de fototropismo, defensa y ataque
  (clasificador morfológica/fisiológica) y mecánica de fluidos con un modelo de
  la ley de Poiseuille.
- `nutricion.html` · **Nutrición y salud** (6.°-7.° y CTS de todos los grados):
  biomoléculas en todos los grupos y laboratorio virtual de reactivos, el agua,
  plato saludable interactivo (Guías Alimentarias del ICBF), dietas de las
  regiones, deporte y salud, sustancias que hacen daño (cafeína, tabaco y
  vapeadores, alcohol, drogas), enfermedades transmisibles (clasificador),
  antibióticos y contaminación y salud.

**Secciones nuevas en módulos existentes.** Sistemas: la neurona y el impulso
nervioso con gráfica del potencial de acción. Evolución: el origen del universo
y de la vida (con simulación de Miller y Urey) y las grandes extinciones.
Ecosistemas: el suelo como depósito de nutrientes y las leyes de la
termodinámica. Ecosistemas de Colombia: placas tectónicas y clima. Reinos:
variedades dentro de una especie y microorganismos útiles. Reproducción: la
natalidad y las poblaciones (pirámide de población). Célula: clasificador de
membranas por permeabilidad y tabla de mecanismos de obtención de energía con
quimiosíntesis. Todas con palabras clave, pasos y al menos dos chequeos.

**Bancos.**
- `banco.js`: 2 temas nuevos en `TEMAS_JUEGO` con 50 preguntas cada uno (con 2
  pistas y explicación, opciones cortas que sirven en los laberintos) y 28
  preguntas para las secciones nuevas.
- `docente-datos.js`: guías de sesión (`TEMAS`), 40 preguntas tipo Saber 11 y
  40 abiertas por tema nuevo, 20 Saber 11 de las secciones nuevas y 5 historias
  del Detective por tema (8 frases dudosas cada una).
- `ahorcado-datos.js`: 42 y 41 palabras nuevas con 3 pistas, sin repetir.
- `docente.html` (casillas del laberinto), `bio.js` (menú), `index.html`
  (descripciones), navegación anterior/siguiente, `sw.js` (`bionom-v31`) y `?v=`.

**⚠️ Paso manual pendiente.** `bionom-analytics.gs` tiene dos temas nuevos en
`TEMAS_PRINCIPALES` («Funciones vitales comparadas» y «Nutrición y salud»).
Cuando se active el Modo Estudiante en 2027, copiarlo al editor de Apps Script y
crear una nueva versión de la implementación; luego ejecutar `recalcularAhora()`.

**Verificación.** Playwright a 1366 y 390 px en las 15 páginas: sin errores ni
desbordes. Juego: los temas nuevos aparecen con 50 preguntas y funcionan. Panel
docente: guías, talleres, evaluaciones, laberinto, crucigrama, ahorcado, sopa y
Detective generan contenido de los temas nuevos sin errores.

**Sin resolver.** Los estándares de *Entorno físico* (química y física) quedan
fuera de BioNom: la química está en IonNom y ChromaNom. No se pudo descargar el
texto de los DBA porque la red del entorno no permite el sitio del MEN; la
evaluación se hizo con el PDF de los Estándares que compartió el docente.

## Versión 2.15 — 11 de noviembre de 2026 · Tarjetas volteables sin texto cortado

**Contexto.** El docente reportó que en el celular las tarjetas de «Los cuatro
tejidos del cuerpo» (sistemas) tenían el texto amontonado y cortado.

**Causa.** Las dos caras de cada tarjeta tenían una altura fija: si el texto de
atrás era largo, se salía de la tarjeta. Además el reverso se organizaba como
una columna flexible, que separaba la negrita del resto de la frase. Medido con
Playwright: 6 caras desbordadas (sistemas en celular y computador, célula
«Microbiología y vacunas» y reproducción «Reproducción vegetativa» en computador).

**Cambio.** `bio.css`: las dos caras se apilan en la misma celda de una
rejilla, de modo que la tarjeta toma la altura de su cara más larga; el reverso
fluye como un párrafo, y las tarjetas de una misma fila quedan de la misma
altura. Aplica a todas las tarjetas del sitio. `?v=16` de `bio.css` y
`sw.js` → `bionom-v30`.

**Verificación.** 0 caras desbordadas en los 11 módulos a 390 y 1366 px; las
tarjetas se siguen volteando. Recargar con Ctrl+F5.

## Versión 2.14 — 11 de noviembre de 2026 · Los deslizadores ya no mueven la página en el celular

**Contexto.** El docente reportó que en el celular, al usar un deslizador (por
ejemplo, el tiempo en la campana de Priestley), la página bajaba sola e impedía
ver la figura completa.

**Causa.** El ajuste de contigüidad espacial de la versión 2.13 (`bio.js`)
desplaza la página hasta la explicación que aparece después de un toque. Mover
un deslizador también contaba como toque. Reproducido con Playwright: el de
ósmosis bajaba la página 713 píxeles.

**Cambio.** `bio.js`: el ajuste ya no actúa cuando se toca un deslizador, una
casilla, un menú o un campo de texto; solo con figuras y botones. `?v=15` de
`bio.js` en las páginas y `sw.js` → `bionom-v29`.

**Verificación.** Deslizadores de célula (aumento, ósmosis, Priestley),
reproducción, evolución, regiones y ambiente: 0 píxeles de desplazamiento. Al
tocar una figura en célula, división, reinos, sistemas y regiones la
explicación sigue quedando a la vista. Recargar con Ctrl+F5.

## Versión 2.13 — 11 de noviembre de 2026 · Auditoría biológica y didáctica (principios de Mayer)

**Contexto.** El docente pidió una auditoría que verificara que todo el
contenido sea biológicamente correcto y que el sitio cumpla los principios del
aprendizaje multimedia de Mayer. El informe completo está en
`AUDITORIA_2026-11.md`.

**Qué se revisó.** Los 10 módulos y la portada (incluidos los textos escondidos
en el código), las 536 preguntas del juego, las 400 preguntas Saber 11, las
lecturas del panel docente, las 400 palabras con pistas del ahorcado y la sopa,
y las ilustraciones del embarazo. La didáctica se midió con Playwright en
computador y celular.

**Correcciones biológicas (28 grupos).** ATP de la respiración (30 a 32, no 36
o 38) en la teoría, el juego y el ahorcado; ciclo de Calvin y de Krebs; origen
de las vacunas; acción de la penicilina; manglares; título del laboratorio de la
papa; el polen no es un gameto; combinaciones 2²³ en la meiosis; **semanas del
embarazo unificadas** (todas en semanas de embarazo, con nota que explica la
diferencia con las semanas desde la fecundación), tamaños, latido y momento en
que se distingue el sexo en la ecografía; definición de cordados; paramecio en
el mapa de 7 reinos; Linneo; nodo sinusal del corazón; arterias pulmonares;
médula ósea del adulto; marsupiales de Colombia; *Monquirasaurus boyacensis*;
resistencia a antibióticos; ADN compartido con el gorila (98,3 %); fijismo hasta
el siglo XIX; respiración de las bacterias; efectos de El Niño; páramos de
Panamá; «arvejas»; 30 billones de células en todo el sitio; preguntas del banco
sobre plantas y sobre el tamaño de las regiones.

**Mejoras didácticas.**
- **Contigüidad temporal** (`narracion.js`): la narración lee solo lo que está
  en pantalla, no los pasos ni las pestañas ocultas.
- **Contigüidad espacial en el celular** (`bio.js`): al tocar una figura, la
  página se desplaza hasta su explicación (antes quedaba fuera de la pantalla en
  sistemas y regiones).
- **Preentrenamiento**: recuadro «🔑 Antes de empezar: palabras clave» al
  comienzo de los 10 módulos (`.pre-claves` en `bio.css`).
- **Práctica con retroalimentación**: 2 chequeos nuevos en regiones (que no
  tenía ninguno), 2 en ambiente y 1 de meiosis en división.

**Archivos.** Los 10 módulos, `index.html`, `embrion-fig.js`, `banco.js`,
`ahorcado-datos.js`, `docente-datos.js`, `bio.js`, `bio.css`, `narracion.js`,
`sw.js` (`bionom-v28`) y `?v=` de las páginas; nuevo `AUDITORIA_2026-11.md`.

**Verificación.** Las 13 páginas cargan sin errores ni desbordes a 1366 y
390 px; el banco no da avisos; los chequeos nuevos, las palabras clave, la
narración y el desplazamiento en el celular se probaron funcionando.

**Pendiente** (recomendaciones del informe): grabar la voz del docente para la
narración, narrar paso a paso las animaciones y leer completas las preguntas
abiertas y el Detective del panel docente. Recargar con Ctrl+F5.

## Versión 2.12 — 11 de noviembre de 2026 · Fotos reales en célula, división, sistemas, ecosistemas y ambiente

**Contexto.** El docente pidió seguir con las fotos de bancos libres (con su
cita APA debajo) en sistemas, ecosistemas, ambiente y división celular, y que
en célula, mitosis y meiosis también hubiera imágenes reales además de las
animaciones.

**Cambios.** 44 fotos nuevas en `img/fotos/` y sus citas en `fotos-datos.js`
(fuentes: Wikimedia Commons por Openverse, iNaturalist y Flickr).
- `celula.html`: bacterias frente a células eucariotas; células de mejilla,
  de cebolla y de *Elodea* con cloroplastos (animal vs. vegetal); al tocar
  núcleo, aparato de Golgi, cloroplasto, pared o vacuola aparece su foto al
  microscopio; ósmosis con glóbulos rojos y plasmólisis en cebolla morada;
  cloroplastos y estomas en fotosíntesis.
- `division.html`: cromosomas humanos reales; tres fotos de la punta de raíz
  de cebolla con células en distintas fases de la mitosis; meiosis en la antera
  del lirio y tétradas de polen; células de cáncer (HeLa) y cariotipo con
  trisomía 21.
- `sistemas.html`: micrografías de los cuatro tejidos (epitelial, cartílago,
  músculo esquelético, neuronas) y fagocitos (neutrófilo atrapando bacterias,
  macrófago).
- `ecosistemas.html`: humedal Santa María del Lago (Bogotá) para bióticos y
  abióticos; colibrí, bromelia, chigüiro y retamo espinoso en las relaciones
  entre especies; pato andino, garza y tingua bogotana en hábitat y nicho.
- `ambiente.html`: cada región muestra una foto de su problema (glaciar
  Conejeras y gráfica de su retroceso, sequía en La Guajira, inundación,
  incendio forestal, selva talada, corales blanqueados); blanqueamiento en
  océanos; embalse Peñol-Guatapé, paneles solares, carbón del Cerrejón y pozo
  de petróleo en energías.
- `sw.js` (`bionom-v27`), `fotos-datos.js?v=2` en las páginas.

**Verificación.** Playwright a 1366 y 390 px en las 10 páginas con fotos: sin
errores, sin desbordes, todas las fotos montadas con su cita.

**Sin resolver.** No se encontró foto libre útil para: garrapatas en ganado,
erosión costera del Caribe, daños del huracán Iota en Providencia, retrato de
Schleiden. La foto del parque eólico Jepírachi no se pudo descargar (Commons
limitó las descargas). Wikimedia Commons bloquea consultas seguidas (error
429): por eso en varias citas el año aparece como «s. f.». Recargar con
Ctrl+F5.

## Versión 2.11 — 10 de noviembre de 2026 · Fotos reales con cita APA y embriones humanos ilustrados

**Contexto.** El docente pidió quitar la comparación con objetos (emojis) en
«Semana a semana» del embarazo y mostrar cómo se ve de verdad el desarrollo
embrionario humano en sus etapas más importantes. Luego preguntó si se podían
usar imágenes gratuitas de bancos como Pixabay, pidió revisar todo el sitio
para ver qué imágenes podían cambiarse, buscar otros bancos gratuitos, poner
la cita APA debajo de cada imagen y dejar como regla usar imágenes de bancos
libres cuando sea posible.

**Red del entorno.** Se habilitaron Wikimedia Commons, Openverse, iNaturalist
y Flickr. Pixabay quedó habilitado pero no se pudo usar: bloquea programas
automáticos y su buscador pide una clave de API (lo mismo pasa con Unsplash y
Pexels).

**Cambios.**
- `embrion-fig.js` (nuevo): 14 ilustraciones del embrión y el feto humanos
  (cigoto, blastocisto, semanas 4 a 40, fecundación, implantación, placenta,
  parto) con tamaño y peso reales. Reemplazan los emojis de «Semana a semana»
  y acompañan los pasos «De la fecundación al parto».
- `fotos.js` y `fotos-datos.js` (nuevos), carpeta `img/fotos/` (52 fotos,
  3,8 MB): componente de foto con la **cita APA debajo** (autor, año, título,
  tipo, fuente, URL y licencia CC).
- `reproduccion.html`: en «Semana a semana» cada etapa muestra la ilustración
  y debajo «Así se ve en realidad» (cigoto, blastocisto, embriones de 5 y 7
  semanas, ecografías de 12, 20 y 32 semanas, recién nacido). En «El desarrollo
  embrionario», fotos al microscopio de cigoto, 8 células y blastocisto. Se
  recortó el encabezado de las ecografías (una mostraba el nombre de la
  paciente). No se usaron fotos de placenta por ser sangrientas.
- `celula.html`: la línea del tiempo muestra el corcho de *Micrographia*,
  Leeuwenhoek, Schwann, Virchow, Pasteur, el microscopio de Ruska y Margulis.
  Schleiden quedó con emoji: no se encontró un retrato con licencia libre.
- `evolucion.html`: Lamarck, Cuvier, el viaje del Beagle, Wallace, la portada
  de *El origen de las especies* y Mendel en la línea del tiempo; retratos de
  Lamarck y Darwin en la comparación de la jirafa; fotos de las dos formas de
  la polilla *Biston betularia* en la simulación.
- `genetica.html`: retrato de Mendel.
- `reinos.html`: foto de un organismo en cada tarjeta de reino y en el mapa en
  árbol (bacteria, arquea, paramecio, diatomea, hongo, frailejón, jaguar).
- `regiones.html`: las tarjetas de ecosistemas ahora muestran una foto real
  de Colombia (Nevado del Ruiz, páramo de Iguaque, Salento, Apaporis, bosque
  seco de La Guajira, Tatacoa, Vichada, manglar, San Andrés, Ciénaga Grande);
  también al tocar un ecosistema en el mapa. Cada especie amenazada muestra su
  foto (iNaturalist y Flickr).
- `bio.css` (estilos `.foto`, `.fotos`), `sw.js` (`bionom-v26`, nuevos
  archivos), `?v=14` en todas las páginas.
- `CLAUDE.md`: nueva **regla de imágenes** (bancos libres, licencias aceptadas,
  cita APA obligatoria y cómo agregar fotos).

**Verificación.** Playwright a 1366 y 390 px en las seis páginas: sin errores,
sin desbordes, todas las fotos cargan con su cita.

**Pendiente.** Se puede seguir agregando fotos en otros módulos (sistemas,
ecosistemas, ambiente, división celular) siguiendo la regla. Recargar con
Ctrl+F5 para ver los cambios.

## Versión 2.10 — 10 de noviembre de 2026 · Un pollito de verdad al nacer del huevo

### Contexto
En la animación «Ovíparo» de Reproducción, el docente notó que lo que salía
del huevo no parecía la cría de un ave: era solo una bola amarilla.

### Cambios (`repro-anim.js`)
- **Nuevo dibujo `pollito()`:** cuerpo, cabeza con plumón, pico, ojo con
  brillo, ala que se abre y patas, todo con volumen.
- **Cáscara rota en tres piezas:** la parte de abajo, el borde dentado
  delante del pollito y el casquete de arriba, que sale volando y gira.
- **Paso 3 de «Ovíparo»:** primero el huevo tiembla y se agrieta; después el
  pollito se asoma, crece y abre el ala mientras el casquete cae. El texto
  ahora menciona el «diente de huevo».
- **Paso 4 de «Aves»:** el mismo pollito nace en el nido y el padre llega a
  darle de comer.
- **Versión:** `repro-anim.js?v=9`.

### Verificación
Con Playwright se tomaron capturas al inicio, la mitad y el final de los dos
pasos. No hay errores.

## Versión 2.9 — 10 de noviembre de 2026 · Reinos: mapa de la clasificación en árbol

### Contexto
El docente pidió que, al ver los modelos de 5, 6 y 7 reinos, la clasificación
se muestre como un mapa con las divisiones, y que al tocar cada reino o
dominio aparezcan sus características.

### Cambios (`reinos.html`, sección «Monera: ¿un reino o dos?»)
- **Mapa de la clasificación:** árbol en SVG debajo de los botones de modelo.
  Cambia con el modelo elegido y sus cajas aparecen con una animación corta:
  - **5 reinos:** Seres vivos → Procariotas / Eucariotas → reinos.
  - **6 reinos:** Monera se parte en Eubacteria y Archaea.
  - **7 reinos:** además, Protista se parte en Protozoa y Chromista.
  - **3 dominios:** Seres vivos → Bacteria / Archaea / Eukarya → reinos.
- **Al tocar una caja** (también con el teclado), el panel de al lado muestra
  sus características: célula, número de células, nutrición, pared y ejemplos
  colombianos. Son 15 cajas con ficha, entre reinos, dominios, procariotas y
  eucariotas.
- **En el celular:** el árbol se desliza de lado, con `svg.ancha` de
  `bio.js`. La vista de cajas de «Tres dominios» ya no se sale de la pantalla.

### Verificación
Con Playwright se revisaron los cuatro modelos en computador y en celular:
- Sin errores.
- Sin desbordes.
- Sin cajas encimadas.

## Versión 2.8 — 10 de noviembre de 2026 · Reinos: el modelo de 7 reinos

### Contexto
El docente pidió agregar en Reinos la otra división de la que se habla: la de
7 reinos.

### Cambios (`reinos.html`)
- **Historia de la clasificación:** nuevo botón «2015 · Ruggiero y
  Cavalier-Smith: 7 reinos». Son Bacteria, Archaea, Protozoa, Chromista,
  Fungi, Plantae y Animalia; es la clasificación del Catálogo de la Vida.
- **Sección «Monera: ¿un reino o dos?»:**
  - Nuevo botón «Modelo de 7 reinos» en la comparación de modelos.
  - Nueva tarjeta «¿Y el modelo de 7 reinos?»: explica por qué Protista era
    un «cajón de sastre» y cómo se parte en Protozoa (amebas, euglenas,
    tripanosoma del Chagas) y Chromista (algas pardas, diatomeas, paramecio,
    plasmodio y la gota de la papa, *Phytophthora*), y que la ciencia se
    corrige con nuevas evidencias.
- **Reto «¿A qué reino pertenece?»:**
  - Se escoge entre 5, 6 o 7 reinos.
  - Con 7 aparecen las cajas Bacteria, Archaea, Protozoa y Chromista.
  - Se agregaron ameba, tripanosoma y diatomea; ahora son 15 fichas.
- La introducción de «Los cinco reinos» menciona también el modelo de 7.

### Verificación
Con Playwright, en computador y celular:
- Sin errores.
- El reto con 7 reinos se resolvió completo: 15 de 15, sin errores.

## Versión 2.7 — 10 de noviembre de 2026 · La cuadrícula ya no llena media hoja ni la hoja entera

### Contexto
El docente pidió evitar hojas que queden con media página, o la página entera, solo de cuadrícula.

### Cambios
- **`docente-app.js` (`llenarHoja`):** la cuadrícula de las preguntas abiertas sigue creciendo para usar el espacio libre, ahora con límites:
  - Cada cuadrícula crece como máximo hasta **10 cuadros** (unos 5 cm); antes eran 26, casi media hoja.
  - Entre todas no pasan del **45 % del alto** de la hoja. Si una hoja trae muchas preguntas abiertas, cada una conserva su espacio mínimo, pero no crece más.
  - En las hojas sin preguntas abiertas, el recuadro de «Notas» o «Borrador» tiene como máximo **5 cuadros** y solo aparece si caben al menos 3. Antes llenaba todo el espacio vacío, y por eso aparecían hojas casi enteras de cuadrícula.
  - El espacio que sobra queda en blanco.
- **Versión:** `?v=13` y `bionom-v24`.

### Verificación
Con Playwright se revisaron, una por una, las hojas de evaluación, taller y guía con cada uno de los 10 temas, con 3 temas y con los 10 juntos, en tres configuraciones (pocas, muchas y ninguna pregunta abierta, con y sin actividades).
- Antes, 143 hojas tenían más del 40 % de cuadrícula, con casos de hasta 84 %.
- Ahora ninguna hoja pasa del 50 %, salvo una hoja de evaluación con 6 preguntas abiertas seguidas, donde cada una conserva su espacio mínimo para responder.
- Ninguna hoja se desborda y no hay errores.

### Pendiente
Ninguno.

---

## Versión 2.6 — 10 de noviembre de 2026 · Cuadrícula de cuaderno en las preguntas abiertas

### Contexto
El docente pidió que las preguntas abiertas tuvieran cuadrícula, igual que en ChromaNom, en lugar de renglones.

### Cambios
- **`docente-app.js`:** las preguntas abiertas llevan una cuadrícula de cuaderno (cuadros de 18,9 px, unos 5 mm), en lugar de renglones. Aplica a:
  - análisis e indagación de los talleres y de la sesión 3 de la guía;
  - las preguntas abiertas de la evaluación;
  - las preguntas para activar de la sesión 1 y la síntesis de la sesión 2.

  Como en ChromaNom, después de paginar la cuadrícula se estira, un cuadro a la vez y en ronda (máximo 26 cuadros), hasta llenar el espacio libre de la hoja. Si una hoja no tiene cuadrículas y le sobra espacio, se agrega abajo un recuadro de «Notas» («Borrador (no se califica)» en las evaluaciones). Verdadero o falso y respuesta corta siguen con su renglón.
- **`docente.html`:** estilos `.cuad` (los mismos de ChromaNom, también al imprimir) y `.notas-tit`.
- **Versión:** `?v=12` y `bionom-v23`.

### Verificación
Con Playwright se generaron evaluación, taller y guía con un tema y con los 10 temas. Las cuadrículas llenan la hoja, ninguna hoja se desborda y no hay errores.

### Pendiente
Ninguno.

---

## Versión 2.5 — 10 de noviembre de 2026 · Selección múltiple a doble columna en evaluaciones, talleres y guías

### Contexto
El docente pidió que las preguntas de opción múltiple de las evaluaciones y los talleres salieran a doble columna, como en ChromaNom, para aprovechar mejor la hoja.

### Cambios
- **`docente-app.js`:** igual que en ChromaNom, las preguntas de selección múltiple se agrupan en un contenedor de dos columnas en cada hoja. Si la siguiente pregunta no cabe, pasa a otra hoja con su propio contenedor. Aplica a:
  - las preguntas tipo Saber 11 de las evaluaciones y de la guía;
  - la selección múltiple de los talleres y de la sesión 3 de la guía;
  - las hojas de clave.

  El título de la sección va arriba, a todo lo ancho. Verdadero o falso, respuesta corta, ordenar, análisis y actividades siguen a una columna.
- **`docente.html`:** estilos `.cols2` (dos columnas con línea divisoria; cada pregunta no se parte entre columnas) y opciones en una sola columna dentro de cada pregunta.
- **Versión:** `?v=11` y `bionom-v22`.

### Verificación
Con Playwright se generaron evaluación, taller y guía con un tema y con los 10 temas. Hay hojas a doble columna, ninguna hoja se desborda y no hay errores.

### Pendiente
Ninguno.

---

## Versión 2.4 — 10 de noviembre de 2026 · 40 o más en cada sección del panel docente, por tema; División celular como tema

### Contexto
El docente pidió aumentar las preguntas de cada tema y de cada sección del panel docente a **al menos 40**. Pidió además que fueran de nivel adecuado para secundaria y que se relacionaran directamente con lo que enseña cada módulo de BioNom.

### Cambios
- **División celular pasa a ser tema**, ya que es un módulo del sitio (versión 2.2). Queda en el Juego, en las guías (sesiones 1 y 2, mapa de ideas y «Puedo…»), en todas las pestañas del panel y en `bionom-analytics.gs`.
- **Cuántas hay ahora en cada uno de los 10 temas:**

  | Sección | Antes por tema | Ahora por tema |
  |---|---|---|
  | Preguntas del Juego (talleres y guías) | 41-42 | 45-66 (536 en total) |
  | Preguntas cortas para el laberinto | 16-32 | 40-42 |
  | Preguntas tipo Saber 11 | 10 | 40 (400 en total) |
  | Preguntas abiertas | 3 | 40 (400 en total) |
  | Palabras de ahorcado, sopa, crucigrama y criptograma | 10-12 | 40 (400 en total) |
  | Detective | 1 historia de 8 frases dudosas | 5 historias = 40 frases dudosas |

  - Las preguntas nuevas del Juego también tienen 2 pistas y explicación completa.
  - Cada palabra nueva tiene 3 pistas, y ninguna palabra se repite en todo el banco.
  - Todo sale de las secciones de cada módulo (por ejemplo, en Célula: historia, partes, transporte, ósmosis, laboratorio de las papas y fotosíntesis).
- **Archivos:**
  - `banco.js`: tema nuevo en `TEMAS_JUEGO` y preguntas nuevas al final.
  - `ahorcado-datos.js`: grupo nuevo y palabras al final.
  - `docente-datos.js`: tema División celular, Saber 11, abiertas y detective al final.
  - `juego.html`: enlace «Repasar en División celular».
  - `docente.html`: casilla de División celular en el laberinto.
  - `docente-app.js`: la autoevaluación se parte en bloques de 12 filas, porque con los 10 temas juntos no cabía en una hoja.
  - `bionom-analytics.gs`: «División celular» en `TEMAS_PRINCIPALES`.
- **`CLAUDE.md`:** queda escrita la meta de 40 por tema y sección, y qué hay que tocar si se agrega un tema.
- **Versión:** `?v=10` y `bionom-v21`.

### Verificación
Con Playwright, en cada uno de los 10 temas:
- La evaluación con 30 preguntas Saber y 10 versiones no desborda ninguna hoja.
- El laberinto se arma.
- El crucigrama tiene 40 palabras y el detective 5 historias.
- La guía con los 10 temas juntos (23 hojas) tampoco desborda.
- El Juego funciona con el tema División celular, también en crucigrama.
- No hay errores en ninguna página.

Un control automático también revisó:
- Que no hubiera palabras ni preguntas repetidas.
- Que ninguna pista dijera la respuesta.
- Que las historias tuvieran 8 frases dudosas, con máximo 3 por párrafo.

### Pendiente
- **`bionom-analytics.gs`** cambió (tema nuevo). Como el Modo Estudiante está desactivado hasta 2027, no hace falta hacer nada ahora. Cuando se active, hay que copiar el `.gs` actualizado al editor de Apps Script y crear una nueva versión de la implementación.
- El mapa conceptual sigue siendo uno por tema. Cada versión deja en blanco recuadros distintos, con miles de combinaciones posibles.

---

## Versión 2.3 — 10 de noviembre de 2026 · Panel docente completo como el de IonNom y ChromaNom; sin Orientaciones

### Contexto
El docente sentía el modo docente de BioNom incompleto frente a IonNom y ChromaNom: le faltaban las actividades interactivas y los tipos de documento que tienen los otros sitios. También pidió quitar la pestaña de Orientaciones.

### Cambios
- **`docente.html`:** se rehízo con 10 pestañas, como los otros sitios.
  - 📘 Guías, ✏️ Talleres y 📝 Evaluaciones.
  - 🧭 Laberintos, 🔤 Crucigramas, 🔠 Ahorcado y 🔍 Sopa de letras.
  - 🔐 Criptograma, 🗺️ Mapa conceptual y 🕵️ Detective biológico.
  - **Se quitó la pestaña Orientaciones.** Los pasos para activar el Modo Estudiante pasaron a `README.md`, para no perderlos, y `juego.html` remite allí.
- **`docente-app.js`** (nuevo): la lógica de guías, talleres y evaluaciones, con varias versiones, código para repetir hojas, hoja carta paginada y hojas de clave para el docente.
  - **Guía de 4 sesiones:**
    - Sesión 1, aprendizajes previos: ¿sabías que…?, la biología en contexto local, nacional y global, la vida diaria y preguntas para activar.
    - Sesión 2, información: lectura, mapa de ideas y síntesis.
    - Sesión 3, trabajo práctico: preguntas del Juego y actividades.
    - Sesión 4: autoevaluación «Puedo…».
    - La evaluación tipo Saber 11 va en hojas aparte, una versión distinta para cada fila.
  - **Taller:** selección múltiple, verdadero o falso, respuesta corta, ordenar y análisis. Además, actividades dentro del taller: sopa de letras, ahorcado, criptograma genético, mapa conceptual con huecos y detective.
  - **Evaluación tipo Saber 11:** preguntas con contexto colombiano y 4 opciones barajadas por versión, más preguntas abiertas. Lleva hoja de respuestas de burbujas y clave.
- **`docente-datos.js`** (nuevo, solo contenido de biología) para los 9 temas:
  - Sesión 1 y Sesión 2 (4 párrafos de lectura y mapa de ideas) y los «Puedo…» de la autoevaluación.
  - **90 preguntas tipo Saber 11** (10 por tema).
  - Preguntas abiertas. Las que estaban dentro de `docente.html` se movieron aquí y se agregaron las de Reproducción.
  - **9 historias del detective biológico**: una por tema, con 8 frases dudosas y como máximo 3 por párrafo.
- **`laberinto.js`** (nuevo): copia del de ChromaNom con un solo modo. Cada casilla es una pregunta corta del Juego (selección múltiple o verdadero/falso). Se puede imprimir con versiones y clave, jugar en pantalla y verificar la ruta de un estudiante.
- **`crucigrama.js`** (nuevo): crucigramas de 6 a 14 palabras con las palabras de `ahorcado-datos.js`.
  - Las pistas pueden ser la 1, la 2 o la 3, o un banco de palabras.
  - Hojas con versiones y clave.
  - Modo clase que se resuelve en pantalla con las 3 comprobaciones del Juego.
- **`extras.js`** (nuevo en BioNom; es el mismo archivo de ChromaNom e IonNom):
  - Ahora acepta `window.EXTRAS_SITIO` para cambiar los textos a «biología» y «detective biológico».
  - En BioNom, el **criptograma genético** cifra cada letra como un codón del ARN mensajero; se descifra con la tabla del código genético y el código de una letra de los aminoácidos. La tabla puede ir impresa en la hoja. Las letras que no son código de ningún aminoácido (B, J, O, U, X, Z, Ñ) se regalan.
  - Sin ese ajuste, ChromaNom e IonNom siguen exactamente igual.
- **`retos.js`:** nueva función `RETOS.armarCrucigrama` con azar con semilla, para que el mismo código dé el mismo crucigrama. Se cambió el ícono del ahorcado por 🔠, porque 🪢 es un emoji nuevo que no se ve en Windows.
- **`actividades.css`:** estilos de la casilla de codón y de la tabla del código genético.
- **Versión:** `?v=9` y `bionom-v20`, con los 5 archivos nuevos en la caché y sin repetidos.
- **`README.md` y `CLAUDE.md`:** arquitectura del panel docente y pasos del Modo Estudiante.
- Esta sesión trabajó en paralelo con las versiones 2.1 (Reproducción animada) y 2.2 (módulo División celular). Sus cambios se conservaron; esta versión solo suma el panel docente.

### Verificación
Con Playwright se revisaron las 10 pestañas, con hojas y sin errores.
- La guía con los 9 temas (22 hojas), el taller con todas las actividades y la evaluación no desbordan ninguna hoja.
- El laberinto se arma con cada uno de los 9 temas.
- Funcionan los modos clase de crucigrama, criptograma, detective y laberinto.
- ChromaNom e IonNom siguen mostrando «Criptograma químico» y «Detective químico» sin errores.

### Pendiente
- Ningún paso manual: no se tocó `bionom-analytics.gs`.
- Las palabras de ahorcado, crucigrama, sopa y criptograma siguen siendo 10-12 por tema. Si el docente quiere más variedad en 20 versiones, conviene ampliar `ahorcado-datos.js`.

---
## Versión 2.2 — 10 de noviembre de 2026 · Módulo propio de división celular

### Contexto
El docente consideró que la mitosis y la meiosis deben tener su propia
sección, después de La célula y antes de Reproducción.

### Cambios
- **`division.html` (nuevo): «División celular: mitosis y meiosis».** Va en el
  menú justo después de La célula. Tiene siete secciones:
  1. **Cromosomas:**
     - Cromosoma interactivo: cromátidas, centrómero, brazos, genes y ADN
       enrollado.
     - Cariotipo humano de 23 parejas (mujer XX / hombre XY), con 2n y n.
     - Chequeo rápido.
  2. **Ciclo celular:** diagrama circular G1, S, G2 y M, que se toca, con los
     puntos de control.
  3. **Mitosis:** la animación por fases que estaba en La célula, el truco
     «ProMeAnaTe», para qué sirve y un chequeo.
  4. **Citocinesis:** animación del surco en la célula animal y de la placa
     celular en la vegetal.
  5. **Meiosis:** la animación con los alelos A, a, B y b que estaba en
     Genética (con «Otra orientación»), su relación con Mendel y las
     combinaciones posibles.
  6. **Mitosis vs. meiosis:** tabla y clasificador.
  7. **Cuando la división falla:** cáncer y síndrome de Down (no disyunción),
     con un cariotipo con trisomía 21.
- **`celula.html`:** la sección 10 queda como tarjeta que lleva al módulo
  nuevo. Su «Siguiente» ahora es División celular.
- **`genetica.html`:** la sección 05 queda como la idea clave «La meiosis
  explica las leyes de Mendel», con enlace a la meiosis paso a paso.
- **Otros archivos:**
  - `reinos.html`: su «Anterior» ahora es División celular.
  - `reproduccion.html`: enlaza a `division.html#meiosis`.
  - `bio.js`: el menú incluye el módulo.
  - `index.html`: la portada tiene la tarjeta del módulo.
  - `sw.js`: el caché incluye la página.
- **Versiones:** `bionom-v19` y `?v=8`.

### Verificación
Con Playwright:
- Revisión de la sintaxis de todos los scripts de las páginas tocadas.
- Capturas de cada sección en computador y celular.
- No hay errores ni desbordes.

## Versión 2.1 — 10 de noviembre de 2026 · Reproducción animada y desarrollo embrionario

### Contexto
Al docente la explicación de «¿Cómo se reproduce cada grupo?» le pareció
sosa: pidió una animación que muestre lo básico del proceso. También pidió:
- Explicar los tipos de desarrollo embrionario con sus ventajas y
  desventajas.
- Acompañar el paso de la flor al fruto con imágenes de un caso real.

### Cambios
- **`repro-anim.js` (nuevo):** motor de animaciones con volumen. No son
  modelos 3D reales: se descartaron porque necesitarían una librería pesada
  que no funciona sin internet en la app instalada.
  - Dibujos en SVG con degradados de luz, brillos y sombras.
  - Cada animación avanza sola paso a paso, con un texto por paso.
  - Botones ⏮ ⏸ ⏭ y puntos para saltar a un paso.
  - Solo se mueve cuando está en pantalla.
  - Respeta la opción «reducir movimiento» del sistema.
  - 25 animaciones:
    - Una por cada uno de los 18 grupos: bacterias, protistas, hongos,
      musgos, helechos, gimnospermas, angiospermas, poríferos, cnidarios,
      platelmintos, moluscos, artrópodos, equinodermos, peces, anfibios,
      reptiles, aves y mamíferos.
    - Café (de la flor al fruto).
    - Etapas del embrión (cigoto, segmentación, mórula, blástula, gástrula
      con sus tres capas).
    - Ovíparo, ovovivíparo, vivíparo, desarrollo directo e indirecto.
  - Cada animación usa nombres de degradado propios. Si se comparten, una
    animación escondida en otra pestaña deja sin color a las demás: así pasó
    al probar.
- **`reproduccion.html`:**
  - «En cada grupo»: al tocar un grupo se ve su animación y debajo la
    explicación; arranca con Bacterias.
  - Nueva sección **03 El desarrollo embrionario**: animación de las primeras
    etapas y tabla de las tres capas. Pestañas Ovíparo, Ovovivíparo y
    Vivíparo, y luego Directo e Indirecto, cada una con su animación,
    ejemplos, ventajas y desventajas, más un chequeo rápido.
  - Las tarjetas «Conceptos de la reproducción sexual» se cambiaron por
    «Fecundación externa / interna», porque el resto ya lo cubre la sección
    nueva.
  - «De la flor al fruto»: el texto del paso a paso se cambió por el caso real
    del café (floración, polinización, fecundación, la cereza que madura en
    unos 8 meses y los granos que son las semillas), con animación y lista.
  - Las secciones siguientes se renumeraron (04 a 09).
- **Versiones:** `bionom-v17` y `?v=7`; `repro-anim.js` agregado al caché.

### Verificación
Con Playwright:
- Se dibujaron los 97 pasos de las 25 animaciones y se revisaron en imagen.
- La página no tiene errores y no se desborda en computador (1366 px) ni en
  celular (390 px).

## Versión 2 — 10 de noviembre de 2026 · Juego: 3 intentos con pistas, 40 preguntas por tema, crucigrama, sopa y ahorcado

### Contexto
El docente pidió revisar que en todos los juegos el estudiante tenga siempre 3 oportunidades para responder, con pistas progresivas que no regalen la respuesta, y que al final se explique completa la respuesta correcta. También pidió integrar como secciones del juego crucigramas de 10 palabras, sopas de letras de 10 palabras y ahorcado, con un tiempo proporcional a la dificultad de cada uno. Aclaró que cada sitio es único: los bancos de preguntas y de palabras no se comparten, solo las reglas. Para BioNom pidió además subir el banco de preguntas a al menos 40 por tema.

### Cambios
- **`retos.js`** (archivo nuevo; el mismo en ChromaNom, IonNom —en `assets/`— y BioNom). Solo tiene **reglas**, ningún banco: cada sitio le pasa su propio banco de preguntas y su propio `BANCO_AHORCADO`.
  - **3 intentos con pistas progresivas:**
    - 1.er error → la opción elegida se descarta y aparece la pista 1, la más general (qué revisar).
    - 2.º error → pista 2, más concreta.
    - 3.er error → se cierra la pregunta con la explicación completa y la lista de intentos equivocados.
    - Las pistas salen de las pistas propias de la pregunta o de su explicación, con las palabras de la respuesta tapadas (▢▢▢). Se verifica que ninguna pista contenga la respuesta.
    - Puntos: 100 % al primer intento, 50 % al segundo y 20 % al tercero.
    - Excepción: si la pregunta solo tiene 2 o 3 opciones, hay un intento menos que opciones (en verdadero/falso, un solo intento), porque si no, la última oportunidad sería regalada.
  - **Crucigrama de 10 palabras:** palabras conectadas, sin palabras «accidentales» en los cruces. Hay 3 comprobaciones: después de cada una, las palabras que siguen mal reciben la pista siguiente, y en la segunda se regala su primera letra. Puntos por palabra: 10, 5 y 2. Al final, cada palabra con su explicación (sus 3 pistas).
  - **Sopa de letras de 10 palabras:** el estudiante no ve la palabra sino su pista y el número de letras. Puede pedir hasta 3 pistas por palabra; con la tercera parpadea la primera letra en la cuadrícula. Se marca arrastrando o tocando la primera y la última letra. Cada palabra aparece una sola vez.
  - **Tiempo proporcional a la dificultad**, con su propio reloj:
    - Crucigrama: 22 s por palabra + 4 s por letra (entre 4 y 15 min; con 10 palabras, unos 9 a 11 min).
    - Sopa: 20 s por palabra + 2 s por letra + el tamaño de la cuadrícula (unos 6 a 8 min).
    - Ahorcado: 45 s + 10 s por letra distinta + 2 s por letra (entre 1:15 y 4 min por palabra).
  - Los paneles del crucigrama y de la sopa tienen fondo claro propio, así que se leen bien también en modo oscuro.
- **`banco.js`:**
  - Pasó de 223 a **372 preguntas**: entre 41 y 42 en cada uno de los 9 temas, incluido Reproducción, el módulo nuevo de la versión 1.3. Antes había entre 20 y 30 por tema.
  - Las 149 preguntas nuevas son de los mismos cuatro tipos (opción múltiple, verdadero/falso, escribir y ordenar) y hay muchos ejemplos de Colombia.
  - **Todas** las preguntas (salvo las de verdadero/falso, que tienen un solo intento) tienen ahora 2 pistas escritas a mano en el campo `p`: la 1 general y la 2 más concreta, sin la respuesta.
  - Todas tienen una **explicación completa** en `exp`, que dice por qué la respuesta es correcta. Antes muchas eran de una línea, como «Es la ósmosis.».
  - Las pistas y explicaciones de las preguntas que ya había se agregan con `BIO_AJ`, que las busca por el comienzo del enunciado; las nuevas se agregan con `BIO_NUEVAS`. Las dos funciones están al final del archivo.
- **`juego.html`:**
  - Nuevo paso «2 · ¿Cómo quieres jugar?», con cuatro secciones: ❓ Preguntas, 🔤 Crucigrama, 🔍 Sopa de letras y 🪢 Ahorcado (10 palabras). Las palabras salen de `ahorcado-datos.js` y del tema escogido; si el tema no alcanza, se completan con palabras de otros temas de BioNom.
  - En las preguntas:
    - Opción múltiple: 3 intentos.
    - Escribir: 3 intentos; la pista 2 dice además cuántas palabras tiene la respuesta y con qué letra empieza.
    - Ordenar: 3 intentos; la pista 1 dice cuántos elementos están en su lugar y en la 2 esos quedan fijos.
    - Verdadero/falso: un intento.
    - Al final aparece el recuadro «📘 Explicación completa», con la respuesta correcta, la explicación y los intentos equivocados.
  - Los resultados (y el envío al docente, cuando se active) cuentan cada palabra del crucigrama o de la sopa como una pregunta. En la hoja, la sección se anota en «grupo» («La célula · Crucigrama»).
- **Versión:** `?v=6` en todas las páginas y `bionom-v15` en `sw.js` (con `retos.js` en la caché).
- **Modo Estudiante:** sigue desactivado (versión 1.1). Cuando se active en 2027, el envío ya cuenta cada palabra del crucigrama o de la sopa como una pregunta.
- **`CLAUDE.md`:** `retos.js` y el nuevo formato del banco, en la tabla de arquitectura.
- Esta sesión empezó en paralelo con las versiones 1.1 a 1.3. Sus cambios se conservaron: el módulo Reproducción, el Modo Estudiante desactivado y los ajustes del celular. Solo se sumaron los de esta versión.

### Verificación
Con Playwright (390 px y 1280 px):
- Se fallaron preguntas de los cuatro tipos y aparecieron las pistas correctas.
- Crucigrama y sopa se resolvieron completos (10 de 10).
- El ahorcado muestra las pistas al 2.º y 4.º fallo.
- El generador docente cuenta 41-42 preguntas por tema (9 temas).
- No hay errores en ninguna página.
- Un control automático confirmó que ninguna pista escrita a mano contiene la respuesta.

### Pendiente
- Ningún paso manual para el juego. No se tocó `bionom-analytics.gs`.
- Las palabras del ahorcado, el crucigrama y la sopa (`ahorcado-datos.js`) siguen siendo 10-12 por tema, con pistas cortas. Si el docente quiere crucigramas de un solo tema sin mezclar, convendría ampliarlas.

---

## Versión 1.3 — 10 de noviembre de 2026 · Revisión en celular y reto de 5 o 6 reinos

### Contexto
El docente pidió revisar los íconos y el tamaño de las imágenes para que se
vean bien en el celular y en el computador. También pidió que en el reto
«¿A qué reino pertenece?» se escoja si se trabaja con 5 o con 6 reinos.

### Revisión
Se tomaron capturas en celular (390 px) de todas las secciones de las 12
páginas y se midió en computador (1366 px):
- Ninguna página se desborda de lado.
- No quedan emojis que Windows no dibuje.

### Cambios
- **Gráficas en el celular:** las gráficas (polillas, ciclo menstrual, CO₂,
  emisiones, anticuerpos, azúcar en la sangre, deriva genética, poblaciones)
  quedaban diminutas e ilegibles.
  - Ahora conservan 640 px de ancho y se deslizan de lado, con el aviso
    «← desliza para ver toda la figura →».
  - Lo hace `bio.js` (función `deslizables`) con todo `canvas` y todo
    `svg.ancha` (por ahora, la red trófica).
- **Tablas en el celular:** tienen un ancho mínimo de 520 px y el aviso
  «desliza la tabla →». Antes la última columna quedaba de una o dos palabras
  por renglón.
- **`.lado`:** las columnas pueden encogerse (`minmax(0,1fr)`), así una figura
  ancha no empuja la página.
- **`reinos.html`:** botones «Con 5 reinos / Con 6 reinos» en el reto.
  - Con 6, Monera se cambia por Eubacteria y Archaebacteria.
  - Se agregaron dos arqueas: la de las salinas de Manaure y la metanógena
    del estómago de la vaca.
- **Versiones:** `bionom-v14` y `?v=5`.

## Versión 1.2 — 10 de noviembre de 2026 · Íconos que no se veían y guisantes gigantes

### Contexto
En el computador del docente (Windows) aparecían rectángulos negros en lugar
de algunos íconos. Por ejemplo, el ejemplo del átomo (pulmones), el ícono de
Organelo y el de Sistemas. La bandera de Colombia salía como «CO». En
Genética, los guisantes del experimento de Mendel y del cuadro de Punnett se
veían enormes y no dejaban ver los cruces.

### Causa
- Esos íconos son emojis recientes (versión 12 o posterior, por ejemplo 🫁 🫀
  🫘 🫧 🪸 🩸 🟢) que las versiones de Windows anteriores no saben dibujar.
- Windows no dibuja ningún emoji de bandera.
- Los guisantes son dibujos de tamaño fijo, pero el estilo general `.fig svg`
  los estiraba a todo el ancho del recuadro.

### Cambios
- **Todas las páginas, `bio.js`, `banco.js` y `ahorcado-datos.js`:** cada emoji
  reciente se cambió por uno antiguo equivalente: ❤️ 🌬️ ⚙️ 🌰 💧 🐠 🔴 💛
  💚 ⚕️ 🧑, etc. El nivel Organelo usa ⚙️.
- **Bandera de Colombia:** se dibuja con CSS (clase `.co` en `bio.css`). En los
  textos de los dibujos del ahorcado se usa 🗺️. Las banderas de Francia e
  Inglaterra de Lamarck y Darwin se cambiaron por texto.
- **`genetica.html`:** `.fig svg[width]` conserva el tamaño propio de los
  guisantes y las flores.
- **Versiones:** `bionom-v13` y `?v=4`.

### Regla para el futuro
No usar emojis de banderas ni emojis posteriores a la versión 11; antes de
agregar uno, revisar que se vea en Windows 10.

## Versión 1.1 — 10 de noviembre de 2026 · Modo Estudiante desactivado

### Contexto
El docente pidió desactivar por ahora el Modo Estudiante: lo configurará en
2027.

### Cambios
- `juego.html`:
  - Nueva constante `MODO_ESTUDIANTE_ACTIVO=false`, que oculta las pestañas
    «Modo libre / Modo Estudiante»; el juego funciona solo en modo libre.
  - Todo el código del Modo Estudiante sigue en el archivo, sin borrar.
  - Se quitó la mención del Modo Estudiante en la introducción y en la
    descripción de la página.
- `index.html`: la tarjeta del Juego ya no menciona el Modo Estudiante.
- `docente.html`: Orientaciones avisa que el modo está desactivado hasta 2027
  y explica qué línea cambiar.

### Pasos pendientes (2027)
1. Cambiar `MODO_ESTUDIANTE_ACTIVO` a `true` en `juego.html`.
2. Seguir los pasos de la Versión 1 para desplegar `bionom-analytics.gs` y
   pegar la URL en `APPS_SCRIPT_URL`.

## Versión 1 — 10 de noviembre de 2026 (creación del sitio)

### Qué pidió el docente y por qué
El docente quiso un sitio nuevo de **biología**, hermano de IonNom (química
inorgánica) y ChromaNom (química orgánica), que tomara lo mejor de los dos:
- Explicaciones muy interactivas.
- Juego con Modo Estudiante.
- Generador de material para la clase.
- Aplicación instalable en el celular.

Todo debía organizarse alrededor de un **mapa de los niveles de organización**.
Pidió estos temas: la célula (historia, tipos y partes), los reinos, los
sistemas, la genética mendeliana y molecular, la evolución y los ecosistemas,
en general y por regiones de Colombia, con un mapa interactivo.

Durante la sesión pidió además:
1. El nombre **BioNom** y el repositorio `hbarcenasm863/BIONOM`.
2. Usar su logo (guacamaya con «BioNom») y su ícono para la app.
3. Que el mapa de niveles empezara **arriba** (1. Átomo).
4. Que Átomo y Molécula enlazaran a IonNom: Teoría atómica, Enlace químico y
   Nomenclatura.
5. En Reinos, explicar la diferencia entre **Monera** y la división en
   **arqueas y eubacterias**.
6. Dibujos del cuerpo humano **más profesionales**, «menos de niños».
7. Revisar que se cumplan **todos los temas y competencias de biología de los
   aprendizajes priorizados de ciencias naturales** de la SED (documentos de
   secundaria y media), **sin decirlo explícitamente** en el sitio.
8. La clave de respuestas se veía subrayada: se aclaró que es la hoja del
   docente y se hizo más evidente.
9. Un **fondo de plantas únicas de Colombia**, como el de moléculas de
   ChromaNom, y la **marca de agua con el ícono de BioNom** en las hojas
   impresas, como IonNom y ChromaNom.
10. Un módulo completo de **reproducción**: tipos, cómo se da en distintos
    grupos, sistema reproductor humano, embarazo, anticoncepción e ITS.

### Archivos y módulos

**Estructura común**
- `bio.css`: estilos y componentes: chequeo rápido, paso a paso, tarjetas que
  se voltean, pestañas, términos con definición, clasificador, línea del tiempo
  y fondo de plantas.
- `bio.js`:
  - Menú con el logo, barra inferior en el celular (con el control de letra
    dentro de «Más») y pie.
  - Progreso guardado en el dispositivo (`bionom_visitas`, `bionom_secciones`).
  - Lista `MODULOS`, que dice qué niveles trabaja cada módulo.
  - `BIO.clasificar()`.
  - Fondo `#bio-bg`.
- Copiados de ChromaNom y adaptados: `narracion.js` (botón 🔊 Escuchar),
  `text-zoom.js`, `pwa-install.js`, `ahorcado.js`, `sopa.js` y
  `actividades.css`.
- `manifest.json` y `sw.js`: aplicación instalable. Las páginas, el JS y el CSS
  se sirven «red primero». La versión del caché va en `bionom-v12`; las
  páginas piden los archivos con `?v=3`.
- `icons/`:
  - Ícono de la app, favicon y logo (`logo.webp`, `logo.png`).
  - `marca-bionom.png`: el ícono sobre fondo transparente, para la marca de
    agua de las hojas.
- `fondo-plantas.svg`: frailejón, palma de cera, orquídea *Cattleya trianae*,
  pasiflora, bromelia, anturio, helecho arborescente, victoria regia y mangle,
  en trazo fino. Se ven más en los bordes y casi nada en el centro.

**Módulos de contenido**

| Archivo | Contenido |
|---|---|
| `index.html` | Mapa de los 13 niveles, del átomo (arriba) a la biosfera, con 3 recorridos de ejemplo (tu cuerpo, frailejón, jaguar). Bandas química, celular, del organismo y ecológica; línea «aquí empieza la vida». Átomo → IonNom Teoría atómica; Molécula → IonNom Enlace químico, IonNom Nomenclatura y ChromaNom Biomoléculas. Reto de ordenar los niveles y tarjetas de módulos. |
| `celula.html` | Historia (línea del tiempo de 1590 a 1967), experimento de Pasteur, teoría celular, escala de tamaños, procariota/eucariota y animal/vegetal con clasificador, célula interactiva (animal, vegetal y bacteria) con juego «¿quién soy?», transporte de membrana con simulación de partículas, ósmosis, laboratorio virtual de papas (hipótesis, variables, datos con margen de error y gráfica), fotosíntesis y respiración con sus etapas y la campana de Priestley, ciclo celular y mitosis animada, teoría celular en la medicina. |
| `reinos.html` | Taxonomía paso a paso (humano, jaguar, frailejón), nombre científico, historia de la clasificación (2, 3, 5 y 6 reinos y 3 dominios), **Monera frente a arqueas y eubacterias** (tabla, extremófilas, clasificador), los cinco reinos con filtro de características, clave dicotómica y clasificador. |
| `sistemas.html` + `cuerpo.js` | De la célula al sistema, tejidos, cuerpo humano ilustrado (curvas suaves, volumen, líneas guía) con 8 sistemas (incluye el inmune), recorridos animados del bocado y del oxígeno, trabajo en equipo de los sistemas, sistema inmune y vacunas con gráfica de anticuerpos, homeostasis con simulación del azúcar en la sangre, enlace al módulo de reproducción, funciones vitales. |
| `reproduccion.html` | Asexual y sexual (6 formas asexuales, fecundación externa e interna, ovíparos y vivíparos, metamorfosis), cómo se reproduce cada grupo (bacterias, protistas, hongos, 4 grupos de plantas, 9 grupos de animales, con ejemplos colombianos), la flor interactiva y de la polinización al fruto, sistema reproductor femenino y masculino interactivos, ciclo menstrual con gráfica de hormonas, fecundación, embarazo semana a semana y parto, anticoncepción con efectividad de uso típico, ITS por agente y «¿mito o realidad?». |
| `genetica.html` | Alelos (genotipo y fenotipo), experimento de Mendel, Punnett para llenar y simulación de descendientes, dihíbrido 9:3:3:1, meiosis animada (segregación y transmisión independiente), dominancia incompleta, grupos ABO, daltonismo, herencia poligénica y ambiente, genealogía de albinismo, historia del ADN, cadena complementaria, tipos de ARN y replicación, transcripción y traducción con el gen de la hemoglobina, mutaciones (falciforme, inserción, deleción), agentes mutágenos, biotecnología con debate ético. |
| `evolucion.html` | Hitos de la biología, jirafas de Lamarck y Darwin, simulación de polillas (el estudiante hace de pájaro), pinzones, variabilidad y simulación de deriva genética, selección artificial con mazorcas, evidencias (homólogos interactivos, fósiles colombianos, ADN, embriología), evolución humana, endémicas e invasoras, el año de la Tierra y tabla de eras geológicas. |
| `ecosistemas.html` | Bióticos y abióticos, cadena del páramo, red trófica amazónica en la que se puede «quitar» una especie y ver el efecto en cascada, pirámide de energía (regla del 10 %), ciclos del agua, del carbono y del nitrógeno, relaciones entre especies, hábitat, nicho y adaptaciones, crecimiento de poblaciones (curvas J y S). |
| `regiones.html` + `mapa-colombia.js` | Mapa de las 6 regiones naturales (a partir de los límites del DANE, MGN 2018; la franja del Pacífico en Valle, Cauca y Nariño es aproximada) con 22 lugares y filtro por 10 tipos de ecosistema, tarjetas de ecosistemas, pisos térmicos, especies amenazadas con categorías de la UICN y estrategias de conservación, reto «¿dónde lo encuentro?». |
| `ambiente.html` | Efecto invernadero con simulación del CO₂, datos de Mauna Loa con predicción, causas en Colombia, consecuencias por región y comunidades vulnerables, El Niño y La Niña, océanos, energías renovables y no renovables, calculadora de huella de carbono con compromisos, mitigación, adaptación y resiliencia. |
| `juego.html` + `banco.js` | 223 preguntas en 9 temas, de 4 tipos (selección múltiple, verdadero o falso, escribir, ordenar). Modo libre y Modo Estudiante, compatible con el backend de IonNom; envío con reintentos y registro de partidas abandonadas. |
| `docente.html` | Generador de talleres y evaluaciones en hojas carta: hasta 10 versiones, código para repetirlas, preguntas de análisis e indagación, hoja de respuestas opcional (desmarcada por defecto, con ✔ y «Solo para el docente») y marca de agua con el ícono. Ahorcado y sopa de letras (`ahorcado-datos.js`, 100 palabras con 3 pistas cada una). Orientaciones: secuencia de clase, competencias y pasos para activar el Modo Estudiante. |
| `bionom-analytics.gs` | Backend de Google Apps Script copiado de IonNom Analytics v3.3, con los temas de BioNom. `SPREADSHEET_ID` vacío: crea su propia hoja. |

### Cómo se verificó
Se probó con Playwright (Chromium) en computador (1280 px) y celular (390 px):
- Ninguna página tiene errores de JavaScript ni se desborda de lado.
- El juego se jugó completo de principio a fin.
- Los PDF del generador no tienen hojas en blanco ni texto cortado.
- Todos los archivos de la lista de la app existen y no hay repetidos.

### Pasos manuales pendientes
1. **GitHub Pages:** Settings → Pages → rama `main`, carpeta `/ (root)`.
2. **Modo Estudiante** (hasta hacerlo, el juego solo funciona en Modo libre):
   1. Copiar `bionom-analytics.gs` a un proyecto nuevo en script.google.com.
   2. Ajustar `FECHA_INICIO_PERIODO` y `FECHA_FIN_PERIODO`, que aún tienen las
      fechas de IonNom.
   3. Ejecutar `instalarActualizacionAutomatica`.
   4. Llenar la pestaña «Estudiantes».
   5. Implementar como aplicación web.
   6. Pegar la URL `/exec` en `APPS_SCRIPT_URL` de `juego.html`.
   7. Redesplegar después de cada cambio del `.gs` (redesplegar no es lo mismo
      que recalcular).

### Pendiente o sin resolver
- No se probó el Modo Estudiante con el código `110106`: el backend aún no
  está desplegado.
- Las cifras ambientales (emisiones de Colombia, CO₂, glaciares) y de
  anticoncepción son aproximadas y así se presentan; conviene revisarlas cada
  año.
