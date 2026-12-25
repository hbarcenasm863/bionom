# Guiones del laboratorio virtual

Archivo generado con `herramientas/guiones-laboratorio.js` a partir de `laboratorio/lab3d-practicas.js`, `laboratorio/lab3d-practicas2.js`, `laboratorio/lab3d-particulas.js`. No editarlo a mano: se cambia la práctica y se vuelve a generar.

Las piezas 3D se modelan en Blender (`herramientas/blender/laboratorio_glb.py`) y se exportan a `lab3d.glb`. Hay 15 prácticas.

---

## 1. Ósmosis: ¿la papa gana o pierde agua?

**Tema:** Célula · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#osmosis`

**Pregunta:** ¿Hacia dónde pasa el agua cuando un tejido vegetal queda en soluciones con distinta concentración de azúcar?

**Objetivo:** Medir el cambio de masa de cilindros de papa en cinco soluciones de sacarosa y estimar la concentración en la que la papa ni gana ni pierde agua.

**Materiales:** Cinco cilindros de papa ya pesados, cinco vasos con sacarosa de 0; 0,2; 0,4; 0,6 y 0,8 mol/L, papel absorbente, balanza y reloj.

**Seguridad:**
- Corta la papa sobre una tabla, con el sacabocados o el cuchillo lejos de los dedos.
- No comas la papa ni pruebes las soluciones: estuvieron en el laboratorio.
- Al terminar, bota los residuos donde indique el docente y lávate las manos.

**Referentes:** DBA 6.4 · Estándar: ósmosis y difusión; permeabilidad de membranas · Priorizado: 6.°, transporte de membrana: experimento sobre concentraciones de soluto y movimiento del agua

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_SUMERGIR` | Pon un cilindro de papa en cada vaso. La masa inicial ya está en tu tabla. | Cada cilindro queda sumergido en su solución. | Dos cilindros en el mismo vaso: ya no se pueden comparar las cinco soluciones. |
| `STATE_03_ESPERAR` | Toca el reloj para dejar pasar 2 horas. | Los cilindros en poca azúcar se ponen firmes; los de mucha azúcar, blandos. | — |
| `STATE_04_PESAR` | Lleva cada papa a la balanza. Se seca con papel antes de pesarla. Escribe la masa final. | La balanza muestra la masa final de cada cilindro. | Pesar sin secar: el agua de afuera cuenta como masa del tejido. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Sacarosa (mol/L) · Masa inicial (g) · Masa final (g) · Cambio de masa (%) · El agua, en balance…

**Cálculos:** 1, con tolerancia de 25 %.

**Partículas:**
- *Al comienzo:* A la izquierda, el interior de la célula de papa; a la derecha, la solución del vaso. La pared del dibujo representa la membrana: el agua la cruza, el azúcar casi no.
- *Después de 2 horas:* Pasaron más moléculas de agua hacia el lado con más azúcar que al revés: la papa perdió agua y masa. Las moléculas de azúcar siguen donde estaban.

**Preguntas de análisis:**
1. ¿Qué vasos son hipotónicos y cuáles hipertónicos frente a la papa? Usa tus datos.
2. ¿Por qué se compara el porcentaje y no los gramos que cambió cada cilindro?
3. ¿Por qué la célula de la papa no revienta en agua pura y un glóbulo rojo sí?
4. Un cultivo se riega con agua salada. Predice qué le pasa a la planta y explica con la ósmosis.

---

## 2. Mitosis en la raíz de la cebolla

**Tema:** División celular · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#mitosis`

**Pregunta:** ¿Qué parte de las células de la punta de una raíz se está dividiendo?

**Objetivo:** Preparar una lámina de raíz de cebolla, reconocer la interfase y las cuatro fases de la mitosis y calcular el índice mitótico.

**Materiales:** Puntas de raíz de cebolla, HCl 1 mol/L, orceína acética, vidrio de reloj, portaobjetos, microscopio con objetivo de 40×.

**Seguridad:**
- El HCl y la orceína acética irritan la piel y los ojos: guantes, gafas y buena ventilación.
- La orceína mancha la piel y la ropa.
- Aplasta la lámina con un papel encima y con el pulgar, sin girar: el cubreobjetos se parte y corta.
- El HCl y la orceína van al recipiente de residuos que indique el docente.

**Referentes:** DBA 6.4 · Estándar: división celular e importancia en nuevos organismos y tejidos · Priorizado: 6.°, división celular: funciones de la interfase, profase, metafase, anafase y telofase

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_ABLANDAR` | Lleva el HCl al vidrio con las raíces para ablandarlas y separar las células. | Pasan 5 minutos y las raíces quedan blandas. | Colorear antes de ablandar: el tejido queda duro y las células, unas sobre otras. |
| `STATE_03_COLOREAR` | Lleva la orceína al vidrio: colorea los cromosomas. | Las puntas de las raíces se ponen moradas. | — |
| `STATE_04_LAMINA` | Pasa las raíces del vidrio al portaobjetos y aplástalas. | La muestra queda en una capa delgada. | — |
| `STATE_05_CONTAR` | Lleva el portaobjetos al microscopio y cuenta las células de cada fase. Hazlo en dos campos. | En el campo se ven células en interfase y en las cuatro fases de la mitosis. | Contar dos veces la misma célula: marca filas con la vista. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Campo · Interfase · Profase · Metafase · Anafase · Telofase

**Cálculos:** 2, con tolerancia de 3 % y 4 %.

**Preguntas de análisis:**
1. ¿Qué fase es la más frecuente? ¿Qué hace la célula en ella?
2. ¿Por qué se usa la punta de la raíz y no una hoja adulta?
3. Si una célula de cebolla tiene 16 cromosomas, ¿cuántos tiene cada célula hija? ¿Por qué?
4. ¿Para qué sirve la mitosis en una raíz y en una herida de tu piel?

---

## 3. ¿De qué grupo es? Clasifica por sus células

**Tema:** Reinos · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#reinos`

**Pregunta:** ¿Cómo ayuda el tipo de célula a clasificar un ser vivo?

**Objetivo:** Observar cinco muestras al microscopio, registrar las partes de sus células y clasificarlas con una clave.

**Materiales:** Cinco láminas preparadas y coloreadas (A, B, C, D y E) y microscopio con objetivos de 10×, 40× y 100×.

**Seguridad:**
- Sostén las láminas por los bordes: el vidrio se rompe y corta.
- Empieza siempre con el objetivo de menor aumento.
- El objetivo de 100× usa una gota de aceite de inmersión: límpialo al terminar.
- Devuelve las láminas a su caja y lávate las manos.

**Referentes:** DBA 6.5 · Estándar: clasificación de organismos según sus células · Priorizado: 7.°, clasificación de organismos en grupos taxonómicos (el DBA 6.5 la ubica en 6.°)

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_OBSERVAR` | Lleva cada lámina al microscopio y anota lo que ves. Fíjate en la barra de escala. | En el campo aparecen las células de la muestra, con una marcada en rojo. | Decidir por el color: es del colorante, no de la célula. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Lámina · ¿Núcleo? · ¿Pared? · ¿Cloroplastos? · Otra característica · Largo (µm) · Es…

**Preguntas de análisis:**
1. ¿Qué lámina es de un organismo procariota? ¿Qué dato lo muestra?
2. Ordena las cinco muestras de la célula más pequeña a la más grande.
3. ¿En qué se parecen y en qué se diferencian la célula de la planta y la del hongo?
4. ¿Por qué el color de una lámina no sirve para clasificar?

---

## 4. Antibiograma: ¿qué antibiótico sirve?

**Tema:** Virus y antibióticos · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#antibiograma`

**Pregunta:** ¿Cómo se sabe qué antibiótico puede frenar una bacteria?

**Objetivo:** Hacer un antibiograma por difusión en disco, medir los halos de inhibición e interpretar si la bacteria es sensible o resistente.

**Materiales:** Caja de Petri con agar Mueller-Hinton, suspensión de Escherichia coli, hisopo estéril, cuatro discos con antibiótico, incubadora a 35 °C y regla.

**Seguridad:**
- Esta práctica es para el laboratorio virtual. En la vida real solo se hace en un laboratorio autorizado para trabajar con bacterias.
- Una caja con bacterias que ya crecieron no se destapa.
- Los antibióticos solo se toman con fórmula médica y durante el tiempo indicado.
- Las cajas usadas se esterilizan en autoclave antes de botarlas.

**Referentes:** Profundización de 10.°–11.°. DBA sin DBA directo; se apoya en 9.6 (selección natural) y en 10.4 (usos en salud) · Estándar: explico el funcionamiento de algún antibiótico y reconozco la importancia de su uso correcto (CTS, 10.°–11.°) · Priorizado: 10.°, influencia humana en la selección natural y artificial

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_SEMBRAR` | Moja el hisopo en la suspensión de E. coli y pásalo por toda la caja. | La bacteria queda repartida en toda la superficie del agar. | Dejar partes sin sembrar: parecerían halos. |
| `STATE_03_DISCOS` | Pon los cuatro discos sobre el agar de la caja, separados entre sí. | Cada disco queda en un cuarto de la caja. | — |
| `STATE_04_INCUBAR` | Toca la incubadora para dejar crecer la bacteria 18 horas a 35 °C. | El agar se pone opaco por las bacterias y quedan halos transparentes alrededor de algunos discos. | — |
| `STATE_05_MEDIR` | Toca cada disco y mide el diámetro del halo con la regla. | Se ve el halo ampliado junto a la regla en milímetros. | Medir solo el radio: el diámetro va de borde a borde del halo y pasa por el centro del disco. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Antibiótico · Diámetro del halo (mm) · La bacteria es…

**Cálculos:** 1, con tolerancia de 3 %.

**Preguntas de análisis:**
1. ¿Qué antibiótico podría recomendar un médico y cuál no? Usa tus datos.
2. ¿Por qué no basta con escoger el halo más grande?
3. Una persona con gripa pide un antibiótico. Explica por qué no le sirve.
4. ¿Qué puede pasar con la población de bacterias si una persona suspende el antibiótico antes de tiempo? Explícalo con la selección natural, sin decir que «la bacteria se acostumbra».

---

## 5. Fotosíntesis: burbujas según la luz

**Tema:** Energía y células · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#fotosintesis`

**Pregunta:** ¿Cómo cambia la rapidez de la fotosíntesis cuando la planta recibe menos luz?

**Objetivo:** Contar las burbujas que suelta una rama de Elodea a distintas distancias de una lámpara y relacionarlas con la intensidad de la luz.

**Materiales:** Rama de Elodea, vaso con agua y bicarbonato de sodio (da CO₂), lámpara LED, regla y cronómetro.

**Seguridad:**
- No mojes la lámpara ni el enchufe: hay riesgo de descarga eléctrica.
- Una lámpara que calienta cambia dos variables a la vez: usa LED.
- No botes la Elodea en quebradas ni humedales: puede invadirlos.
- Seca la Elodea y bótala en la basura.

**Referentes:** DBA 7.3 · Estándar: mecanismos de obtención de energía · Priorizado: 7.°, producción de energía

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_DISTANCIAS` | Pon la lámpara a 10, 15, 20, 30 y 40 cm con el control. En cada distancia, toca el cronómetro y cuenta las burbujas de un minuto. | Cerca de la lámpara salen muchas burbujas; lejos, pocas. | Contar apenas se mueve la lámpara: la planta tarda unos minutos en acomodarse a la nueva luz. |
| `STATE_03_OSCURIDAD` | Toca la lámpara para apagarla y cuenta otra vez con el cronómetro. Es el control. | Sin luz dejan de salir burbujas. | — |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Distancia (cm) · Burbujas por minuto

**Cálculos:** 1, con tolerancia de 2 %.

**Partículas:**
- *Antes de la luz:* En el agua hay CO₂ disuelto (viene del bicarbonato) y moléculas de agua.
- *Con luz:* Con la energía de la luz, el cloroplasto arma una molécula de glucosa con 6 CO₂ y 6 H₂O, y suelta 6 O₂: son las burbujas que contaste.

**Preguntas de análisis:**
1. ¿Qué variable cambiaste, cuál mediste y cuáles dejaste iguales?
2. Al pasar de 10 a 30 cm la luz baja 9 veces. ¿Las burbujas también bajaron 9 veces? ¿Por qué puede ser?
3. ¿Para qué sirve contar con la lámpara apagada?
4. Si se tala un bosque, ¿qué pasa con la entrada de CO₂ a las plantas de esa zona?

---

## 6. ¿Quién gasta y quién produce CO₂?

**Tema:** Energía y células · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#gases`

**Pregunta:** ¿Las plantas solo hacen fotosíntesis o también respiran?

**Objetivo:** Comparar con azul de bromotimol el cambio de CO₂ que producen una planta con luz, una planta en la oscuridad y semillas que germinan.

**Materiales:** Cuatro tubos con tapón, azul de bromotimol en verde, dos ramas de Elodea, semillas de arveja que germinan (en una malla, encima del líquido), papel de aluminio y lámpara.

**Seguridad:**
- El azul de bromotimol mancha: no lo toques ni lo pruebes.
- Si soplas con un pitillo para dejar el indicador en verde, no aspires el líquido.
- Al terminar, bota los residuos donde indique el docente y lávate las manos.

**Referentes:** DBA 7.3 · Estándar: mecanismos de obtención de energía; ciclos de los elementos · Priorizado: 7.°, producción de energía; ciclos del carbono, el nitrógeno y el agua y su relación con la acidez

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_MONTAJE` | Pon una Elodea en el tubo 1, la otra en el tubo 2 y las semillas en el tubo 3. El tubo 4 queda solo con el indicador. | Los tubos quedan armados y verdes. | Poner algo en el tubo 4: se pierde el control. |
| `STATE_03_OSCURIDAD` | Envuelve el tubo 2 con papel de aluminio para que no le llegue luz. | El tubo 2 queda tapado. | Tapar el tubo 1: las dos plantas quedarían en la oscuridad y no se podría comparar. |
| `STATE_04_ESPERAR` | Toca el reloj para dejar los tubos 24 horas cerca de la lámpara. | El tubo 1 pasa a azul; el 2 y el 3, a amarillo; el 4 sigue verde. | — |
| `STATE_05_OBSERVAR` | Toca cada tubo y anota su color final. | Se registran los cuatro colores. | — |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Tubo · Color inicial · Color final · El CO₂… · Lo que explica el cambio

**Partículas:**
- *Tubo 1: Elodea con luz:* La planta con luz gasta más CO₂ del que produce: queda poco CO₂ y el indicador se pone azul.
- *Tubo 3: semillas germinando:* Las semillas solo respiran: gastan O₂ y producen CO₂. Con mucho CO₂, el indicador se pone amarillo.

**Preguntas de análisis:**
1. ¿Qué tubos comparas para saber si las plantas respiran? ¿Qué muestran?
2. ¿Para qué sirve el tubo 4?
3. En el tubo 1 también hay respiración. ¿Por qué el agua queda azul y no amarilla?
4. ¿Es cierto que las plantas respiran solo de noche? Corrige la frase con tus datos.

---

## 7. Amilasa: la enzima que empieza la digestión

**Tema:** Nutrición · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#amilasa`

**Pregunta:** ¿Cómo influye la temperatura en el trabajo de una enzima digestiva?

**Objetivo:** Medir el tiempo que tarda la amilasa en digerir el almidón a cinco temperaturas y explicar por qué hay una temperatura mejor.

**Materiales:** Solución de almidón al 1 %, solución de amilasa, cinco tubos, baños a 5, 20, 37, 50 y 80 °C, lugol, placa con pozos y cronómetro.

**Seguridad:**
- El lugol mancha la piel y la ropa.
- El baño a 80 °C quema: usa pinzas.
- Usa amilasa comercial y no saliva de otras personas: así evitas contagios.
- Al terminar, bota los residuos donde indique el docente y lávate las manos.

**Referentes:** Profundización de 8.°. DBA sin DBA directo (enzimas); apoya 8.4 (regulación de funciones) y 9.5 (proteínas y su función) · Estándar: sistemas de órganos; genes, proteínas y funciones celulares (8.°–9.°) · Priorizado: 8.°, regulación de las funciones vitales e interacción de sistemas

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_ENZIMA` | Lleva la amilasa a cada uno de los cinco tubos. Todos reciben la misma cantidad. | La reacción empieza en cada tubo. | Agregar dos veces al mismo tubo: con más enzima, la comparación deja de ser justa. |
| `STATE_03_PROBAR` | Toca cada tubo: verás la placa con una gota por minuto. Anota el primer pozo ámbar. | Los pozos pasan de azul oscuro a café y a ámbar cuando se acaba el almidón. | Escoger un pozo café: todavía queda almidón. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Temperatura (°C) · Primer pozo ámbar (min) · Rapidez (100 ÷ tiempo)

**Partículas:**
- *Antes de la enzima:* El almidón es una cadena larga de unidades de glucosa. El dibujo muestra ocho unidades unidas.
- *Con amilasa a 37 °C:* La amilasa de la saliva corta la cadena por dentro, en trozos cada vez más cortos, y al final deja sobre todo maltosa (dos glucosas); cada corte usa una molécula de agua. El lugol ya no se pone azul porque se acabaron las cadenas largas que atrapan el yodo. La enzima no se gasta.

**Preguntas de análisis:**
1. ¿A cuál temperatura fue más rápida la enzima? Compárala con la de tu cuerpo.
2. El tubo de 5 °C y el de 80 °C fueron los peores, pero por razones distintas. Explícalas.
3. ¿Qué tubo haría falta para comprobar que el calor solo no digiere el almidón?
4. ¿Por qué una galleta de sal sabe un poco dulce si la masticas mucho rato?

---

## 8. ¿Qué nutrientes tiene cada alimento?

**Tema:** Nutrición · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#nutrientes`

**Pregunta:** ¿Qué nutrientes tiene cada alimento y cómo se comprueba?

**Objetivo:** Identificar almidón, azúcares reductores, proteínas y lípidos en cinco alimentos con pruebas de color, comparando con un control.

**Materiales:** Gradilla con 6 tubos: agua, arepa de maíz molida en agua, miel diluida, clara de huevo, aceite y el alimento X; Lugol, Benedict, Biuret, Sudán III y baño maría.

**Seguridad:**
- El Biuret tiene NaOH, que quema la piel: guantes y gafas.
- El Lugol mancha la piel y la ropa.
- El Sudán III está disuelto en alcohol, que es inflamable: aléjalo de la plancha.
- No pruebes los alimentos del laboratorio.
- Los residuos con cobre (Benedict y Biuret) van a su contenedor, no al desagüe.

**Referentes:** Profundización de 7.°. DBA sin DBA directo en biología; las pruebas de Benedict, Biuret y Sudán III están en el DBA 11.4 (química); apoya 7.3 · Estándar: reconozco en diversos grupos taxonómicos la presencia de las mismas moléculas orgánicas (6.°–7.°) · Priorizado: 7.°, alimentación: alimentos locales y menos ultraprocesados

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_LUGOL` | Lleva el Lugol a la gradilla: caen 3 gotas en cada tubo. Compara los colores y averigua qué tiene el alimento X. | La arepa se pone azul oscura; el alimento X también, si tiene almidón. | Usar otro reactivo sobre los mismos tubos: por eso se cambian las muestras en cada prueba. |
| `STATE_03_BENEDICT` | Lleva el Benedict a la gradilla y después pasa la gradilla al baño maría durante 3 minutos. | La miel cambia de azul a rojo ladrillo; el alimento X también, si tiene azúcares reductores. | No calentar: el Benedict sigue azul en todos los tubos. |
| `STATE_04_BIURET` | Lleva el Biuret a la gradilla. | La clara de huevo se pone violeta; el alimento X también, si tiene proteínas. | — |
| `STATE_05_SUDAN` | Lleva el Sudán III a la gradilla. | El aceite se tiñe de rojo; el alimento X también, si tiene lípidos. | — |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Muestra · Lugol · Benedict · Biuret · Sudán III · ¿Qué nutrientes tiene?

**Partículas:**
- *Benedict antes de calentar:* La glucosa de la miel con el reactivo de Benedict, que tiene Cu²⁺ (azul). El citrato, que mantiene disuelto el Cu²⁺, no se dibuja.
- *Benedict después de calentar:* La glucosa perdió 2 electrones. Cada Cu²⁺ ganó uno y se formó Cu₂O, el sólido rojo ladrillo.

**Preguntas de análisis:**
1. ¿Qué función cumple el tubo con agua en cada prueba?
2. El azúcar de mesa (sacarosa) da negativa la prueba de Benedict aunque es un carbohidrato. ¿Qué muestra eso?
3. Una arepa con queso, ¿qué pruebas daría positivas? Justifica con sus ingredientes.
4. ¿Por qué una lonchera con solo carbohidratos no es una alimentación completa?

---

## 9. Pulso y ejercicio: el cuerpo se regula

**Tema:** Sistemas del cuerpo · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#pulso`

**Pregunta:** ¿Por qué el corazón late más rápido durante el ejercicio y cómo vuelve a la calma?

**Objetivo:** Medir la frecuencia cardíaca en reposo, en actividad y en recuperación, y explicar el cambio como una respuesta de regulación del cuerpo.

**Materiales:** Un voluntario, cronómetro y espacio seguro para moverse.

**Seguridad:**
- Lávate las manos antes y después de tomarle el pulso a otra persona.
- Pregunta siempre si la persona puede hacer ejercicio: nadie participa con asma en crisis, lesión o malestar.
- Si siente mareo, dolor en el pecho o le falta el aire, se detiene de inmediato.
- No presiones el cuello con fuerza para buscar el pulso: toma el de la muñeca.
- Participar es voluntario y los datos de cada quien son privados.
- No hay residuos: guarda el cronómetro y anota los datos.

**Referentes:** DBA 8.4 · Estándar: hormonas y regulación; sistemas de órganos · Priorizado: 8.°, regulación de las funciones

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Esta práctica no usa sustancias ni calor: no necesitas bata ni gafas. Tócalas para guardarlas y empezar. El equipo de protección se escoge según el riesgo, no por costumbre. | Se guardan la bata y las gafas y se habilitan los materiales. | — |
| `STATE_02_MEDIR` | Toca cada tarjeta en orden: reposo, caminar, saltar y las dos de recuperación. En cada una cuenta el pulso durante 15 segundos. | El contador muestra los latidos de 15 segundos. | Contar un minuto entero mientras la persona ya está descansando: el pulso cambia mientras cuentas. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Momento · Latidos en 15 s · Latidos por minuto

**Cálculos:** 1, con tolerancia de 4 %.

**Preguntas de análisis:**
1. Describe con tus datos cómo cambió el pulso en los cinco momentos.
2. ¿Cómo se coordinan el sistema nervioso, el circulatorio y el respiratorio para que el pulso suba al saltar? Explica el recorrido de esa orden.
3. ¿Por qué el pulso no vuelve de inmediato al valor de reposo?
4. Dos personas saltan lo mismo y una se recupera más rápido. ¿Qué puede explicarlo?

---

## 10. Esquejes: una planta nueva sin semillas

**Tema:** Reproducción · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#esquejes`

**Pregunta:** ¿Puede nacer una planta nueva sin semilla y sin dos progenitores?

**Objetivo:** Comparar cuatro esquejes de una misma planta y explicar la reproducción asexual y la variabilidad que produce.

**Materiales:** Una planta madre (por ejemplo, de menta o de geranio), tijeras limpias, cuatro vasos: uno con agua, uno con tierra húmeda, uno con tierra seca y uno para la hoja.

**Seguridad:**
- Las tijeras se usan con la punta hacia abajo y lejos de los dedos.
- No cortes plantas de un parque, un humedal o una zona protegida.
- Lávate las manos después de tocar tierra.
- No siembres en el campo especies que no son de la región.
- La tierra usada vuelve a la huerta; los esquejes que no prendieron van al compostaje.

**Referentes:** DBA 8.5 · Estándar: sistemas de reproducción; reproducción asexual · Priorizado: 8.°, reproducción y preservación

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CORTAR` | Toca las tijeras y luego la planta madre para cortar tres esquejes con nudo y una hoja sola. | Aparecen los cuatro trozos sobre el mesón. | Cortar sin nudo: el trozo no puede formar raíces. |
| `STATE_03_SEMBRAR` | Pon cada trozo en su vaso: agua, tierra húmeda, tierra seca y el de la hoja sola. | Quedan los cuatro montajes. | — |
| `STATE_04_ESPERAR` | Toca el reloj para dejar pasar 14 días. | Los esquejes en agua y en tierra húmeda echan raíces. | — |
| `STATE_05_REVISAR` | Toca cada vaso y anota si echó raíces y cuántas. | Se registran los cuatro montajes. | — |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Montaje · ¿Echó raíces? · Raíces contadas · Tipo de reproducción

**Preguntas de análisis:**
1. ¿Qué condiciones necesitó el esqueje para formar raíces? Usa tus datos.
2. ¿Por qué la hoja de menta no formó una planta, si en la violeta africana una hoja sí sirve para sembrar? ¿Qué parte le faltaba a tu montaje?
3. Las plantas nuevas, ¿son idénticas a la madre o distintas? ¿Qué ventaja y qué riesgo tiene eso?
4. Un cultivo entero sembrado con esquejes de una sola planta, ¿por qué es más vulnerable a una plaga?

---

## 11. Sacar el ADN de una fresa

**Tema:** Genética · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#adn`

**Pregunta:** ¿Dónde está el ADN y cómo se puede sacar de las células?

**Objetivo:** Extraer ADN de fresa con materiales caseros, explicar qué hace cada reactivo y relacionar el resultado con la estructura de la célula.

**Materiales:** Fresas, bolsa resellable, jabón lavaplatos, sal, agua, vaso, embudo con filtro de tela, tubo y alcohol antiséptico bien frío.

**Seguridad:**
- El alcohol es inflamable: lejos de llamas y de la plancha.
- No te lleves nada a la boca: el jabón hace daño.
- El alcohol frío puede irritar los ojos: usa gafas.
- La mezcla se bota por el desagüe con bastante agua; la fresa machacada va al compostaje.

**Referentes:** DBA 9.5 · Estándar: modelo de la doble hélice y transmisión del material hereditario; el ADN como herramienta de análisis genético · Priorizado: 9.°, estructura del ADN y concepto de gen

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_MACHACAR` | Toca la bolsa con fresas para machacarlas durante 2 minutos. | Queda un puré de fresa. | Machacar poco: salen menos células rotas y menos ADN. |
| `STATE_03_LISIS` | Prepara la solución: lleva el jabón y la sal al vaso con agua. | El agua queda con jabón y sal disueltos. | Agitar fuerte y hacer espuma: la espuma arrastra el ADN. |
| `STATE_04_MEZCLAR` | Lleva la bolsa al vaso y mezcla suave. | La solución se pone rosada. | — |
| `STATE_05_FILTRAR` | Lleva el vaso al embudo con filtro. | Pasa un líquido rosado y los trozos quedan en el filtro. | Exprimir el filtro: pasan trozos y el líquido queda turbio. |
| `STATE_06_ALCOHOL` | Deja caer el alcohol frío por la pared del tubo, sin mezclar. | En el límite entre las dos capas aparecen hebras blancas de ADN. | Revolver: el ADN se rompe en trozos y ya no se ve el hilo. |
| `STATE_07_RECOGER` | Toca la varilla para enrollar el ADN y pesarlo. | El ADN se enrolla en la varilla. | — |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Paso · Lo que se observa · Para qué sirve

**Partículas:**
- *En el filtrado:* El ADN queda disuelto en el agua con sal y jabón, rodeado de moléculas de agua.
- *Con alcohol frío:* El alcohol no rodea bien al ADN: sus moléculas se juntan entre sí y salen de la solución como hebras blancas.

**Preguntas de análisis:**
1. ¿Qué habría pasado si no usas jabón? ¿Y si no machacas la fresa?
2. ¿Por qué el ADN aparece justo entre las dos capas?
3. Las hebras que viste, ¿son una sola molécula de ADN? Explica.
4. En una prueba de paternidad y en la identificación de una madera incautada se empieza por extraer ADN. ¿Qué información aporta el ADN en cada caso y por qué no bastaría con mirar la muestra?

---

## 12. Cruces de Mendel con maíz

**Tema:** Genética · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#punnett`

**Pregunta:** ¿Por qué de dos padres morados pueden nacer hijos amarillos?

**Objetivo:** Contar fenotipos en mazorcas de dos cruces, calcular la proporción y compararla con la predicción del cuadro de Punnett.

**Materiales:** Dos mazorcas de maíz de cruces conocidos, lupa y hoja para contar.

**Seguridad:**
- Las mazorcas de laboratorio no se comen.
- Lávate las manos al terminar.
- Las mazorcas se guardan para el siguiente curso.

**Referentes:** DBA 9.4 · Estándar: reproducción sexual y variabilidad; herencia · Priorizado: 9.°, herencia mendeliana

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Esta práctica no usa sustancias ni calor: no necesitas bata ni gafas. Tócalas para guardarlas y empezar. El equipo de protección se escoge según el riesgo, no por costumbre. | Se guardan la bata y las gafas y se habilitan los materiales. | — |
| `STATE_02_CONTAR` | Toca cada mazorca y cuenta sus granos morados y amarillos. | Se ve la mazorca ampliada con sus granos. | Contar solo una fila: las filas no tienen la misma proporción. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Mazorca · Granos morados · Granos amarillos · Proporción observada (aprox.)

**Cálculos:** 2, con tolerancia de 3 % y 3 %.

**Preguntas de análisis:**
1. Dibuja el cuadro de Punnett de Pp × Pp y marca los genotipos que dan grano amarillo.
2. ¿Por qué tus proporciones no salieron exactas? ¿Qué pasaría al sumar los datos de todo el curso?
3. Un grano morado, ¿qué genotipos puede tener? ¿Cómo se averiguaría?
4. ¿En qué parte de la meiosis se separan los alelos P y p?

---

## 13. Selección natural: polillas en dos bosques

**Tema:** Evolución · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#seleccion`

**Pregunta:** ¿Cómo cambia una población cuando el ambiente cambia?

**Objetivo:** Simular tres generaciones de depredación sobre polillas claras y oscuras en dos ambientes y explicar el cambio con la selección natural.

**Materiales:** Dos fondos (corteza clara y corteza con hollín), 40 polillas de papel de cada color (20 de cada color para cada bosque), cronómetro.

**Seguridad:**
- No hay riesgo químico: cuida las tijeras y recoge el papel al terminar.
- Guarda las polillas de papel para el siguiente curso.

**Referentes:** DBA 9.6 · Estándar: teorías sobre el origen de las especies; selección natural · Priorizado: 9.°, selección natural y diversidad

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Esta práctica no usa sustancias ni calor: no necesitas bata ni gafas. Tócalas para guardarlas y empezar. El equipo de protección se escoge según el riesgo, no por costumbre. | Se guardan la bata y las gafas y se habilitan los materiales. | — |
| `STATE_02_GENERACIONES` | Toca cada bosque para cazar durante 10 segundos. Hazlo en las tres generaciones: anota lo que queda y toca el reloj para la siguiente. | Desaparecen sobre todo las polillas que contrastan con el tronco. | Cazar dos veces el mismo bosque en la misma generación. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Bosque · Generación · Claras · Oscuras · Oscuras (%)

**Cálculos:** 1, con tolerancia de 3 %.

**Preguntas de análisis:**
1. Compara los dos bosques al final. ¿Qué cambió y por qué?
2. ¿Alguna polilla cambió de color durante la práctica? Corrige la frase «las polillas se adaptaron oscureciéndose».
3. ¿Qué pasaría en el bosque con hollín si se limpia el aire y los troncos vuelven a aclararse?
4. ¿Qué papel cumple la variabilidad inicial? ¿Qué pasaría si todas fueran claras?

---

## 14. ¿Está sana esta quebrada? Bioindicadores

**Tema:** Ecosistemas y ambiente · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#agua`

**Pregunta:** ¿Qué dicen los animales pequeños de una quebrada sobre la calidad de su agua?

**Objetivo:** Identificar invertebrados acuáticos en tres puntos de una quebrada, calcular un índice biótico y relacionarlo con la contaminación.

**Materiales:** Tres bandejas con muestras del fondo de la quebrada (punto 1: arriba del pueblo; punto 2: frente al pueblo; punto 3: abajo del vertimiento), pinzas, lupa y clave de grupos.

**Seguridad:**
- Nunca entres solo a una quebrada ni con creciente; ve con un adulto.
- Usa botas y guantes: el agua puede tener bacterias o vidrios.
- Devuelve los animales vivos al agua después de contarlos.
- No tomes agua de la quebrada ni te lleves las manos a la cara.
- El agua y el sedimento vuelven a la quebrada, en el mismo punto de donde salieron.

**Referentes:** DBA 7.4; se relaciona con 11.5 · Estándar: ciclos del agua y de los elementos; importancia del agua; contaminación del entorno y salud · Priorizado: 7.°, ciclos del carbono, el nitrógeno y el agua; 6.°, causas y consecuencias de una problemática ambiental del territorio

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_REVISAR` | Toca cada bandeja y cuenta los invertebrados de cada grupo. | Se ve la bandeja con los animales encontrados. | Contar el mismo animal dos veces: sepáralos a un lado cuando los cuentes. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Punto · Plecóptero · Efemeróptero · Tricóptero · Caracol · Larva de mosquito · Tubifex · Individuos · Grupos distintos · Índice · Calidad del agua

**Cálculos:** 1, con tolerancia de 3 %.

**Preguntas de análisis:**
1. ¿En qué punto está más sana la quebrada? Justifica con el índice y con los grupos encontrados.
2. El punto 3 tenía muchos individuos pero de pocos grupos. ¿Por qué un número alto de animales no significa agua limpia?
3. ¿Qué le pasa al oxígeno del agua cuando llegan aguas residuales?
4. Propón dos acciones para el pueblo del punto 2 y di qué esperarías ver en la quebrada después.
5. ¿Qué le pasaría a tu índice si en el punto 1 hubiera un solo plecóptero en lugar de cinco? El BMWP verdadero solo mira qué grupos hay, no cuántos: ¿qué ventaja y qué desventaja tiene cada forma de contar?

---

## 15. ¿Qué suelo retiene más agua?

**Tema:** Ambiente y ciclos · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#suelo`

**Pregunta:** ¿Por qué en unos suelos el agua se va de una y en otros se queda?

**Objetivo:** Comparar la infiltración y la retención de agua en arena, arcilla y suelo franco, y relacionarlas con el ciclo del agua y la erosión.

**Materiales:** Tres columnas con 200 g de suelo seco (arena, arcilla y suelo franco), tres vasos para recoger, probeta con 100 mL de agua y cronómetro.

**Seguridad:**
- No uses tierra de un sitio contaminado ni con vidrios.
- Lávate las manos después de tocar el suelo.
- Seca lo que se derrame: el piso mojado resbala.
- El suelo usado se seca y vuelve a la huerta; el agua va al desagüe.

**Referentes:** DBA 7.4 · Estándar: el suelo como depósito de nutrientes; erosión · Priorizado: 7.°, suelo y ciclos de la materia

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los materiales. | Tocar cualquier material sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_VASOS` | Pon un vaso debajo de cada columna. | Cada columna queda con su vaso. | — |
| `STATE_03_AGUA` | Echa los 100 mL de agua en cada columna, pasa a la probeta lo que recojas y mide el volumen y el tiempo. | En la arena el agua sale pronto; en la arcilla casi no sale. | Echar el agua de golpe: se desborda por los lados y no atraviesa el suelo. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

Los resultados de la tabla no salen solos: el estudiante los elige o los calcula en el paso `STATE_RESULTADOS`.

**Tabla de datos:** Suelo · Agua recogida (mL) · Tiempo en salir (s) · Agua retenida (mL)

**Cálculos:** 1, con tolerancia de 3 %.

**Partículas:**
- *Arena:* Los granos de arena son grandes y entre ellos quedan huecos amplios: el agua pasa rápido y casi no se queda.
- *Arcilla:* Las partículas de arcilla son diminutas y dejan huecos muy estrechos: el agua entra despacio y queda retenida entre ellas.

**Preguntas de análisis:**
1. Ordena los tres suelos por el agua que retienen. Explica la diferencia con el tamaño de sus partículas.
2. ¿Cuál suelo escogerías para una huerta? ¿Por qué?
3. En una ladera sin vegetación, el agua no alcanza a entrar al suelo. ¿Qué consecuencias trae?
4. Con tus datos, explica qué pasaría con el agua de una lluvia fuerte si toda la ladera fuera de arcilla y qué pasaría si fuera de arena. ¿Qué papel cumple entonces el suelo en el ciclo del agua?
