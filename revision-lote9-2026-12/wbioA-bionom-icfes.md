# Auditoría Icfes y datos, lote 9 wbioA (BioNom, 79 preguntas; ninguna descartada)

Hallazgo general (alta): el campo `ev` traía el código 3.3 en las 79 preguntas, y 82 de las 158 etiquetas quedaron E1. Eso es incoherente: 3.3 pertenece a E2 (modelos biológicos), y E1 corresponde a las evidencias 2.x. Reescribí `ev` en las 79 como texto corto de la evidencia del Marco (con su número entre paréntesis) y revisé `c`, `af` y `nd` una por una. Figuras: `figs-chk.js` sin problemas; las 4 tablas, 4 gráficas, 5 SVG y las 4 opciones gráficas de la 61 se ven bien y sustentan sus claves.

## Cambios de competencia/afirmación (numeración 1 a 79)
- 8 (media): elegir qué medir como indicador (frecuencia cardiaca) es elegir variable/instrumento: exp E1 -> ind N3 (9.3).
- 5 (baja): diseñar el procedimiento de comprobación: ev 9.1 -> 9.2 (diseña experimentos).
- 31, 32, 34, 36, 48, 55, 60, 65, 70 (media): usan el modelo de selección, especiación, convergencia, coevolución o gen-proteína: E1 -> E2 (3.3).
- 33 (media): clasificar casos con definiciones dadas es uso (identificar relaciones entre organismos): exp E1 -> uso I2 (4.5).
- 68, 69, 71 (media): identificar proceso o función de la respiración / necesidad de proteínas: exp E1 -> uso I3 (5.5).
- 76 (media): elegir el argumento más fuerte para una hipótesis: exp E1 -> ind N3 (9.1).
- 11 (baja): «¿qué podría proponerse?» con una gráfica: N4 -> N2 (7.3). 46 (baja): predecir con la tabla: N4 -> N2 (7.4).
- 49, 52 (baja): efecto de modificar variables del ecosistema: E2/E1 3.3 -> E1 (2.8).
- Resto: afirmación correcta; solo se ajustó `ev` (E1 de ecosistemas = 2.8, de organismos = 2.9, E2 = 3.3, I1 = 5.4, I3 = 5.5, I2 = 4.4, E3 = 1.2).
- Resultado: el reparto ya no está dominado por E1.

## Niveles
- 7 y 25: 2 -> 3 (tres variables / dato más conocimiento previo). 52: 3 -> 2 (lectura directa de la cadena). 66: 3 -> 2 (una relación creciente con meseta).

## Figuras y datos
- 57 (media): el contexto decía «El esquema muestra…» y no hay figura; reescrito sin esquema. 64 (media): igual, «Un esquema muestra…» sin figura; reescrito.
- 56 y 35 (media): la tabla es inventada y no decía «(Datos de ejemplo.)»; agregado.
- 61: las barras cualitativas (sin números) son pertinentes: la pregunta pide la forma de la pérdida de energía.
- Quedan pendientes menores: 49, 53 y 55 usan «NO»/«menos probable» en el enunciado; si el sitio lo admite, ponerlo en negrita. En 13, 7 y 9 la clave es la opción más larga o más completa (pista leve); no la cambié.
- Los SVG repiten `id="a"` en el marcador de flecha: inofensivo, pero si dos esquemas salen en la misma página conviene `id` únicos.
