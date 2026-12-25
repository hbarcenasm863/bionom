/* Vista de partículas de las prácticas de BioNom. Formato en lab3d-mas.js.
   Comprobación de átomos y carga: node herramientas/probar-particulas.js laboratorio/lab3d-particulas.js */
(function(){
'use strict';
LAB3D.sitio='bionom';
LAB3D.nomPart={'H₂O':'agua','C₁₂H₂₂O₁₁':'sacarosa (azúcar)','CO₂':'dióxido de carbono','O₂':'oxígeno','C₆H₁₂O₆':'glucosa','C₆H₁₀O₅':'unidad de almidón','C₁₂H₂₂O₁₁*':'maltosa','H⁺':'ion hidrógeno','HCO₃⁻':'ion bicarbonato','Cu²⁺':'ion cobre (II)','Cu₂O':'óxido de cobre (I), rojo ladrillo','OH⁻':'ion hidróxido','Cl⁻':'ion cloruro','Na⁺':'ion sodio','SO₄²⁻':'ion sulfato','C₆H₁₁O₇⁻':'ion gluconato','C₂H₆O':'etanol (alcohol)','ADN':'trozo de ADN','N₂':'nitrógeno','NO₃⁻':'ion nitrato'};
var D=LAB3D.part;
D.osmosis=[{t:'Al comienzo',div:1,rot:['dentro de la papa','vaso con azúcar'],x:'A la izquierda, el interior de la célula de papa; a la derecha, la solución del vaso. La pared del dibujo representa la membrana: el agua la cruza, el azúcar casi no.',e:[{f:'H₂O',n:12,m:'aq',l:0,k:1},{f:'C₁₂H₂₂O₁₁',n:2,m:'aq',l:0},{f:'H₂O',n:12,m:'aq',l:1,k:1},{f:'C₁₂H₂₂O₁₁',n:6,m:'aq',l:1}]},
 {t:'Después de 2 horas',div:1,rot:['dentro de la papa','vaso con azúcar'],x:'Pasaron más moléculas de agua hacia el lado con más azúcar que al revés: la papa perdió agua y masa. Las moléculas de azúcar siguen donde estaban.',e:[{f:'H₂O',n:8,m:'aq',l:0,k:1},{f:'C₁₂H₂₂O₁₁',n:2,m:'aq',l:0},{f:'H₂O',n:16,m:'aq',l:1,k:1},{f:'C₁₂H₂₂O₁₁',n:6,m:'aq',l:1}]}];
D.fotosintesis=[{t:'Antes de la luz',x:'En el agua hay CO₂ disuelto (viene del bicarbonato) y moléculas de agua.',e:[{f:'CO₂',n:6,m:'aq',k:1},{f:'H₂O',n:12,m:'l'}]},
 {t:'Con luz',x:'Con la energía de la luz, el cloroplasto arma una molécula de glucosa con 6 CO₂ y 6 H₂O, y suelta 6 O₂: son las burbujas que contaste.',e:[{f:'C₆H₁₂O₆',n:1,m:'aq',k:1},{f:'O₂',n:6,m:'g',k:1},{f:'H₂O',n:6,m:'l'}]}];
D.gases=[{t:'Tubo 1: Elodea con luz',x:'La planta con luz gasta más CO₂ del que produce: queda poco CO₂ y el indicador se pone azul.',e:[{f:'CO₂',n:2,m:'aq',k:1},{f:'O₂',n:8,m:'aq'},{f:'H₂O',n:10,m:'l'}]},
 {t:'Tubo 3: semillas germinando',nuevo:1,x:'Las semillas solo respiran: gastan O₂ y producen CO₂. Con mucho CO₂, el indicador se pone amarillo.',e:[{f:'CO₂',n:9,m:'aq',k:1},{f:'O₂',n:1,m:'aq'},{f:'H₂O',n:10,m:'l'}]}];
D.amilasa=[{t:'Antes de la enzima',x:'El almidón es una cadena larga de unidades de glucosa. El dibujo muestra ocho unidades unidas.',e:[{f:'C₆H₁₀O₅',n:8,m:'s',k:1},{f:'H₂O',n:10,m:'aq'}]},
 {t:'Con amilasa a 37 °C',x:'La amilasa de la saliva corta la cadena por dentro, en trozos cada vez más cortos, y al final deja sobre todo maltosa (dos glucosas); cada corte usa una molécula de agua. El lugol ya no se pone azul porque se acabaron las cadenas largas que atrapan el yodo. La enzima no se gasta.',e:[{f:'C₁₂H₂₂O₁₁*',n:4,m:'aq',k:1},{f:'H₂O',n:6,m:'aq'}]}];
D.nutrientes=[{t:'Benedict antes de calentar',x:'La glucosa de la miel con el reactivo de Benedict, que tiene Cu²⁺ (azul). El citrato, que mantiene disuelto el Cu²⁺, no se dibuja.',e:[{f:'C₆H₁₂O₆',n:1,m:'aq',k:1},{f:'Cu²⁺',n:2,m:'aq'},{f:'OH⁻',n:5,m:'aq'},{f:'SO₄²⁻',n:2,m:'aq'},{f:'Na⁺',n:5,m:'aq'}]},
 {t:'Benedict después de calentar',x:'La glucosa perdió 2 electrones. Cada Cu²⁺ ganó uno y se formó Cu₂O, el sólido rojo ladrillo.',e:[{f:'C₆H₁₁O₇⁻',n:1,m:'aq'},{f:'Cu₂O',n:1,m:'s',k:1},{f:'H₂O',n:3,m:'aq'},{f:'SO₄²⁻',n:2,m:'aq'},{f:'Na⁺',n:5,m:'aq'}]}];
D.adn=[{t:'En el filtrado',x:'El ADN queda disuelto en el agua con sal y jabón, rodeado de moléculas de agua.',e:[{f:'ADN',n:3,m:'aq',k:1},{f:'H₂O',n:14,m:'l'},{f:'Na⁺',n:3,m:'aq'},{f:'Cl⁻',n:3,m:'aq'}]},
 {t:'Con alcohol frío',x:'El alcohol no rodea bien al ADN: sus moléculas se juntan entre sí y salen de la solución como hebras blancas.',mas:[{f:'C₂H₆O',n:10}],e:[{f:'ADN',n:3,m:'s',k:1},{f:'C₂H₆O',n:10,m:'l'},{f:'H₂O',n:14,m:'l'},{f:'Na⁺',n:3,m:'aq'},{f:'Cl⁻',n:3,m:'aq'}]}];
D.suelo=[{t:'Arena',x:'Los granos de arena son grandes y entre ellos quedan huecos amplios: el agua pasa rápido y casi no se queda.',e:[{f:'H₂O',n:10,m:'l',k:1}]},
 {t:'Arcilla',nuevo:1,x:'Las partículas de arcilla son diminutas y dejan huecos muy estrechos: el agua entra despacio y queda retenida entre ellas.',e:[{f:'H₂O',n:10,m:'l',k:1,v:.25}]}];
})();
