# Lote 9 BioNom (w89), auditoría de ciencia: 73 preguntas, ninguna descartada

Revisé las 73 preguntas resolviéndolas a ciegas. En 69 coincidí con la clave. En 4 (4, 25, 44 y 58) la clave se defiende, pero la opción o la situación necesitaba ajuste o dejé una nota. No hay repetidas en el banco (docente-datos.js, icfes-datos.js, banco.js). Las 12 figuras SVG son XML válido, con width, height, viewBox y aria-label. `figs-chk.js` dio 0 problemas en el JSON corregido. Verifiqué con un render.

## Cambios (número desde 1; gravedad)
- **20 (cn8-38, delfines; alta).** La tabla atribuía hábitats y temperaturas inventados a especies reales. El delfín de la Plata (franciscana) es costero marino y de estuarios, no de río. Convertí las especies en «A, B, C, D» (ficticias), con «(Datos de ejemplo.)». La clave pasó a «La especie C.» (mar frío), que sigue siendo la primera.
- **67 (cn9-66; media).** La situación decía que el cerdo tiene «bajo contenido de vitaminas», y es falso: es rico en tiamina. Ahora dice «si está cruda, puede contener bacterias y parásitos». También corregí la pregunta, que decía «este alimento» sin nombrarlo (ahora «la carne de cerdo»), y la explicación.
- **13 (cn8-27; media).** La clave decía que el jugo «aumenta el nivel de ácido en el estómago». El jugo (pH ~3) es menos ácido que el jugo gástrico. Ahora la opción dice que los jugos ácidos irritan las lesiones de la mucosa y aumentan el dolor.
- **44 (cn9-4; media).** Las opciones se solapaban: «Entre 260.000 y 280.000» contenía a «Alrededor de 280.000». Ahora son «Entre 260.000 y 270.000» (clave, 265.000), «Alrededor de 250.000», «Alrededor de 280.000» y «Entre 290.000 y 300.000».
- **21 (cn8-39; media).** El distractor «transportan minerales a todas las partes» era defendible para la raíz. Lo cambié por «captan el dióxido de carbono que la planta necesita» (falso) y ajusté la explicación.
- **43 (cn9-2; baja).** La eficacia del implante «98,5 %» pasó a «más del 99 %», que es el dato real.
- **55 (cn9-34; baja).** «John Turberville» pasó a «John Turberville Needham» (el nombre histórico completo). No toqué el contenido sobre el aire como «fuerza vital».
- **34 (cn8-65; baja).** «Se ha llegado a la conclusión» pasó a «se ha propuesto la hipótesis», porque el origen oceánico no está demostrado.
- **39 (cn8-76; baja).** En la tabla de reinos, el movimiento de los animales pasó de «Sí» a «Sí (la mayoría)» (hay animales sésiles). La clave sigue igual.
- **69 (cn9-72; baja).** La columna «Patas» pasó a «Patas (en el ejemplo)», porque el dato corresponde al organismo del ejemplo y no a todo el grupo.
- **47 (cn9-9; baja).** «El gen que determina» pasó a «el alelo que determina».
- **36 (cn8-68; baja).** Quité «pecorear» de la explicación.
- **5 (cn8-10; media, figura).** Las etiquetas del SVG se cortaban a la derecha y la línea de «estoma» pisaba el texto. Ensanché el SVG a 360 px y reubiqué el rótulo.
- **70 (cn9-73; baja, figura).** «Residuos» se cortaba en el borde. Lo ensanché y agregué la flecha Residuos → suelo, que el texto menciona.
- **54 (cn9-32; media).** Decía «la figura» y no hay figura. Reescribí el contexto y la pregunta en texto.
- **Campo `fuente` (baja).** Quité « Figura rehecha.» en las 10 preguntas que solo se reconstruyeron en texto: 11 (cn8-21), 12 (cn8-24), 16 (cn8-32), 28 (cn8-51), 31 (cn8-60), 41 (cn8-78), 54 (cn9-32), 55 (cn9-34), 64 (cn9-57), 71 (cn9-77). Quedó en las que tienen tabla, gráfica o SVG.

«(Datos de ejemplo.)» está en todas las que tienen datos inventados: 2, 3, 18, 19, 20, 23, 42, 44, 45, 48, 50, 62 y 73. Las tablas de 27, 39, 63 y 69 son hechos reales (origen de las especies, reinos, homología, artrópodos).

## Respuesta a ciegas por pregunta (todas coinciden con la clave salvo nota)
1 A (efecto sobre el bosque). 2 A (repetir). 3 marca 1. 4 A. 5 A (estomas: gases y vapor). 6 A (igualar nutrientes). 7 A. 8 A. 9 A. 10 A (autótrofo). 11 A. 12 A. 13 A. 14 A. 15 A. 16 A. 17 A. 18 A (bacterias: de 10 a 900 UFC). 19 A. 20 delfín marino frío (ahora C). 21 A. 22 A. 23 A (sin los datos solo se ve correlación; la clave es defendible). 24 A. 25 A (replicación no es el paso; la opción B también menciona códones de ARN pero dice «a partir de la replicación», que es falso). 26 A. 27 A (todas exóticas; los orígenes son ciertos). 28 A. 29 A. 30 A. 31 A. 32 A (63 °C por 30 min es pasteurización lenta correcta). 33 A. 34 A. 35 A. 36 A. 37 A. 38 A. 39 A. 40 A. 41 A. 42 A (15 a 30 °C, O2 80 % o más). 43 A. 44 A (265.000). 45 A (enero y julio). 46 A. 47 A. 48 A (agresividad 7 vs 2, estrés 6 vs 1). 49 A. 50 A. 51 A. 52 A (convergencia). 53 A. 54 A. 55 A. 56 A. 57 A. 58 A (omnívora; defendible por las tres clases de dientes). 59 A. 60 A. 61 A. 62 A. 63 A (1 y 3 homólogas; 2 y 4 análogas). 64 A. 65 A. 66 A (agua sale de la zanahoria). 67 A. 68 A. 69 A. 70 A. 71 A. 72 A. 73 A (92 % y 88 %).

## Notas sin cambio
- 25: dos defectos reales del simulador (paso 2 y paso 3), y la clave elige el paso 2. Es defendible porque B condiciona los codones «a partir de la replicación».
- 23: los datos solo muestran correlación y la clave afirma una causa. La pregunta es de la fuente y lo aceptable es dejarla.
- 58: el pecarí es omnívoro. Un estudiante podría dudar entre herbívoro y omnívoro, pero la descripción incluye caninos y la explicación lo justifica.

No modifiqué el repositorio. La salida está en `w89-bionom-ciencia.json`.
