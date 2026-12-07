# Auditoría CIENCIA (biología), lote w1011-bionom (54 preguntas, cn10 y cn11)

Resolución a ciegas: de las 54, mi respuesta coincide con la primera opción (clave del autor) en las 54. Se conservan las 54 (ninguna descartada).

## Sobre el "desfase" de claves (cuadernillo 10)
No hay desfase de numeración. Comparé letra oficial con el texto de la opción en el .txt, pregunta por pregunta:
- Coinciden con la hoja oficial todas las elegidas de cn10 y cn11, salvo dos errores de la hoja:
  - cn10-21 (plantar árboles): la hoja dice C (oxigenar aguas residuales); es científicamente incorrecta. Clave correcta A (como resolvió el autor).
  - cn10-33 (mutación en descendencia): la hoja dice C (tejido muscular, célula somática); correcta D (óvulos). Autor correcto.
- cn10-36 (gusto) no tiene clave en la hoja; la resolución del autor es correcta.
- Pregunta 3 (cn10-10): hoja C = "realizar el procedimiento original"; coincide.

## Hallazgos y cambios (alta/media/baja)
1. cn10-3: correcta (A). Sin cambios.
2. cn10-6 patos: correcta (A). Marcadores SVG con id único. Baja.
3. cn10-10 fermentación: correcta (A). Exp reforzada: explica por qué el grupo control no corrige el procedimiento distinto. Baja.
4. cn10-11 peces: correcta. "(Datos de ejemplo.)" estaba solo en exp; pasó al contexto. Baja.
5-6. cn10-12, 14: correctas.
7. cn10-15: correcta.
8. cn10-21: correcta A (la hoja se equivoca).
9. cn10-22: correcta.
10. cn10-36: correcta; quité "Figura rehecha." de fuente (no hay figura). Baja.
11. cn10-38 Redi: correcta; 1668 es el año correcto (el original decía 1864).
12. cn10-42: correcta. MEDIA: el dato "56 % de la masa de los nevados en 30 años" no lo puedo verificar; lo volví genérico ("reducción de la masa de los nevados en las últimas décadas").
13. cn10-43: correcta.
14. cn10-46 cerveza: clave correcta, pero ALTA en rigor: "respiración anaerobia" para la fermentación es un error conceptual del original. Opciones reescritas con "fermentación alcohólica / respiración aerobia / fermentación láctica / fermentación alcohólica con ácidos"; la clave sigue siendo la primera. Exp actualizada.
15. cn10-47: correcta.
16. cn10-54 vertimientos: clave correcta (A). Esquema: la flecha del restaurante cruzaba la caja del lavadero; SVG rehecho con las cuatro fuentes en columna. Media.
17. cn10-55: correcta (redacción de la clave heredada del original; baja).
18. cn10-68: correcta.
19. cn10-71 mantis: correcta (mimetismo agresivo).
20. cn10-74 higo: correcta.
21. cn10-76: ecuaciones balanceadas, correctas.
22. cn10-77: correcta (sodio 121 mmol/L, hiponatremia).
23. cn10-80: correcta (carey, agua salada).
24. cn10-33 mutación: correcta D->A. ALTA: el contexto decía "La figura muestra..." sin figura. Contexto reescrito sin depender de la figura.
25. cn10-31: correcta.
26-28. cn11-1, 2, 3: correctas (Pestalotiopsis microspora y poliuretano, hecho real).
29. cn11-6 gráficas: correcta (A). ALTA técnica: `saber-icfes.js` solo dibuja `opsGraf` de tipo `xy`, `tp` o `{svg}`; las opciones `tipo:'bar'` salían VACÍAS. Convertí las cuatro opciones a `{svg}` (barras con ejes, valores y rótulos) y validé el SVG con xmllint y renderizado. Se agregó "(Datos de ejemplo.)" al contexto.
30. cn11-8: correcta (caliza). El original dice "ciclo del oxígeno"; se mantiene.
31. cn11-10: correcta (la hoja dice C = temperaturas; coincide).
32. cn11-12 caballos: correcta; datos de la tabla verificados (Hyracotherium 55 M.a., Mesohippus 40, Merychippus 17; dedos 4, 3, 3, 1).
33. cn11-15: correcta.
34. cn11-16: correcta; la tabla es la del original (coincide con la hoja, D).
35. cn11-21: correcta. MEDIA: "ciclo menstrual exclusivo de primates y humanos" (humanos son primates y "exclusivo" es falso, hay murciélagos y roedores con menstruación). Cambiado a "propio de los primates, incluidos los humanos".
36. cn11-22: correcta (1 y 4). MEDIA: tabla con "número de ciclos al año" no confiable (vaca 6 al año con ciclo de 21 días es falso; real ~17). Columna retirada, ctx y exp ajustados, "(Datos aproximados.)".
37. cn11-23: correcta.
38. cn11-24: correcta.
39. cn11-27: correcta.
40. cn11-33 Shewanella: correcta (A). MEDIA: "bacteria anaerobia" a secas; S. oneidensis es anaerobia facultativa. Ajustado en contexto y exp.
41. cn11-36: correcta (mutualismo con endófitos).
42. cn11-38 red trófica: correcta (A); flechas del SVG verificadas contra el texto. Observación baja: "pastos marinos" no tiene consumidores en el esquema.
43. cn11-52: correcta (hoja A).
44. cn11-55: correcta (entrecruzamiento).
45. cn11-58: correcta (en la hoja D = disminuye al aumentar la altitud; coincide).
46-47. cn11-61, 62: correctas.
48. cn11-70: correcta (eutrofización); quité "Figura rehecha." (no hay figura).
49. cn11-71: correcta.
50. cn11-73: correcta.
51. cn11-74 síndromes: clave correcta (A). Mismo problema técnico que la 29: opciones `bar` vacías; rehechas como `{svg}`, con cifras sobre cada barra (si no, 4 % frente a 2 % no se distingue en la escala). Datos 76/16/4/2/2 son del original (suman 100); no verificados con una fuente externa, pero sin contradicción evidente. Baja.
52. cn11-77: correcta.
53. cn11-78: correcta (mutualismo Cecropia–Azteca, glucógeno en cuerpos de Müller).
54. cn11-80: correcta.

## Cambios transversales
- Marcadores de flecha de los SVG con id único por pregunta (ar1…ar54): evita que varias figuras en una misma página compartan el id y fallen si la primera está oculta.
- Los 15 SVG (esquemas y opciones) validan con xmllint.
- Se conservaron todos los campos (orig, fuente, k, c, af, ev, nd, dba, curso).

## Notas para otros revisores
- Evaluación Icfes: cn10-10/cn10-43/cn11-24 podrían tener la clave más larga que los distractores (pista por longitud); cn10-36 la clave es la opción más larga.
