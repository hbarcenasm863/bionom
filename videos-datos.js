/* Datos de los videos de BioNom (ver videos.js). En chk la primera opción es la correcta: el sitio las baraja.
   Sin DBA propio (el 8.4 no nombra estos sistemas). Estándar de 6.°-7.°: «Explico las funciones de los seres vivos a partir de las relaciones entre diferentes sistemas de órganos.» */
window.VIDEOS_DATOS={
'recorrido-circulatorio':{tit:"¿Por qué la sangre pasa dos veces por el corazón?",src:'video/recorrido-circulatorio.mp4',sub:'video/recorrido-circulatorio.vtt',img:'video/recorrido-circulatorio.webp',seg:90.6,
 saltos:[["Lado derecho", 9.0], ["Pulmones", 22.4], ["Lado izquierdo", 45.4], ["Capilares", 55.3], ["Los dos circuitos", 71.5]],
 antes:{q:"¿por qué crees que la sangre pasa dos veces por el corazón en cada vuelta?",o:["Para limpiarse dos veces.", "Una vez va a los pulmones y otra al resto del cuerpo.", "Porque el corazón le pone oxígeno.", "No lo sé todavía."]},
 chk:[
  {q:"¿Qué lleva la arteria pulmonar?",o:[
   ["Sangre pobre en O₂, hacia los pulmones.", "Correcto: viene del cuerpo, donde entregó oxígeno. Es arteria porque sale del corazón, no por el oxígeno que lleva."],
   ["Sangre rica en O₂, hacia los pulmones.", "No: todavía no ha pasado por los pulmones, donde recoge el oxígeno."],
   ["Sangre rica en O₂, hacia el cuerpo.", "No: esa es la aorta."],
   ["Sangre pobre en O₂, hacia el corazón.", "No: esas son las venas cavas."]]},
  {q:"¿Por qué el ventrículo izquierdo tiene la pared más gruesa que el derecho?",o:[
   ["Porque impulsa la sangre a todo el cuerpo.", "Correcto: necesita más fuerza (más presión) que para llegar a los pulmones, que están cerca y oponen poca resistencia."],
   ["Porque guarda más sangre.", "No: los dos impulsan casi la misma cantidad en cada latido."],
   ["Porque allí se produce el oxígeno.", "No: el oxígeno entra en los pulmones."],
   ["Porque recibe la sangre de las venas cavas.", "No: esa llega al lado derecho."]]},
  {q:"Un bebé nace con un orificio en la pared que separa los dos ventrículos. ¿Qué puede ocurrir?",o:[
   ["Que se mezcle sangre rica y pobre en O₂.", "Correcto: por el orificio, parte de la sangre de un lado pasa al otro."],
   ["Que la sangre no llegue a los pulmones.", "No: el camino a los pulmones sigue abierto."],
   ["Que el corazón ponga menos O₂ en la sangre.", "No: el corazón no pone oxígeno: la sangre lo recoge en los pulmones."],
   ["Que la sangre se vuelva azul.", "No: la sangre siempre es roja. En algunas enfermedades del corazón la piel se ve azulada, pero la sangre no es azul."]]}],
 trans:[
  ["La pregunta", "Torso translúcido con corazón, pulmones, arterias y venas; un glóbulo rojo marcado. En pantalla: Su lado derecho está a tu izquierda.", "En una vuelta completa, la sangre pasa dos veces por el corazón. ¿Por qué? Sigamos a un glóbulo rojo."],
  ["Del cuerpo al corazón", "Acercamiento al corazón; el glóbulo, con una sola O₂ pegada, entra por la vena cava. En pantalla: Azul: pobre en O₂; rojo: rica. La sangre siempre es roja · 1 Vena cava · 2 Aurícula derecha · 3 Ventrículo derecho.", "Viene del cuerpo, con poco oxígeno. Entra por una vena cava a la aurícula derecha, la cavidad que recibe la sangre. De ahí baja al ventrículo derecho, la cavidad que la impulsa."],
  ["A los pulmones", "Sale por la arteria pulmonar al pulmón; recoge O₂ y cambia de azul a rojo. En pantalla: 4 Arteria pulmonar · 5 Pulmones: entra O₂, sale CO₂.", "El ventrículo derecho lo impulsa por la arteria pulmonar hasta los pulmones. Allí recoge oxígeno, y la sangre deja dióxido de carbono."],
  ["De vuelta al corazón", "Vuelve por una vena pulmonar, sin cambiar de color ni de O₂ dentro del corazón. En pantalla: 6 Vena pulmonar · 7 Aurícula izquierda · El corazón no pone O₂ · Circuito pulmonar (circulación menor).", "Vuelve por una vena pulmonar a la aurícula izquierda. El oxígeno lo recogió en los pulmones, no en el corazón. Ese fue el primer circuito: el pulmonar."],
  ["Al resto del cuerpo", "Ventrículo izquierdo resaltado y un corte que compara las dos paredes; el glóbulo sale por la aorta. En pantalla: 8 Ventrículo izquierdo · 9 Aorta.", "Ahora baja al ventrículo izquierdo. Su pared es más gruesa, porque impulsa la sangre a todo el cuerpo. Sale por la aorta."],
  ["En los capilares", "La aorta en el torso; vista ampliada de un capilar en un músculo; regreso por las venas. En pantalla: 10 Capilares: el O₂ sale de la sangre y el CO₂ entra a ella · 11 Venas · Circuito sistémico (circulación mayor).", "En los capilares, entrega parte de su oxígeno a las células. La sangre recoge dióxido de carbono. Regresa por las venas a la aurícula derecha, donde empezó. Ese es el segundo circuito: el sistémico."],
  ["Los dos circuitos", "Esquema en forma de ocho, con sangre en los dos circuitos a la vez. En pantalla: Lado derecho: a los pulmones · Lado izquierdo: al resto del cuerpo · Laten al mismo tiempo.", "Por eso pasa dos veces: una para ir a los pulmones, y otra para ir al resto del cuerpo. Los dos lados laten al mismo tiempo."],
  ["Ahora tú", "Corazón en gris, con la arteria pulmonar resaltada en un color neutro. En pantalla: ¿Rica o pobre en O₂?", "Ahora tú: ¿la arteria pulmonar lleva sangre rica o pobre en oxígeno?"]]},
'recorrido-respiratorio':{tit:"¿Cómo llega el oxígeno a tu sangre?",src:'video/recorrido-respiratorio.mp4',sub:'video/recorrido-respiratorio.vtt',img:'video/recorrido-respiratorio.webp',seg:85.0,
 saltos:[["Cómo entra el aire", 5.1], ["El camino", 18.9], ["Alvéolos", 39.4], ["El intercambio", 46.9], ["Cómo sale", 63.0]],
 antes:{q:"¿qué hace que el aire entre a los pulmones?",o:["Los pulmones se inflan con sus propios músculos.", "El diafragma baja y el tórax se agranda.", "El corazón lo aspira.", "No lo sé todavía."]},
 chk:[
  {q:"Si la pared de los alvéolos se vuelve gruesa, ¿qué ocurre?",o:[
   ["Pasa menos oxígeno a la sangre.", "Correcto: la difusión es más lenta a través de una pared gruesa. Así ocurre, por ejemplo, en la fibrosis pulmonar."],
   ["Pasa más oxígeno a la sangre.", "No: una pared gruesa dificulta el paso, no lo facilita."],
   ["Pasan burbujas de aire a la sangre.", "No: a la sangre no pasa aire en burbujas: cada gas pasa disuelto, por difusión."],
   ["El oxígeno pasa de la sangre al alvéolo.", "No: sigue pasando del alvéolo, donde hay más, a la sangre, donde hay menos; solo que más lento."]]},
  {q:"¿Qué ocurre cuando el diafragma se contrae?",o:[
   ["Baja, el tórax se agranda y entra aire.", "Correcto: la presión adentro queda menor que la de afuera."],
   ["Sube, el tórax se encoge y sale aire.", "No: eso ocurre cuando se relaja."],
   ["Baja, el tórax se encoge y sale aire.", "No: si baja, el tórax se agranda."],
   ["Sube, el tórax se agranda y entra aire.", "No: al contraerse baja, no sube."]]},
  {q:"El aire inhalado tiene cerca de 21 % de oxígeno y el exhalado, cerca de 16 %. ¿Qué se puede concluir de estos datos?",o:[
   ["Que solo una parte del oxígeno pasó a la sangre.", "Correcto: por eso el aire exhalado todavía tiene oxígeno."],
   ["Que todo el oxígeno pasó a la sangre.", "No: entonces el aire exhalado tendría 0 %."],
   ["Que los pulmones produjeron oxígeno.", "No: el porcentaje bajó, no subió."],
   ["Que el aire exhalado es solo dióxido de carbono.", "No: tiene cerca de 4 % de dióxido de carbono; la mayor parte es nitrógeno y todavía hay oxígeno."]]}],
 trans:[
  ["La pregunta", "Torso translúcido con pulmones y tráquea; entran puntos de aire. En pantalla: ¿Cómo llega el O₂ a tu sangre?", "Respira hondo. ¿Cómo llega el oxígeno hasta tu sangre?"],
  ["Cómo entra el aire", "El diafragma baja, después se agrandan tórax y pulmones, y entra el aire. En pantalla: Los pulmones no tienen músculos que los inflen · Diafragma: se contrae y baja · Tórax (el pecho): se agranda · Los músculos entre las costillas las levantan · Presión adentro: disminuye.", "Primero debe entrar el aire. Los pulmones no tienen músculos que los inflen. El diafragma se contrae y baja. El tórax se agranda, la presión adentro disminuye y el aire entra."],
  ["De la nariz a la tráquea", "Cabeza y cuello translúcidos, de lado; los puntos de aire siguen el camino. En pantalla: 1 Nariz · 2 Faringe · 3 Laringe · 4 Tráquea.", "Ahora sigamos su camino. En la nariz, el aire se filtra, se calienta y se humedece. Pasa por la faringe y la laringe, y baja por la tráquea."],
  ["Los bronquios", "Pulmones translúcidos con el árbol bronquial que se ramifica. En pantalla: 5 Bronquios · 6 Bronquiolos.", "La tráquea se divide en dos bronquios. Dentro de los pulmones se ramifican en tubos cada vez más finos: los bronquiolos."],
  ["Los alvéolos", "Vista ampliada: racimo de alvéolos envuelto en capilares. En pantalla: 7 Alvéolos.", "Al final están los alvéolos: cientos de millones de bolsitas rodeadas de capilares."],
  ["El intercambio de gases", "Corte de un alvéolo junto a un capilar; primero pasa el O₂ a la sangre, después el CO₂ al alvéolo. En pantalla: O₂ → sangre · CO₂ → alvéolo · Difusión: de donde hay más a donde hay menos · Pasan gases disueltos, no burbujas de aire.", "Su pared es muy delgada. El oxígeno pasa del alvéolo a la sangre por difusión: de donde hay más a donde hay menos. El dióxido de carbono también se difunde, pero al revés: de la sangre al alvéolo."],
  ["Cómo sale el aire", "El diafragma sube y el aire sale; dos barras comparan el aire que entra y el que sale. En pantalla: Diafragma: se relaja y sube · O₂: 21 % → 16 % · CO₂: 0,04 % → 4 % (valores aproximados).", "Al exhalar, el diafragma se relaja y sube. El aire sale con menos oxígeno y más dióxido de carbono que el que entró, pero todavía lleva oxígeno."],
  ["Ahora tú", "Alvéolo con pared delgada y alvéolo con pared gruesa, con los glóbulos en gris, sin mostrar cuánto oxígeno pasa. En pantalla: ¿Cómo cambia el paso de O₂?", "Ahora tú: si la pared del alvéolo se vuelve gruesa, ¿cómo cambia el paso de oxígeno a la sangre?"]]},
'viaje-de-un-bocado':{tit:"¿Cómo llega un bocado hasta tus células?",src:'video/viaje-de-un-bocado.mp4',sub:'video/viaje-de-un-bocado.vtt',img:'video/viaje-de-un-bocado.webp',seg:82.1,
 saltos:[["Boca", 5.7], ["Esófago", 13.9], ["Estómago", 21.6], ["Intestino delgado", 33.4], ["Absorción", 45.2], ["Intestino grueso", 59.1]],
 antes:{q:"¿dónde pasan a la sangre la mayoría de los nutrientes?",o:["En el estómago.", "En el intestino delgado.", "En el hígado.", "No lo sé todavía."]},
 chk:[
  {q:"Si las vellosidades se aplanan, ¿qué ocurre?",o:[
   ["Se absorben menos nutrientes, porque hay menos superficie.", "Correcto: ocurre, por ejemplo, en la enfermedad celíaca sin tratar."],
   ["Se absorben más nutrientes, porque pasan sin obstáculos.", "No: una pared lisa tiene menos superficie."],
   ["Se absorbe lo mismo, porque el estómago lo compensa.", "No: el estómago absorbe muy poco."],
   ["Se absorbe lo mismo, porque las vellosidades solo mueven la comida.", "No: su función es absorber."]]},
  {q:"¿Por qué un astronauta puede tragar sin que la comida caiga por su peso?",o:[
   ["Porque el esófago la empuja al contraerse.", "Correcto: el peristaltismo no depende del peso: funciona acostado, de cabeza o en el espacio."],
   ["Porque la saliva la arrastra al bajar.", "No: la saliva ablanda la comida, pero no la empuja."],
   ["Porque el estómago la aspira hacia él.", "No: el estómago no aspira el bolo: lo empujan los músculos de la pared del esófago."],
   ["Porque el aire la empuja hacia abajo.", "No: el aire va por la tráquea, no por el esófago."]]},
  {q:"Se mide el almidón que queda en un trozo de arepa: antes de comer, 100 %; al salir de la boca, 90 %; al salir del estómago, 80 %; al final del intestino delgado, 5 % (datos de ejemplo). ¿Dónde se digiere la mayor parte?",o:[
   ["En el intestino delgado.", "Correcto: allí baja de 80 % a 5 %: 75 puntos."],
   ["En la boca.", "No: allí baja solo 10 puntos."],
   ["En el estómago.", "No: allí baja solo 10 puntos: la enzima de la saliva sigue actuando un rato, hasta que el ácido la frena."],
   ["En todos por igual.", "No: las bajas son 10, 10 y 75 puntos."]]}],
 trans:[
  ["La pregunta", "Torso translúcido con el sistema digestivo; una arepa se acerca. En pantalla: ¿Cómo llega a tus células?", "Muerdes una arepa con queso. ¿Cómo llega ese alimento hasta tus células?"],
  ["La boca", "Boca que mastica; la saliva moja la comida y una cadena de almidón se corta. En pantalla: 1 Boca · Dientes: trituran · Saliva: empieza a digerir el almidón · Bolo.", "En la boca, los dientes la trituran y la saliva empieza a digerir el almidón. Lo que tragas se llama bolo."],
  ["El esófago", "El bolo baja por el esófago con anillos de contracción. En pantalla: 2 Esófago · Peristaltismo: ondas de contracción.", "El esófago lo empuja con ondas de contracción, aunque estés acostado. No baja solo por su peso."],
  ["El estómago", "Estómago cortado que mezcla; los trozos se hacen papilla y unas cadenas de proteínas se cortan. En pantalla: 3 Estómago · Ácido y enzimas: empiezan a digerir las proteínas · Quimo.", "En el estómago, el ácido y las enzimas, sustancias que parten los alimentos, empiezan a digerir las proteínas. El bolo se convierte en una papilla: el quimo."],
  ["El intestino delgado", "Intestino delgado; bilis y jugo pancreático llegan por conductos. En pantalla: 4 Intestino delgado · Páncreas: enzimas · Hígado: bilis (se guarda en la vesícula) · La comida no pasa por ellos.", "En el intestino delgado termina la digestión. El páncreas envía enzimas. El hígado envía bilis, que separa la grasa en gotas. La comida no pasa por ellos."],
  ["La absorción", "Vista ampliada: vellosidades y capilares; nutrientes que cruzan. En pantalla: Vellosidades · Absorción: los nutrientes pasan a la sangre · Las grasas pasan primero a la linfa.", "Su pared tiene vellosidades: salientes diminutos que aumentan la superficie. Por ellas, la mayoría de los nutrientes pasa a la sangre, que los lleva a las células. Eso es la absorción."],
  ["El intestino grueso", "Los restos recorren el intestino grueso; sale agua hacia el cuerpo y aparecen bacterias. En pantalla: 5 Intestino grueso · Absorbe agua · Bacterias: usan parte de la fibra · El resto sale como heces.", "Lo que queda pasa al intestino grueso. Allí se absorbe parte del agua que queda, y las bacterias aprovechan parte de la fibra. El resto sale como heces."],
  ["Ahora tú", "Vellosidades normales y aplanadas, sin mostrar el resultado. En pantalla: Normales · Aplanadas · ¿Qué pasa con la absorción?", "Ahora tú: en algunas enfermedades, las vellosidades se aplanan. ¿Qué pasa con la absorción de nutrientes?"]]},
'un-virus-usa-una-celula':{tit:"¿Cómo se multiplica un virus?",src:'video/un-virus-usa-una-celula.mp4',sub:'video/un-virus-usa-una-celula.vtt',img:'video/un-virus-usa-una-celula.webp',seg:82.5,
 saltos:[["¿Qué es?", 6.3], ["Se une", 20.5], ["Entra", 31.8], ["Se copia", 37.7], ["Se arma", 52.9], ["Sale", 60.6]],
 antes:{q:"¿cómo se multiplica un virus?",o:["Se divide en dos.", "La célula fabrica sus partes.", "Fabrica sus copias con sus propios ribosomas.", "No lo sé todavía."]},
 chk:[
  {q:"¿Por qué un antibiótico que bloquea ribosomas de bacterias no sirve contra un virus?",o:[
   ["Porque el virus no tiene ribosomas propios.", "Correcto: usa los de tus células, que son distintos de los de las bacterias: el antibiótico casi no los afecta. Los demás antibióticos atacan otras partes de las bacterias que el virus tampoco tiene."],
   ["Porque el virus es más fuerte que la bacteria.", "No: no es cuestión de fuerza, sino de qué estructuras tiene."],
   ["Porque los ribosomas del virus son distintos.", "No: el virus no tiene ribosomas."],
   ["Porque el antibiótico no llega a la sangre.", "No: sí llega; lo que falta es la estructura que ataca."]]},
  {q:"¿Cuál es el orden correcto?",o:[
   ["Se une, entra, se fabrican las partes, se arman, salen.", "Correcto: primero debe reconocer la célula."],
   ["Entra, se une, se fabrican las partes, se arman, salen.", "No: primero se une al receptor."],
   ["Se une, entra, crece, se divide, sale.", "No: el virus no crece ni se divide."],
   ["Se une, entra, se arman las partes, se fabrican, salen.", "No: antes de armar hay que fabricar."]]},
  {q:"Se ponen virus en tres tubos y se cuentan un día después (datos de ejemplo). Agua con nutrientes: de 100 a 90. Células sin el receptor: de 100 a 95. Células con el receptor: de 100 a 50 000. ¿Qué se concluye?",o:[
   ["Que necesita células con el receptor para multiplicarse.", "Correcto: solo en ese tubo aumentó."],
   ["Que se alimenta de los nutrientes del agua.", "No: en ese tubo no aumentó."],
   ["Que se multiplica en cualquier célula.", "No: en las células sin receptor no aumentó."],
   ["Que las células sin el receptor destruyen los virus.", "No: allí quedaron 95; en el agua, 90."]]}],
 trans:[
  ["La pregunta", "Virus junto a una célula. En pantalla: ¿Cómo se multiplica si no es una célula?", "Un virus no come, no crece y no se divide. Entonces, ¿cómo salen miles de uno solo?"],
  ["¿Qué es un virus?", "Corte del virus. En pantalla: Material genético (ARN o ADN) · Cápside de proteína · Algunos: envoltura.", "Por dentro es muy simple: material genético y una cubierta de proteínas. Este también tiene una envoltura. Trae las instrucciones, pero le faltan las fábricas y la energía para hacer copias."],
  ["Se une", "El virus se une al receptor. En pantalla: 1 Se une · Encaja en un receptor · Sin ese receptor, no se une.", "Uno: se une. Sus proteínas encajan en receptores: proteínas de la superficie de la célula. Por eso cada virus infecta solo ciertas células."],
  ["Entra", "Entra y libera su material genético. En pantalla: 2 Entra · La envoltura se une a la membrana · Libera su material genético.", "Dos: entra y libera su material genético."],
  ["La célula trabaja para él", "Ribosomas fabrican proteínas; se copia el ARN. En pantalla: 3 La célula trabaja para él · Copias del material genético · Proteínas del virus.", "Tres: la célula trabaja para él. Con los ribosomas, sus fábricas de proteínas, la energía y los materiales de la célula se fabrican las proteínas del virus y las copias de su material genético."],
  ["Se arman virus nuevos", "Piezas que se ensamblan. En pantalla: 4 Se arman virus nuevos · No se dividió: se fabricó por partes.", "Cuatro: las piezas se juntan y arman muchos virus nuevos. No se dividió: se fabricó por partes."],
  ["Salen", "Los virus salen envueltos en membrana. En pantalla: 5 Salen · Unos rompen la célula · Otros se llevan un pedazo de la membrana: su envoltura · Cada uno puede infectar otra célula.", "Cinco: salen. Unos rompen la célula; otros, como este, se llevan un pedazo de su membrana. Cada uno puede infectar otra célula."],
  ["Ahora tú", "Una bacteria y un virus cerrados, con un signo de pregunta. En pantalla: Un antibiótico bloquea los ribosomas de las bacterias · ¿Sirve contra un virus?", "Ahora tú: algunos antibióticos bloquean los ribosomas de las bacterias. ¿Servirían contra un virus?"]]},
'viaje-del-carbono':{tit:"¿De dónde sacan los árboles su carbono?",src:'video/viaje-del-carbono.mp4',sub:'video/viaje-del-carbono.vtt',img:'video/viaje-del-carbono.webp',seg:77.3,
 saltos:[["Fotosíntesis", 6.4], ["Alimentación", 18.2], ["Respiración", 23.8], ["Carbono enterrado", 37.0], ["Combustibles", 46.7], ["Los datos", 54.4]],
 antes:{q:"¿de dónde toma un árbol la mayor parte de su carbono?",o:["Del suelo, por las raíces.", "Del aire, por las hojas.", "Del agua.", "No lo sé todavía."]},
 chk:[
  {q:"Si se tala y se quema un bosque, ¿qué pasa con el CO₂ del aire?",o:[
   ["Aumenta: la quema libera CO₂ y hay menos fotosíntesis.", "Correcto: son las dos razones."],
   ["Disminuye: hay menos árboles que respiren.", "No: los árboles en crecimiento toman más CO₂ del que liberan, y la quema libera el que guardaban."],
   ["No cambia: el carbono se destruye con el fuego.", "No: el carbono no se destruye: sale como CO₂."],
   ["No cambia: el carbono pasa al suelo como ceniza.", "No: una parte queda como carbón vegetal y en el suelo, pero la mayor parte pasa al aire: con el fuego o al descomponerse los restos."]]},
  {q:"¿Cuándo respira una planta?",o:[
   ["De día y de noche.", "Correcto: sus células necesitan energía siempre; la fotosíntesis solo ocurre con luz."],
   ["Solo de noche.", "No: de día también respira, aunque la fotosíntesis lo disimula."],
   ["Solo de día.", "No: de noche también respira."],
   ["Nunca: solo hace fotosíntesis.", "No: hace las dos cosas."]]},
  {q:"En Mauna Loa el CO₂ del aire pasó de 317 ppm (1960) a 354 ppm (1990) y a 414 ppm (2020), según la NOAA. ¿Qué muestran los datos?",o:[
   ["Que subió más de 1990 a 2020 que de 1960 a 1990.", "Correcto: subió 37 ppm y después 60 ppm."],
   ["Que aumentó igual en los dos periodos.", "No: 37 ppm no es igual a 60 ppm."],
   ["Que subió cada vez más despacio.", "No: subió 37 ppm y después 60 ppm."],
   ["Que en 2020 había el doble que en 1960.", "No: el doble de 317 ppm sería 634 ppm."]]}],
 trans:[
  ["La pregunta", "Paisaje con un árbol y una vaca; un átomo de C brilla. En pantalla: Su madera tiene mucho carbono · ¿Del aire? · ¿Del suelo?", "La madera de este árbol tiene mucho carbono. ¿De dónde lo sacó: del suelo o del aire?"],
  ["Fotosíntesis", "CO₂ entra a una hoja y sale como glucosa. En pantalla: Fotosíntesis · CO₂ + agua + luz → glucosa + O₂.", "Del aire. En la fotosíntesis, la planta toma dióxido de carbono y con la luz fabrica azúcares. El átomo de carbono ahora es parte de la planta."],
  ["Alimentación", "El átomo pasa a la vaca que come pasto. En pantalla: El carbono pasa de un ser vivo a otro.", "Un animal come la planta, y el carbono pasa a su cuerpo."],
  ["Respiración celular", "Vaca, hongos y árbol liberan CO₂; luego se hace de noche. En pantalla: Respiración celular: animales, plantas y descomponedores · Devuelven CO₂ al aire.", "Las células usan azúcares para obtener energía y liberan dióxido de carbono: es la respiración celular. La hacen animales, descomponedores y plantas, de día y de noche."],
  ["Carbono enterrado", "Dos orígenes enterrados: un pantano que se vuelve carbón y plancton del fondo del mar que se vuelve petróleo y gas. En pantalla: Pantano · Mar: plancton · Una parte queda en el suelo · Millones de años · Carbón · Petróleo y gas.", "Una parte queda en el suelo. Y restos enterrados durante millones de años formaron carbón, petróleo y gas: carbono guardado."],
  ["Quema de combustibles", "Una fábrica y dos carros sueltan mucho CO₂. En pantalla: Quema de combustibles · Guardado en millones de años, liberado en unos dos siglos.", "Al quemarlos, ese carbono vuelve al aire en unos dos siglos, muchísimo más rápido de lo que se guardó."],
  ["Los datos", "Gráfica de CO₂ 1960–2020. En pantalla: CO₂ en el aire · 1960: 317 ppm · 1990: 354 ppm · 2020: 414 ppm (Mauna Loa, NOAA; el eje no empieza en cero) · El mar absorbe una parte.", "Por eso aumenta el dióxido de carbono, que retiene calor y calienta el planeta. El carbono no se crea ni se acaba: cambia de lugar."],
  ["Ahora tú", "Bosque y bosque talado y quemado. En pantalla: Bosque · Talado y quemado · ¿Qué pasa con el CO₂ del aire?", "Ahora tú: si se tala y se quema un bosque, ¿qué pasa con el dióxido de carbono del aire? Piensa en dos razones."]]},
'montanas-que-crean-especies':{tit:"¿Por qué Colombia tiene tantas especies?",src:'video/montanas-que-crean-especies.mp4',sub:'video/montanas-que-crean-especies.vtt',img:'video/montanas-que-crean-especies.webp',seg:83.0,
 saltos:[["Las placas", 8.1], ["Los Andes", 19.0], ["Pisos térmicos", 32.0], ["Especies nuevas", 41.4], ["Panamá", 56.5]],
 antes:{q:"¿qué tienen que ver las montañas con la cantidad de especies de Colombia?",o:["Dan más espacio a las mismas especies.", "Crean climas distintos y separan poblaciones.", "Impiden que lleguen depredadores.", "No lo sé todavía."]},
 chk:[
  {q:"Una montaña separa dos grupos de la misma mariposa. ¿Qué puede pasar tras muchas generaciones?",o:[
   ["Las dos poblaciones pueden llegar a ser especies distintas.", "Correcto: aisladas, acumulan diferencias distintas y pueden llegar a no reproducirse entre sí."],
   ["Cada mariposa cambia su cuerpo para adaptarse.", "No: cambian las poblaciones, de una generación a otra, no cada individuo."],
   ["Siguen iguales, porque eran la misma especie.", "No: sin cruzarse, las diferencias se acumulan."],
   ["Las dos poblaciones cambian de la misma manera.", "No: separadas, acumulan cambios diferentes."]]},
  {q:"¿Qué causó el levantamiento de los Andes?",o:[
   ["El choque de la placa de Nazca con la Suramericana.", "Correcto: la de Nazca se hunde por debajo y la empuja."],
   ["La unión de las dos Américas por Panamá.", "No: esa unión no los levantó: fue el empuje entre las placas."],
   ["La separación de las dos placas.", "No: se acercan; al separarse, la corteza no se comprime."],
   ["La acumulación de lava de los volcanes.", "No: los volcanes son otra consecuencia de la subducción y solo formaron una parte."]]},
  {q:"En una ladera se midió la temperatura media: 500 m, 27 °C; 1500 m, 21 °C; 2500 m, 15 °C (datos de ejemplo). ¿Qué temperatura se espera a 3500 m?",o:[
   ["9 °C.", "Correcto: baja 6 °C por cada 1000 m."],
   ["12 °C.", "No: eso sería bajar solo 3 °C."],
   ["15 °C.", "No: es la de 2500 m; más arriba hace más frío."],
   ["6 °C.", "No: eso es lo que baja cada 1000 m, no la temperatura."]]}],
 trans:[
  ["La pregunta", "Mapa de las regiones naturales de Colombia, un colibrí, una rana, una orquídea y una mariposa. En pantalla: Colombia: 1 de los países con más especies · ¿Por qué?", "Colombia es uno de los países con más especies del planeta. Una parte de la respuesta está bajo tus pies."],
  ["Dos placas que chocan", "Corte de la Tierra: placa de Nazca bajo la Suramericana. En pantalla: Placa de Nazca · Placa Suramericana · Subducción · Al norte: placa del Caribe.", "La capa rígida de la Tierra está partida en placas que se mueven unos centímetros al año. La placa de Nazca se hunde debajo de la Suramericana."],
  ["Se levantan los Andes", "La corteza se pliega, suben montañas, aparece un volcán. En pantalla: Millones de años · Los Andes se levantan · Volcanes y sismos.", "Ese empuje, durante millones de años, levantó los Andes. También causa volcanes y temblores."],
  ["Tres cordilleras", "Tres cordilleras con los valles del Cauca y el Magdalena. En pantalla: Occidental · Central · Oriental · Valle del Cauca · Valle del Magdalena.", "En Colombia se dividen en tres cordilleras, con dos grandes valles en medio."],
  ["Pisos térmicos", "Una montaña con sus pisos térmicos y un termómetro que baja con la altura. En pantalla: Más altura, más frío · Cálido · Templado · Frío · Páramo · Nieve.", "Al subir la montaña, baja la temperatura. En pocos kilómetros hay climas distintos, y en cada uno viven especies distintas."],
  ["Una población separada", "Una población de ranas separada por una montaña que sube; nacen y mueren generaciones y en cada una cambia la proporción de colores; ninguna rana cambia de color. En pantalla: Población separada · Muchísimas generaciones · Ya no se reproducen entre sí: dos especies.", "Además, las montañas separaron poblaciones. En cada una nacían individuos con diferencias heredables. Tras muchísimas generaciones, ya no podían reproducirse entre sí: eran especies distintas."],
  ["El puente de Panamá", "Puente de Panamá une las Américas. En pantalla: Hace unos 3 millones de años · Istmo de Panamá · Hacia el sur: felinos, venados · Hacia el norte: armadillos · Colombia.", "Hace unos tres millones de años, el istmo de Panamá unió las dos Américas. Del norte llegaron felinos y venados; hacia el norte pasaron armadillos. Colombia quedó en la puerta."],
  ["Ahora tú", "Dos valles separados por una montaña, con la misma mariposa a ambos lados. En pantalla: La misma especie a los dos lados · ¿Qué puede pasar tras muchas generaciones?", "Ahora tú: una montaña separa dos grupos de mariposas de la misma especie. ¿Qué puede pasar después de muchas generaciones?"]]},
'como-funciona-el-efecto-invernadero':{tit:"¿Cómo funciona el efecto invernadero?",src:'video/como-funciona-el-efecto-invernadero.mp4',sub:'video/como-funciona-el-efecto-invernadero.vtt',img:'video/como-funciona-el-efecto-invernadero.webp',seg:92.8,
 saltos:[["La luz del Sol", 9.8], ["Infrarrojo", 19.8], ["Los gases", 27.9], ["El efecto", 38.2], ["El problema", 51.9], ["La capa de ozono", 67.6]],
 antes:{q:"¿cómo crees que algunos gases del aire mantienen tibia la Tierra?",o:["Reflejan la luz del Sol hacia el suelo, como un espejo.", "Absorben energía que sale del suelo y emiten una parte de vuelta.", "Abren un hueco por donde entra más calor.", "No lo sé todavía."]},
 chk:[
  {q:"¿Por qué Venus es más caliente que Mercurio, si está más lejos del Sol?",o:[
   ["Porque su atmósfera densa de CO₂ absorbe mucho infrarrojo.", "Correcto: es un efecto invernadero muy intenso."],
   ["Porque su atmósfera densa de CO₂ recibe más luz del Sol.", "No: está más lejos, así que recibe menos."],
   ["Porque no tiene una capa de ozono que lo proteja del Sol.", "No: el ozono filtra ultravioleta; no explica esa temperatura."],
   ["Porque sus nubes densas absorben toda la luz visible.", "No: sus nubes reflejan la mayor parte de la luz del Sol."]]},
  {q:"¿Qué hace el CO₂ del aire con la energía que sale de la superficie?",o:[
   ["Absorbe infrarrojo y lo emite en todas las direcciones.", "Correcto: una parte vuelve a la superficie."],
   ["Refleja la luz del Sol hacia el suelo como un espejo.", "No: deja pasar casi toda la luz visible, y no refleja: absorbe y emite."],
   ["Forma una capa sólida que no deja salir el aire caliente.", "No: está mezclado con los demás gases del aire."],
   ["Destruye el ozono y así deja entrar más calor del Sol.", "No: son problemas distintos."]]},
  {q:"Una placa caliente emite infrarrojo hacia un sensor. En medio se pone un tubo con nitrógeno y luego otro igual con CO₂. Al sensor llegan 100 y 85 unidades (datos de ejemplo). El grupo concluye que el CO₂ absorbe más infrarrojo. ¿Qué debería hacer para confiar más en esa conclusión?",o:[
   ["Repetir la medición varias veces en iguales condiciones.", "Correcto: una sola medida puede deberse al azar o a un sensor mal puesto."],
   ["Acercar a la placa solo el tubo que tiene CO₂.", "No: cambiarían dos variables a la vez, el gas y la distancia."],
   ["Usar una placa más caliente con el tubo que tiene CO₂.", "No: la placa debe ser igual para que la comparación sea justa."],
   ["Medir varias veces, pero solo el tubo que tiene CO₂.", "No: sin el otro tubo no hay con qué comparar."]]}],
 trans:[
  ["La pregunta", "La Tierra rodeada de gases y un termómetro; al quitar los gases, la Tierra se cubre de hielo. En pantalla: Con esos gases: 15 °C · Sin esos gases: −18 °C (promedio de la Tierra) · ¿Qué hacen esos gases?", "La Tierra tiene en promedio unos quince grados. Sin algunos gases del aire, tendría unos dieciocho bajo cero. ¿Qué hacen esos gases?"],
  ["La luz del Sol", "Rayos amarillos llegan a una nube, al hielo, al aire, al suelo y al mar. En pantalla: Una parte se refleja · El aire absorbe otra · La mayor parte calienta el suelo y el mar.", "Las nubes, el aire y el hielo reflejan una parte de la luz del Sol. El aire absorbe otra, y la mayor parte calienta el suelo y el mar."],
  ["Infrarrojo", "Del suelo y del mar suben ondas naranjas. En pantalla: La superficie emite radiación infrarroja (no la vemos).", "La superficie tibia también emite energía, pero de otro tipo: radiación infrarroja, que no vemos."],
  ["Los gases", "Dos recuadros con moléculas: las ondas atraviesan el nitrógeno y el oxígeno; el agua, el dióxido de carbono y el metano las absorben y vibran. En pantalla: N₂ y O₂: casi todo el aire · La dejan pasar · H₂O, CO₂ y CH₄ · Absorben buena parte.", "El nitrógeno y el oxígeno, casi todo el aire, la dejan pasar. El vapor de agua, el dióxido de carbono y el metano absorben buena parte."],
  ["El efecto invernadero natural", "Una molécula de CO₂ emite ondas en todas las direcciones y varias llegan al suelo. En pantalla: Emiten en todas las direcciones · Una parte vuelve a la superficie · Efecto invernadero natural.", "Esos gases también emiten infrarrojo, en todas las direcciones. Una parte vuelve y calienta más la superficie. Es el efecto invernadero natural: sin él, casi todo estaría congelado."],
  ["El problema", "Una fábrica, árboles talados y una vaca; aumentan las moléculas en el aire, sale menos energía y sube el termómetro. En pantalla: Combustibles y tala: más CO₂ · Ganadería: más CH₄ · Entra · Sale menos · El planeta se calienta.", "El problema es aumentarlo. Quemar combustibles y talar bosques agrega dióxido de carbono; la ganadería, metano. Con más gases se absorbe más infrarrojo: sale menos energía de la que entra, y el planeta se calienta."],
  ["La capa de ozono", "Dos recuadros: gases que absorben el infrarrojo que sale, y una franja de ozono que filtra el ultravioleta que entra. En pantalla: Efecto invernadero · Capa de ozono · Dos problemas distintos.", "No es lo mismo que el daño a la capa de ozono, que filtra rayos ultravioleta del Sol. Son dos problemas distintos."],
  ["Ahora tú", "Mercurio y Venus junto al Sol. En pantalla: Mercurio: 167 °C, casi sin atmósfera · Venus: 464 °C, atmósfera de CO₂ muy densa (temperaturas promedio; ni el Sol ni las distancias están a escala) · ¿Por qué es más caliente?", "Ahora tú: Venus está más lejos del Sol que Mercurio, pero es más caliente. Su atmósfera es muy densa y casi toda de dióxido de carbono. ¿Por qué será?"]]},
'el-nino-y-la-nina':{tit:"¿Qué son El Niño y La Niña?",src:'video/el-nino-y-la-nina.mp4',sub:'video/el-nino-y-la-nina.vtt',img:'video/el-nino-y-la-nina.webp',seg:102.3,
 saltos:[["Lo normal", 10.1], ["Nubes y lluvia", 22.9], ["El Niño", 28.5], ["En Colombia", 39.8], ["La Niña", 56.9], ["Cada cuánto", 71.4]],
 antes:{q:"cuando el Pacífico central se calienta más de lo normal (El Niño), ¿qué crees que pasa con las lluvias en gran parte de Colombia?",o:["Aumentan, porque el mar está más cálido.", "Disminuyen, aunque el mar está más cálido.", "No cambian, porque ese mar está muy lejos.", "No lo sé todavía."]},
 chk:[
  {q:"El Pacífico central y oriental está más cálido de lo normal y los alisios están débiles. ¿Qué debería hacer un municipio andino que depende de un embalse?",o:[
   ["Ahorrar agua: es El Niño y suele llover menos.", "Correcto: conviene guardar agua antes de que baje el embalse."],
   ["Vaciar el embalse: es La Niña y suele llover más.", "No: en La Niña el agua está más fría y los alisios, más fuertes."],
   ["Vaciar el embalse: es El Niño y suele llover más.", "No: en la región Andina, con El Niño suele llover menos."],
   ["Nada: el océano no influye en las lluvias de los Andes.", "No: el Pacífico cambia las lluvias en gran parte del país."]]},
  {q:"El agua fría que sube trae nutrientes que alimentan al plancton, y los peces dependen de él. ¿Por qué hay menos pesca frente al Perú durante El Niño?",o:[
   ["Porque sube menos agua fría con nutrientes.", "Correcto: con menos nutrientes hay menos plancton y menos peces."],
   ["Porque los alisios se llevan los peces a Asia.", "No: durante El Niño los alisios están débiles."],
   ["Porque la lluvia vuelve dulce el agua del océano.", "No: en la costa norte del Perú puede llover más, al contrario que en gran parte de Colombia, pero eso no vuelve dulce el mar."],
   ["Porque el agua fría aleja a los peces de la costa.", "No: en El Niño el agua está más cálida, y es el agua fría la que trae los nutrientes."]]},
  {q:"En una estación andina se midió la lluvia en tres períodos (datos de ejemplo). Con el Pacífico central a +1,5 °C de lo normal cayeron 60 mm al mes; con 0 °C de diferencia, 98 mm; con −1,2 °C, 150 mm. ¿Qué muestran los datos?",o:[
   ["Con el Pacífico más cálido llovió menos en la estación.", "Correcto: 60 mm con +1,5 °C y 150 mm con −1,2 °C."],
   ["Con el Pacífico más cálido llovió más en la estación.", "No: con +1,5 °C cayeron 60 mm, el valor más bajo."],
   ["La lluvia no cambió con la temperatura del Pacífico.", "No: pasó de 60 a 150 mm."],
   ["La lluvia de la estación calentó el océano Pacífico.", "No: los datos no muestran eso, y la lluvia de una estación no cambia un océano."]]}],
 trans:[
  ["La pregunta", "Un embalse que baja y, al lado, dos casas inundadas. En pantalla: Unos años: embalses muy bajos · Otros años: ríos desbordados · La explicación está, en parte, en el Pacífico.", "Unos años, los embalses de Colombia bajan mucho; otros, los ríos se desbordan. Parte de la explicación está en el océano Pacífico."],
  ["Condiciones normales", "Corte del océano Pacífico, con Asia y Oceanía al oeste y Suramérica al este; el viento empuja el agua cálida y la acumula al oeste. En pantalla: Alisios: vientos de este a oeste · Agua cálida al oeste · Sube agua fría con nutrientes.", "Normalmente, los alisios, vientos que soplan de este a oeste, empujan el agua cálida hacia Asia y Oceanía. Junto a Suramérica sube agua fría, rica en nutrientes."],
  ["Nubes y lluvia", "Sobre el agua más cálida, al oeste, el aire sube, se forma una nube y llueve. En pantalla: El aire húmedo sube · Se forman nubes y llueve.", "Sobre el agua más cálida, el aire húmedo sube, forma nubes y llueve."],
  ["El Niño", "Las flechas del viento se acortan, el agua cálida llega hasta Suramérica y después la nube se corre al centro. En pantalla: Alisios débiles · Agua más cálida en el centro y el este · Sube menos agua fría.", "En El Niño, los alisios se debilitan. El agua cálida se extiende hacia el centro y el este, y las lluvias se corren hacia el centro del Pacífico."],
  ["El Niño en Colombia", "El aire que subió en el centro del Pacífico baja sobre Colombia y la nube que había allí desaparece; mapa con las regiones Caribe, Andina y Pacífica resaltadas, un embalse bajo y un incendio. En pantalla: El aire baja: menos nubes · Menos lluvia y más calor, sobre todo en Caribe, Andina y Pacífica · Orinoquia y Amazonia: efecto menos claro.", "Ese aire sube allá y baja sobre gran parte de Colombia: así se forman menos nubes. Aquí suele llover menos y hacer más calor, sobre todo en las regiones Caribe, Andina y Pacífica. Bajan los embalses y aumenta el riesgo de incendios."],
  ["La Niña", "Aumentan las flechas del viento y el agua cálida se retira al oeste; mapa de Colombia con lluvia, una casa inundada y un deslizamiento. En pantalla: Alisios más fuertes · Agua más fría en el centro y el este · Más lluvia en gran parte del país.", "En La Niña, los alisios se refuerzan y el agua fría se extiende por el centro y el este del Pacífico. En gran parte de Colombia suele llover más: hay riesgo de inundaciones y deslizamientos."],
  ["Cada cuánto ocurren", "Esquema de la temperatura del Pacífico central, con subidas y bajadas irregulares. En pantalla: Cada 2 a 7 años, sin fecha fija · Duran cerca de 1 año; La Niña, a veces más · Planeta más caliente: sus efectos pueden ser más fuertes.", "Son naturales y no tienen fecha fija: llegan cada dos a siete años. Suelen durar cerca de un año; La Niña, a veces más. En un planeta más caliente, sus sequías y lluvias pueden ser más fuertes."],
  ["Ahora tú", "Un boletín del clima y un embalse. En pantalla: Pacífico central: más cálido de lo normal · Alisios: débiles · ¿Qué evento es? · ¿Qué debería hacer?", "Ahora tú: el Pacífico central está más cálido de lo normal y los alisios, débiles. ¿Qué evento es? ¿Qué debería hacer un municipio que depende de un embalse?"]]}
};
