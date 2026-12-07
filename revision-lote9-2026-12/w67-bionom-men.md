# Lote 9, w67 BioNom: informe del experto en CURRICULO MEN

85 preguntas (cn6-2 a cn7-80), ninguna descartada. Salida: w67-bionom-men.json (solo cambian `dba` y `curso`; la clave sigue siendo la primera opcion y todos los demas campos quedan igual). Se verifico contra REFERENTES_CURRICULARES.md (secciones 2, 3 y 7) y dba-bio.js.

## Criterios
- `curso` = grado del cuadernillo (cn6 = 6, cn7 = 7), nunca menor que el grado del DBA. Por eso las cn6 con `sin` pasan de 7 a 6 (cn6-23, 33, 65, 68, 71, 72, 79) y las cn7 con 6.4 suben a 7 (cn7-26).
- `sin` solo si ningun DBA nombra el contenido (indagacion, comunicacion, dietas, ambiente general, adaptacion funcional). Para esas se anota en este informe el estandar o el priorizado SED que las cubre.
- Tema `t`: revisado uno por uno; todos estan en el tema correcto de BioNom (sin cambios).

## Cambios de DBA y curso (22 preguntas)
- #3 cn6-5 (sistema digestivo, estomago e intestino): sin/6 -> 7.3/7. Funcion de los organos de la nutricion heterotrofa (mismo criterio de dba-bio.js para digestion). Confianza media.
- #50 cn7-7 (digestivo carnivoro vs herbivoro): sin -> 7.3/7. Misma razon, nutricion heterotrofa.
- #74 cn7-54 (planta holoparasita sin clorofila): sin -> 7.3/7 (nutricion autotrofa/heterotrofa y fotosintesis).
- #9 cn6-17 (micorrizas, mutualismo): sin -> 7.3/7 (intercambio de materia entre organismos: agua y minerales por azucares de la fotosintesis).
- #35 cn6-59 (virus y vacuna, grafica de contagios): sin/8 -> 8.4/8. La vacuna es sistema inmune (8.4).
- #4 cn6-9 (mono titi, denuncia contra la caza y el trafico): sin/6 -> 11.5/11. El unico DBA que nombra la conservacion y la biodiversidad de Colombia con enfoque social es 11.5. Ver decision abajo.
- #66 cn7-37 (tortuga carranchina, empleo para cazadores y proteccion del habitat): sin -> 11.5/11. Igual (vision sistemica social, economica y ambiental).
- #36 cn6-62 (efecto invernadero y temperatura global): sin/7 -> 11.5/11. 11.5 nombra el calentamiento global (en dba-bio.js, CLIMA -> 11.5). El priorizado SED de 7.° tambien lo trabaja.
- #29 cn6-50 (sequia y racionamiento de energia, turbinas de la represa): 7.4/7 -> 7.1/7. DBA de FISICA 7.1 (formas y transformaciones de energia en un sistema mecanico: energia del agua que mueve la turbina). El ciclo del agua (7.4) no es lo que se evalua. Confianza media; 7.1 no existe en el objeto DBA de dba-bio.js (solo biologia): si el codigo no lo acepta, dejar `sin` con curso 7.
- #13 cn6-22 (llantas y canecas con agua, zancudos): 7.4/6 -> sin/6. No trata de los ciclos del carbono, nitrogeno o agua; es salud ambiental (priorizado ambiental), sin DBA propio.
- #45 cn6-78 (linea del tiempo de la teoria celular, aspecto del trabajo cientifico): 6.4 -> sin/6. Evalua naturaleza de la ciencia (comunicar descubrimientos); la teoria celular aparece solo en el priorizado SED 6.° (Exp.).
- #68 cn7-39 (red de aguas sucias de una casa): 7.4 -> sin/7. Saneamiento domestico; no toca los ciclos.
- #73 cn7-51 (pico del flamenco): 9.6/9 -> sin/7. Es relacion forma-funcion de una adaptacion, sin selección natural ni ancestro comun; es estandar de 6.°-7.° («adaptaciones de los organismos») y priorizado SED 7.°. Con 9.6 quedaba un item de 7.° marcado para 9.°.
- Solo curso: #21 cn6-35 (ciclo del agua) 6 -> 7 por llevar 7.4; #62 cn7-26 (mitosis) 6 -> 7 por ser del cuadernillo 7.° (6.4 se conserva).

## Confirmados (DBA y curso correctos)
7.3: #2, 5, 17, 25, 26, 44, 52, 54, 59, 67, 75. 7.4: #10, 19, 24, 30, 31, 43, 47, 48, 56, 71, 78, 84 (#19 y #84 mencionan mineria, que 11.5 tambien nombra, pero lo evaluado es la contaminacion del agua: 7.4). 6.4: #18, 27, 32, 62. 6.5: #15, 39, 61, 72, 83. 8.5: #65, 69 (germinacion y polinizacion en plantas; #65 sube un item del cuadernillo 7.° a 8.°, aceptable por el DBA). 9.6: #33 (marsupiales, deriva continental y eras geologicas) y #81 (endosimbiosis de la mitocondria, origen de la celula eucariota; curso 9).

## Se mantienen `sin` (ningun DBA los nombra)
- Indagacion y comunicacion cientifica (competencia indagacion, priorizado «Construccion del conocimiento»): #6, 11, 12, 14, 23, 34, 37, 38, 40, 57, 82.
- Nutricion, dietas y habitos (8.4 solo nombra excretor, inmune, nervioso, endocrino, oseo y muscular; DBA de nutricion no hay): #1, 7, 16, 22, 46, 49, 51, 63, 80.
- Sistemas circulatorio y respiratorio y tejido sangre (no nombrados en 8.4): #53, 60.
- Ecologia general sin flujo de materia (factores bioticos y abioticos, modo de vida acuatico, relaciones entre individuos, parasito, charcas): #20, 41, 64, 77, 85.
- Energia y desechos (priorizado ambiental de 6.° y 7.°; ningun DBA): #28 paneles solares, #58 combustibles fosiles, #79 energia eolica, #70 desechos radiactivos (fisica nuclear, ningun DBA), #76 quema de plasticos (salud respiratoria, no entra en 8.4), #42 biorremediacion, #38 bolsas biodegradables.
- Adaptacion como forma-funcion: #8 (focas), #55 (topo), #73 (flamenco).

## Decisiones que conviene que tome el docente
1. 11.5 (#4, #36, #66) manda su curso a 11.° aunque el cuadernillo sea de 6.° o 7.°. Es correcto por la regla «el curso nunca es menor que el del DBA», pero esas tres dejan de salir en el filtro de 6.°-10.°. Si prefiere conservarlas en su grado, devolverlas a `sin` (curso 6 o 7) con el priorizado SED 7.° de cambio climatico y conservacion.
2. Codigo 7.1 (#29), de fisica: confirmar que `dba-bio.js` y `banco-sel-cfg.js` lo toleran.

## Estandares (referencia)
Cuadernillo 6.°-7.° (estandares 6-7): «Entorno vivo» (clasifico organismos, explico adaptaciones y relaciones troficas, funciones de organelos), «Ciencia, tecnologia y sociedad» (ambiente, energia, salud) y «Procesos fisicos/quimicos» solo en #29 (energia) y #36. Las preguntas de indagacion cubren «Observo, formulo preguntas, registro datos y comunico resultados».
