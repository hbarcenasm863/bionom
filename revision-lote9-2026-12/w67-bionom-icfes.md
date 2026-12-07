# Lote 9, w67 BioNom: informe del experto en EVALUACION ICFES y DATOS/TABLAS/GRAFICAS

85 preguntas revisadas, ninguna descartada. Salida: w67-bionom-icfes.json (la correcta sigue siendo la primera; todos los campos conservados). Figuras renderizadas con figs-chk.js (0 problemas; SVG validos) y revisadas una por una.

## Cambios
- `ev` en las 85: ahora "N.M texto corto" (20 evidencias del Marco 2019, texto igual para cada codigo).
- Competencia/afirmacion/evidencia corregidas (media):
  - #15 (cn6-24): leer una tabla para hallar lo comun -> ind/N4/8.1 (antes uso/I3).
  - #17 (cn6-28), #74 (cn7-54), #75 (cn7-61): clasificar por modo de nutricion -> uso/I3/5.5 (antes exp/E1/2.9).
  - #39 (cn6-69): tenia 2.2 (evidencia de quimica: elementos, compuestos y mezclas) -> uso/I3/5.5.
  - #83 (cn7-76): decidir que hacer con una conclusion mal sustentada -> ind/N2/7.3 (antes exp/E1/2.2, tambien evidencia de quimica).
  - #29 (cn6-50): sequia y racionamiento de energia -> exp/E3/1.2 (uso de recurso y comunidades; no es de ecosistemas 2.8).
  - #45 (cn6-78): aspecto del trabajo cientifico en la teoria celular -> ind/N1/6.2 (antes exp/E1/2.9).
  - #11 (cn6-19), #57 (cn7-18): "si la hipotesis fuera cierta, como serian los resultados" -> ind/N3/9.1 (antes N2/7.4).
  - #85 (cn7-80): relacion entre individuos de la misma especie en ecosistema -> uso/I1/5.4 (antes I3/5.5).
  - #63 (cn7-28): nivel 3 -> 2 (una sola variable, leer la tabla).
- #65 (cn7-33, suficiencia de resultados), media: con 3 pesos y una sola siembra la clave "Si, suficientes" era discutible y la opcion B era floja. Agregue al contexto "repiten el montaje tres veces con resultados similares, grafica = promedio", reescribi las 4 opciones (clave: mismo numero de semillas por grupo, repeticiones y aumento con el peso; distractores: semillas mas livianas, otras especies a pesar de que la conclusion es del palo blanco, y una opcion falsa respecto a la grafica 30/100 y 82/100) y la explicacion. Nivel 4 se mantiene (7.2 decidir si los resultados bastan). La grafica (82, 55, 30 de 100) sustenta la clave.
- Pistas por longitud (media): #40 (cn6-70) la clave (143 car.) era el doble de larga; la acorte y alargue los distractores. #59 (cn7-21) clave la mas larga; igualadas.
- `fuente`: quite " Figura rehecha." de #2, #10, #13 y #17 (no tienen figura nueva; el enunciado va solo en texto). Ahora solo la dicen las preguntas con tabla/graf/esq/opsGraf (verificado por script: coincide 85/85).

## Figuras y datos (sin cambio)
Tablas con encabezados y unidades (#7, #22, #46, #54, #63, #69), graficas de barras con ejes rotulados (#5, #14, #65, #71), esquemas de opciones (#18, #26, #35) y SVG (#3, #21, #23, #25, #47, #50, #51) claros y correctos; los datos sustentan la clave en todos. Menores sin cambiar: #71 la grafica solo tiene marcas 0 y 160 en el eje y (el patron se lee igual); #35, #50 y #51 son esquemas sin cifras, por eso no llevan "(Datos de ejemplo.)"; el resto de las tablas/graficas con cifras inventadas ya lo traen.

## Verificaciones
Una sola clave defendible en las 85 (con el ajuste de #65). Ninguna situacion repetida (ya comprobado por el experto en ciencia). Distractores parten de errores concretos (invertir sentido de flecha, causa-efecto invertido, sobregeneralizar, dato irrelevante). Pendiente para MEN: dba/curso no se tocaron.
