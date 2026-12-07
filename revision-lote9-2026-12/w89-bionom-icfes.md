# Lote 9 BioNom (w89), auditoría Icfes y datos/figuras: 73 preguntas, ninguna descartada

Partí de w89-bionom-ciencia.json. Salida: w89-bionom-icfes.json. `figs-chk.js`: 0 problemas. Revisé las 16 figuras en imagen.

## Cambios global
- **Campo `ev` (media, las 73).** Tenía solo el número del Marco. Ahora lleva «código + texto corto» (p. ej. «8.1 Interpreta datos presentados en tablas, gráficas, dibujos o diagramas»).

## Cambios de competencia / afirmación / evidencia (número desde 1)
- **2 (cn8-2; media).** Preguntaba si los resultados son suficientes (repetir el experimento): pasó de N3 9.2 a **N2 7.2**.
- **34 (cn8-65; media).** Pide reconocer qué evidencia apoya una hipótesis: de N2 7.3 a **N1 6.2**.
- **39 (cn8-76; media).** Decide si los datos bastan para ubicar el organismo: de N2 7.3 a **N2 7.2**.
- **61 (cn9-49; media).** Asocia el fenómeno (permafrost) con un concepto: de E2 3.3 a **uso I2 4.5**.
- **62 (cn9-51; media).** Pide una conclusión lógica a partir de la figura: de E2 3.3 a **N2 7.3**.
- **69 (cn9-72; media).** Exige leer la tabla para hallar lo común: de I3 5.5 a **N4 8.1**.
- El resto (c, af, nd) se mantiene: revisé que cada tarea mida lo que dice la afirmación.

## Calidad de ítem y distractores
- **12 (cn8-24; media).** El distractor D («forman un progenitor macho a partir del organismo nuevo») era absurdo. Ahora es «necesitan que el fragmento sea fecundado por un gameto de otro individuo» (error real: confundir asexual con sexual). `exp` ajustada.
- **18 (cn8-35; media).** El distractor D («reducción de los papeles») contradecía el texto. Ahora es «aumento del oxígeno disuelto» (lectura errónea de la tabla; el oxígeno bajó de 8 a 5). `exp` ajustada.
- **23 (cn8-42; media).** La tabla solo muestra relación y el enunciado pedía «la causa principal». Reformulé a «explica mejor la relación entre el aumento de la población humana y la pérdida de biodiversidad»; la clave sigue siendo la misma y `exp` aclara que los datos muestran relación, no prueban causa.
- **25 (cn8-46; alta).** Dos pasos del simulador eran defectuosos (2 y 3) y la opción B los hacía igualmente defendibles. B ahora afirma «codones con nucleótidos de ADN y no de ARN», que es falso: queda una sola clave (paso 2, falta la transcripción). `exp` ajustada.
- **47 (cn9-9; media).** Los distractores por «sexo» de guisantes machos o hembras no eran plausibles. Ahora nacen de errores reales: «recesivo porque el verde desapareció en la F1», «recesivo: se necesitan dos copias del alelo para que se exprese» y «dominante solo en la F1». Largos igualados. `exp` ajustada.

## Datos, tablas y gráficas
- **44 (cn9-4; media).** La etiqueta del eje Y se pisaba con las cifras (300000). Gráfica pasada a **miles de hectáreas** (300, 293, 286; ymin 240, ymax 310; eje «Área de bosque (miles de ha)») y el contexto lo dice. La clave (265.000 ha) no cambia.
- **48 (cn9-11; baja).** La etiqueta del eje Y se cortaba: ahora «Concentración (u. arbitrarias)». Datos revisados: A es la única verdadera.
- Verifiqué que los datos sustentan la clave en 3, 18, 19, 20, 23, 42, 44, 45, 48, 50, 63, 69 y 73; los encabezados llevan unidades; «(Datos de ejemplo.)» presente en las que tienen datos inventados.
- Figuras SVG (4, 5, 10, 14, 21, 25, 32, 37, 47, 56, 62, 70): XML válido, con width, height, viewBox y aria-label; legibles y sin recortes. 5, 21 y 14 son esquemáticas pero claras.
- `fuente` con « Figura rehecha.» solo en las que tienen figura: coherente.

## Observaciones sin cambio (baja)
- Distractores flojos pero aceptables en nivel 1: 9 (renunciar, solo energizantes), 22 (B), 30 (C), 53 (energía eólica). Se dejan por ser de la fuente.
- 58 (pecarí omnívoro) y 40 (panspermia artificial): una sola clave defendible.
- Sin pistas fuertes por longitud: ninguna clave supera en más de 30 % a la opción más larga.
- Repetidas: ninguna (ya comprobado por el auditor de ciencia).
