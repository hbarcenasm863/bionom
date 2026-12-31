/* Prácticas del laboratorio virtual de BioNom. Parte 2: nutrición, sistemas, reproducción, genética,
   evolución, ecosistemas y ambiente. Mismo formato que lab3d-practicas.js. */
(function(){
'use strict';
var U=LAB3D.util,P=U.P,az=U.az,ent=U.ent,red=U.red,al=U.al,EPP=U.EPP,SIN_EPP=U.SIN_EPP,calculo=U.calculo,gradilla=U.gradilla,hueco=U.hueco,baraja=U.baraja,campo=U.campo,barra=U.barra,c=LAB3D.coma;
Object.assign(U.REF,{nutrientes:['Profundización de 7.°','sin DBA directo en biología; las pruebas de Benedict, Biuret y Sudán III están en el DBA 11.4 (química); apoya 7.3','reconozco en diversos grupos taxonómicos la presencia de las mismas moléculas orgánicas (6.°–7.°)','7.°, alimentación: alimentos locales y menos ultraprocesados'],
 pulso:['','8.4','hormonas y regulación; sistemas de órganos','8.°, regulación de las funciones'],
 esquejes:['','8.5','sistemas de reproducción; reproducción asexual','8.°, reproducción y preservación'],
 adn:['','9.5','modelo de la doble hélice y transmisión del material hereditario; el ADN como herramienta de análisis genético','9.°, estructura del ADN y concepto de gen'],
 punnett:['','9.4','reproducción sexual y variabilidad; herencia','9.°, herencia mendeliana'],
 seleccion:['','9.6','teorías sobre el origen de las especies; selección natural','9.°, selección natural y diversidad'],
 agua:['','7.4; se relaciona con 11.5','ciclos del agua y de los elementos; importancia del agua; contaminación del entorno y salud','7.°, ciclos del carbono, el nitrógeno y el agua; 6.°, causas y consecuencias de una problemática ambiental del territorio'],
 suelo:['','7.4','el suelo como depósito de nutrientes; erosión','7.°, suelo y ciclos de la materia']});

/* ───────────── 8. Biomoléculas en los alimentos ───────────── */
var AL=[['agua','Agua (control)','#dcebf5'],['almidon','Arepa de maíz','#f3f1e8'],['miel','Miel diluida','#ecc668'],['clara','Clara de huevo','#f2efcf'],['aceite','Aceite','#f0d264']];
var RE={Lugol:['Lugol','almidón','#c98a2e',{almidon:'#1b2a6b'},'azul oscuro','amarillo o café claro'],Benedict:['Benedict','azúcares reductores','#4aa3df',{miel:'#b5441f'},'rojo ladrillo','azul'],Biuret:['Biuret','proteínas','#8ec5e8',{clara:'#7c3aa8'},'violeta','azul claro'],Sudan:['Sudán III','lípidos','#f0b8b0',{aceite:'#d3302f'},'gotas o capa de color rojo','rosado, sin gotas ni capa roja']};
function BIO(){return ['almidón','azúcares reductores','proteínas','lípidos','almidón y proteínas','azúcares reductores y proteínas','proteínas y lípidos','azúcares reductores, proteínas y lípidos','ninguna de las cuatro'];}
P({id:'nutrientes',res:1,titulo:'¿Qué nutrientes tiene cada alimento?',tema:'Nutrición',min:20,
 meta:'el color de cada tubo con los cuatro reactivos',
 resumen:'Usa cuatro reactivos para encontrar almidón, azúcares, proteínas y grasas en alimentos de la lonchera.',
 pregunta:'¿Qué nutrientes tiene cada alimento y cómo se comprueba?',
 objetivo:'Identificar almidón, azúcares reductores, proteínas y lípidos en cinco alimentos con pruebas de color, comparando con un control.',
 fundamento:'<table class="l3-t"><tr><th>Reactivo</th><th>Detecta</th><th>Color negativo</th><th>Color positivo</th></tr><tr><td>Lugol</td><td>almidón</td><td>amarillo o café claro</td><td>azul oscuro</td></tr><tr><td>Benedict (con calor)</td><td>azúcares reductores</td><td>azul</td><td>verde, naranja o rojo ladrillo</td></tr><tr><td>Biuret</td><td>proteínas</td><td>azul claro</td><td>violeta</td></tr><tr><td>Sudán III</td><td>lípidos (grasas)</td><td>rosado, sin gotas ni capa roja</td><td>gotas o capa de color rojo</td></tr></table><p>El almidón y los azúcares son <b>carbohidratos</b>: el cuerpo los usa sobre todo como fuente de energía. Las <b>proteínas</b> construyen y reparan tejidos. Los <b>lípidos</b> guardan energía y forman las membranas.</p>',
 materiales:'Gradilla con 6 tubos: agua, arepa de maíz molida en agua, miel diluida, clara de huevo, aceite y el alimento X; Lugol, Benedict, Biuret, Sudán III y baño maría.',
 seguridad:['El Biuret tiene NaOH, que quema la piel: guantes y gafas.','El Lugol mancha la piel y la ropa.','El Sudán III está disuelto en alcohol, que es inflamable: aléjalo de la plancha.','No pruebes los alimentos del laboratorio.'],
 residuos:'Los residuos con cobre (Benedict y Biuret) van a su contenedor, no al desagüe.',
 enlaces:[['nutricion.html','Nutrición y salud'],['celula.html','La célula']],
 nota:'Un alimento oscuro o amarillo, como la yema, puede tapar el violeta del Biuret: por eso se diluye. La arepa tiene algo de proteína, pero tan diluida que el Biuret casi no cambia: las pruebas de color detectan cantidades, no trazas.',
 hipotesis:'escribe qué nutriente esperas encontrar en cada alimento.',
 tabla:[['m','Muestra'],['Lugol','Lugol'],['Benedict','Benedict'],['Biuret','Biuret'],['Sudan','Sudán III'],['b','¿Qué nutrientes tiene?']],camara:{d:9.8,t:[.2,.85,.4]},eppPos:[2,2.1],
 escena:function(L,s){s.h={};s.x=al([['leche','#f4f3ec',['Benedict','Biuret','Sudan']],['papa cocida','#efe9da',['Lugol']],['fríjol cocido','#d8c3a0',['Lugol','Biuret']],['jugo de maracuyá','#e9d9a0',['Benedict']]]);AL[5]=['X','Alimento X',s.x[1]];
  Object.keys(RE).forEach(function(k){delete RE[k][3].X;if(s.x[2].indexOf(k)>=0)RE[k][3].X=RE[k][3][Object.keys(RE[k][3])[0]];});
  s.F=AL.map(function(a){var q=Object.keys(RE).filter(function(k){return RE[k][3][a[0]];}).map(function(k){return RE[k][1].replace(/ \(.*/,'');});return {m:a[1],_r:{b:{rot:a[1]+' tiene…',op:BIO(),real:q.join(', ').replace(/, ([^,]*)$/,' y $1')||'ninguna de las cuatro',mal:'Busca en la tabla de la guía qué detecta cada reactivo que dio color positivo.'}}};});
  gradilla(L,AL.map(function(a){return ['T_'+a[0],{n:a[1],vol:6,col:a[2],alfa:.6}];}),-1.2);
  Object.keys(RE).forEach(function(k,i){L.pon('R_'+k,'Gotero',-3.1+i*1.15,1.95,{n:RE[k][0],et:RE[k][0],vol:22,e:1.15,etc:k==='Biuret'?'#b91c1c':null});});
  L.pon('Plancha','Plancha_Calentamiento',2.6,-.5,{n:'Baño maría a 90 °C',fijo:1,adorno:1});L.pantalla('Plancha','90 °C');L.pon('Bano','Vaso_Grande',2.6,-.5,{n:'Baño maría',y:.41,vol:560,col:'#cfe6f5',alfa:.35,fijo:1});L.emite('Bano','vapor',4);L.toque('Gradilla','Gradilla con los 6 tubos',true);},
 clave:function(s){return [['El alimento X es',s.x[0]],['Pruebas positivas',s.x[2].map(function(k){return RE[k][0]+' ('+RE[k][1]+')';}).join(', ')]];},
 pasos:[EPP,
  {id:'STATE_02_LUGOL',t:'Lleva el <b>Lugol</b> a la <b>gradilla</b>: caen 3 gotas en cada tubo. Compara los colores y averigua qué tiene el <b>alimento X</b>.',ev:'La arepa se pone azul oscura; el alimento X también, si tiene almidón.',er:'Usar otro reactivo sobre los mismos tubos: por eso se cambian las muestras en cada prueba.',haz:['R_Lugol>Gradilla'],ok:function(s){return s.h.Lugol;}},
  {id:'STATE_03_BENEDICT',t:'Lleva el <b>Benedict</b> a la <b>gradilla</b> y después pasa la <b>gradilla</b> al <b>baño maría</b> durante 3 minutos.',ev:'La miel cambia de azul a rojo ladrillo; el alimento X también, si tiene azúcares reductores.',er:'No calentar: el Benedict sigue azul en todos los tubos.',haz:['R_Benedict>Gradilla','Gradilla>Bano'],ok:function(s){return s.h.Benedict;}},
  {id:'STATE_04_BIURET',t:'Lleva el <b>Biuret</b> a la <b>gradilla</b>.',ev:'La clara de huevo se pone violeta; el alimento X también, si tiene proteínas.',er:'—',haz:['R_Biuret>Gradilla'],ok:function(s){return s.h.Biuret;}},
  {id:'STATE_05_SUDAN',t:'Lleva el <b>Sudán III</b> a la <b>gradilla</b>.',ev:'El aceite se tiñe de rojo; el alimento X también, si tiene lípidos.',er:'—',haz:['R_Sudan>Gradilla'],ok:function(s){return s.h.Sudan;}}],
 acc:(function(){var a={'Gradilla>Bano':{p:'STATE_03_BENEDICT',si:function(s){return s.be?null:{t:'Agrega primero el Benedict.',p:1};},f:async function(s,L){var m=AL.map(function(q,i){return L.lleva('T_'+q[0],[2.6+[-.45,-.27,-.09,.09,.27,.45][i]*1.05,.5,-.5+(i%2?.22:-.15)],{t:.9});});await Promise.all(m);var cr=L.cronometro(180,4,'Benedict');var po=Object.keys(RE.Benedict[3]);await Promise.all(po.map(function(k){return L.color('T_'+k,'#6b9a4a',{alfa:.8},1.6);}));await Promise.all(po.map(function(k){return L.color('T_'+k,'#b5441f',{alfa:.88},1.8);}));await cr;await Promise.all(AL.map(function(q,i){return L.lleva('T_'+q[0],hueco(i,-1.2),{t:.9});}));await registra(s,L,'Benedict');}}};
  var P0={Lugol:'STATE_02_LUGOL',Benedict:'STATE_03_BENEDICT',Biuret:'STATE_04_BIURET',Sudan:'STATE_05_SUDAN'};
  Object.keys(RE).forEach(function(k){a['R_'+k+'>*']={p:P0[k],f:async function(s,L,x,b){if(b!=='Gradilla'&&!/^T_/.test(b)){L.aviso('Lleva el reactivo a la gradilla.','info');return L.casa(x);}if(k==='Benedict'&&s.be){L.aviso('Ya tiene Benedict: ahora falta calentar.','info');return L.casa(x);}
    for(var i=0;i<AL.length;i++){var t='T_'+AL[i][0];await L.gotear(x,t,3,{ml:.15,col:RE[k][2],queda:i<AL.length-1});var pos=RE[k][3][AL[i][0]];L.color(t,k!=='Benedict'&&pos?pos:RE[k][2],{alfa:pos&&k!=='Benedict'?.9:.62},.7);}
    await L.casa(x);if(k==='Benedict'){s.be=1;L.aviso('Todos los tubos están azules. El Benedict necesita <b>calor</b>: lleva la gradilla al baño maría.','info');}else await registra(s,L,k);}};});return a;})(),
 analisis:['¿Qué función cumple el tubo con agua en cada prueba?','El azúcar de mesa (sacarosa) da negativa la prueba de Benedict aunque es un carbohidrato. ¿Qué muestra eso?','Una arepa con queso, ¿qué pruebas daría positivas? Justifica con sus ingredientes.','¿Por qué una lonchera con solo carbohidratos no es una alimentación completa?']});
async function registra(s,L,k){var R=RE[k],r=await L.medir({t:R[0]+' detecta '+R[1],foco:'Gradilla',dist:6.4,dy:1.1,fila:false,campos:AL.map(function(a){var p=!!R[3][a[0]];return {c:a[0],rot:a[1],op:k==='Benedict'?[R[5],'verde o naranja',R[4]]:[R[5],R[4]],real:p?R[4]:R[5],mal:'Mira otra vez el color del tubo «'+a[1]+'».'};})});
 AL.forEach(function(a,i){s.F[i][k]=r[a[0]];});if(!s.filas){s.filas=1;s.F.forEach(function(f){L.fila(f);});}else L.refresca();s.h[k]=1;
 if(k!=='Sudan'){L.aviso('Tubos nuevos para la siguiente prueba.','info');await Promise.all(AL.map(function(a){L.vol('T_'+a[0],6,.4);return L.color('T_'+a[0],a[2],{alfa:.6},.6);}));}}

/* ───────────── 9. Pulso y ejercicio ───────────── */
var MO=[['reposo','Sentado en reposo'],['camina','Caminando 2 minutos'],['salta','Saltando 2 minutos'],['rec1','1 minuto después de parar'],['rec3','3 minutos después de parar']];
P({id:'pulso',res:'Los latidos por minuto son los latidos de 15 segundos multiplicados por 4.',titulo:'Pulso y ejercicio: el cuerpo se regula',tema:'Sistemas del cuerpo',min:15,
 meta:'los latidos de 15 segundos en reposo, en ejercicio y durante la recuperación',
 resumen:'Mide el pulso de un voluntario antes, durante y después del ejercicio, y mira cómo vuelve a la normalidad.',
 pregunta:'¿Por qué el corazón late más rápido durante el ejercicio y cómo vuelve a la calma?',
 objetivo:'Medir la frecuencia cardíaca en reposo, en actividad y en recuperación, y explicar el cambio como una respuesta de regulación del cuerpo.',
 fundamento:'<p>Al hacer ejercicio, los músculos necesitan más <b>oxígeno</b> y <b>glucosa</b>, y producen más <b>CO₂</b>. El cuerpo responde: el corazón late más rápido y la respiración se acelera para llevar más sangre a los músculos y sacar el CO₂.</p><p>Esa respuesta es parte de la <b>homeostasis</b>: el cuerpo mantiene estables sus condiciones internas. Al parar, el pulso baja poco a poco; cuanto mejor es el estado físico, más rápido se recupera.</p><p>El pulso se cuenta durante <b>15 segundos</b> y se multiplica por <b>4</b> para tener los latidos por minuto.</p>',
 materiales:'Un voluntario, cronómetro y espacio seguro para moverse.',
 seguridad:['Lávate las manos antes y después de tomarle el pulso a otra persona.','Pregunta siempre si la persona puede hacer ejercicio: nadie participa con asma en crisis, lesión o malestar.','Si siente mareo, dolor en el pecho o le falta el aire, se detiene de inmediato.','No presiones el cuello con fuerza para buscar el pulso: toma el de la muñeca.','Participar es voluntario y los datos de cada quien son privados.'],
 residuos:'No hay residuos: guarda el cronómetro y anota los datos.',
 enlaces:[['sistemas.html','Sistemas del cuerpo'],['funciones.html','Funciones vitales comparadas']],
 nota:'Datos simulados de un estudiante. En el salón, cada persona da valores distintos y eso también es un resultado.',
 hipotesis:'¿cuántos latidos por minuto tendrá el voluntario al saltar? ¿Cuánto tardará en recuperarse?',
 tabla:[['m','Momento'],['q','Latidos en 15 s',0],['lpm','Latidos por minuto',0]],grafica:{t:'Frecuencia cardíaca en cada momento',x:function(f,i){return i;},y:function(f){return f.lpm==null?NaN:f.lpm;},rx:'Momento (en orden)',ry:'Latidos por minuto',y0:0},camara:{d:8.2,t:[0,.9,.2]},
 escena:function(L,s){s.h={};var b=4*ent(17,20);s.V={reposo:b,camina:b+4*ent(6,7),salta:b+4*ent(16,19),rec1:b+4*ent(4,6),rec3:b+4*ent(1,2)};
  L.pon('Voluntario','EPP_Bata',-1.6,.6,{n:'Voluntario',fijo:1,e:1.2,adorno:1});L.toque('Voluntario','Voluntario');L.pon('Reloj','Voltimetro',.6,.4,{n:'Cronómetro de 15 segundos',fijo:1,e:.8});L.pantalla('Reloj','15 s');
  MO.forEach(function(q,i){L.pon('A_'+q[0],'Lamina_Plastico',-2.6+i*1.1,1.8,{n:q[1],tinte:['#bfe0f5','#ffe3a8','#ffc3a0','#d7e8c4','#cfe6f5'][i],e:1.6});});},
 eppPos:[2.2,1.1],
 pasos:[SIN_EPP,
  {id:'STATE_02_MEDIR',t:'Toca cada <b>tarjeta</b> en orden: reposo, caminar, saltar y las dos de recuperación. En cada una cuenta el pulso durante 15 segundos.',ev:'El contador muestra los latidos de 15 segundos.',er:'Contar un minuto entero mientras la persona ya está descansando: el pulso cambia mientras cuentas.',haz:MO.map(function(q){return 'A_'+q[0];}),ok:function(s){return Object.keys(s.h).length>=5;}},
  calculo(1)],
 acc:(function(){var a={};MO.forEach(function(q,i){a['A_'+q[0]]={p:'STATE_02_MEDIR',f:async function(s,L){if(s.h[q[0]]){L.aviso('Ese momento ya está en la tabla.','info');return;}
   var ant=MO.slice(0,i).filter(function(z){return !s.h[z[0]];});if(ant.length){L.aviso('Sigue el orden: falta «'+ant[0][1]+'».','info');return;}
   var n=Math.round(s.V[q[0]]/4);if(i===1||i===2)await L.cronometro(120,2.2,q[1]);
   await L.anim(2.4,function(p){L.reloj(Math.round(15*p)+' s · '+Math.round(n*p)+' latidos');},true);
   await L.medir({t:q[1],mas:Object.assign({m:q[1]},{_r:{lpm:{rot:q[1]+': latidos por minuto',real:n*4,dec:0,tol:.5,u:'lpm',mal:'En 15 segundos contaste esos latidos. Un minuto tiene cuatro veces 15 segundos.'}}}),campos:[{c:'q',rot:'Latidos contados en 15 s',real:n,tol:.1,dec:0,inc:0}]});L.reloj(null);s.h[q[0]]=1;}};});return a;})(),
 clave:function(s){return MO.map(function(q){return [q[1],s.V[q[0]]+' lpm'];});},
 calculos:[{cs:[2,3],q:function(s){return '¿En qué <b>porcentaje</b> subió la frecuencia al saltar ('+s.V.salta+' lpm) frente al reposo ('+s.V.reposo+' lpm)?';},r:function(s){return (s.V.salta-s.V.reposo)/s.V.reposo*100;},u:'%',tol:.04,pista:'Resta los dos valores, divide entre el de reposo y multiplica por 100.',sol:function(s){return '('+s.V.salta+' − '+s.V.reposo+') ÷ '+s.V.reposo+' × 100 = '+c(red((s.V.salta-s.V.reposo)/s.V.reposo*100,0))+' %.';}}],
 analisis:['Describe con tus datos cómo cambió el pulso en los cinco momentos.','¿Cómo se coordinan el sistema nervioso, el circulatorio y el respiratorio para que el pulso suba al saltar? Explica el recorrido de esa orden.','¿Por qué el pulso no vuelve de inmediato al valor de reposo?','Dos personas saltan lo mismo y una se recupera más rápido. ¿Qué puede explicarlo?']});

/* ───────────── 10. Esquejes: reproducción asexual ───────────── */
var TR=[['agua','Esqueje en agua','sí',4],['tierra','Esqueje en tierra húmeda','sí',6],['seco','Esqueje en tierra seca','no',0],['hoja','Solo una hoja, sin tallo','no',0]];
P({id:'esquejes',res:'Una planta nueva sin semilla viene de reproducción asexual.',titulo:'Esquejes: una planta nueva sin semillas',tema:'Reproducción',min:15,
 meta:'cuáles esquejes echaron raíces y cuántas',
 resumen:'Siembra cuatro esquejes en condiciones distintas y descubre cuáles forman una planta nueva.',
 pregunta:'¿Puede nacer una planta nueva sin semilla y sin dos progenitores?',
 objetivo:'Comparar cuatro esquejes de una misma planta y explicar la reproducción asexual y la variabilidad que produce.',
 fundamento:'<p>En la <b>reproducción asexual</b>, un solo organismo produce descendientes con el <b>mismo material genético</b>: son un clon. En las plantas ocurre con estolones, bulbos, tubérculos o, como aquí, con <b>esquejes</b>.</p><p>Un esqueje es un trozo de tallo con uno o más <b>nudos</b>. En el nudo hay células que pueden dividirse y formar raíces. En la menta y el geranio, una hoja sola, sin nudo, no forma una planta nueva; en otras plantas (violeta africana, sansevieria, begonia) la hoja sí sirve de esqueje.</p><p>En la <b>reproducción sexual</b> se unen dos gametos: los hijos combinan dos juegos de información y hay <b>variabilidad</b>, que es la base de la adaptación.</p>',
 materiales:'Una planta madre (por ejemplo, de menta o de geranio), tijeras limpias, cuatro vasos: uno con agua, uno con tierra húmeda, uno con tierra seca y uno para la hoja.',
 seguridad:['Las tijeras se usan con la punta hacia abajo y lejos de los dedos.','No cortes plantas de un parque, un humedal o una zona protegida.','Lávate las manos después de tocar tierra.','No siembres en el campo especies que no son de la región.'],
 residuos:'La tierra usada vuelve a la huerta; los esquejes que no prendieron van al compostaje.',
 enlaces:[['reproduccion.html','Reproducción'],['genetica.html','Genética']],
 nota:'Las raíces aparecen en una o dos semanas. Aquí el reloj adelanta 14 días.',
 hipotesis:'¿cuáles de los cuatro crees que echarán raíces? ¿Por qué?',
 tabla:[['m','Montaje'],['r','¿Echó raíces?'],['n','Raíces contadas',0],['t','Tipo de reproducción']],camara:{d:9,t:[0,.85,.2]},
 escena:function(L,s){s.h={};s.p={};s.N={};TR.forEach(function(q,i){s.N[q[0]]=q[3]?ent(q[3],q[3]+3):0;L.pon('V_'+q[0],'Vaso_250mL',-2.6+i*1.25,-.4,{n:q[1],vol:q[0]==='agua'?120:0,col:'#dceaf2',alfa:.4,e:.95});if(q[0]!=='agua')L.pon('S_'+q[0],'Solido_Monton',-2.6+i*1.25,-.4,{y:.05,tinte:q[0]==='seco'?'#c4a37a':'#6b4b2a',adorno:1,e:.95});});
  L.pon('Planta','Elodea',-3.2,1.6,{n:'Planta madre',e:1.1,fijo:1,adorno:1});L.toque('Planta','Planta madre');L.pon('Tijeras','Pinzas_Crisol',-1.9,1.9,{n:'Tijeras limpias',e:1});
  TR.forEach(function(q,i){L.pon('E_'+q[0],'Elodea',-2.6+i*1.25,1.5,{n:q[0]==='hoja'?'Hoja sola':'Esqueje '+(i+1),e:.55,ver:false});L.ver('E_'+q[0],false);});
  L.pon('Tiempo','Voltimetro',2.7,1.4,{n:'Reloj: esperar 14 días',fijo:1,e:.7});L.pantalla('Tiempo','14 d');},
 eppPos:[1.4,2.2],
 pasos:[EPP,
  {id:'STATE_02_CORTAR',t:'Toca las <b>tijeras</b> y luego la <b>planta madre</b> para cortar tres esquejes con nudo y una hoja sola.',ev:'Aparecen los cuatro trozos sobre el mesón.',er:'Cortar sin nudo: el trozo no puede formar raíces.',haz:['Tijeras>Planta'],ok:function(s){return s.co;}},
  {id:'STATE_03_SEMBRAR',t:'Pon cada <b>trozo</b> en su <b>vaso</b>: agua, tierra húmeda, tierra seca y el de la hoja sola.',ev:'Quedan los cuatro montajes.',er:'—',haz:TR.map(function(q){return 'E_'+q[0]+'>V_'+q[0];}),ok:function(s){return Object.keys(s.p).length>=4;}},
  {id:'STATE_04_ESPERAR',t:'Toca el <b>reloj</b> para dejar pasar 14 días.',ev:'Los esquejes en agua y en tierra húmeda echan raíces.',er:'—',haz:['Tiempo'],ok:function(s){return s.t;}},
  {id:'STATE_05_REVISAR',t:'Toca cada <b>vaso</b> y anota si echó raíces y cuántas.',ev:'Se registran los cuatro montajes.',er:'—',haz:TR.map(function(q){return 'V_'+q[0];}),ok:function(s){return Object.keys(s.h).length>=4;}}],
 acc:(function(){var a={'Tijeras>Planta':{p:'STATE_02_CORTAR',f:async function(s,L){await L.sobre('Tijeras','Planta',{dy:.2});L.son('corta');TR.forEach(function(q){L.ver('E_'+q[0],true);if(q[0]==='hoja')L.O.E_hoja.g.scale.setScalar(.22);});await L.espera(.5);s.co=1;await L.casa('Tijeras');}},
   Tiempo:{p:'STATE_04_ESPERAR',f:async function(s,L){var q=L.cronometro(1209600,4,'14 días');await L.anim(3.6,function(p){TR.forEach(function(z){if(!s.N[z[0]])return;var o=L.O['E_'+z[0]];o.g.scale.setScalar(.55*(1+.5*p));});});await q;s.t=1;}}};
  TR.forEach(function(q){a['E_'+q[0]+'>*']={p:'STATE_03_SEMBRAR',f:async function(s,L,x,b){if(b!=='V_'+q[0]){L.aviso('Ese trozo va en «'+q[1]+'».','info');return L.casa(x);}var o=L.O[b];await L.lleva(x,[o.g.position.x,o.g.position.y+.12,o.g.position.z],{t:.7});L.O[x].fijo=true;s.p[q[0]]=1;}};
   a['V_'+q[0]]={p:'STATE_05_REVISAR',f:async function(s,L){if(s.h[q[0]]){L.aviso('Ese montaje ya está en la tabla.','info');return;}var n=s.N[q[0]];
    await L.medir({t:q[1],foco:'V_'+q[0],dist:4.2,dy:.7,mas:Object.assign({m:q[1]},{_r:{t:{rot:q[1]+': si se formó una planta nueva, fue por…',op:['reproducción sexual','reproducción asexual','no se formó una planta nueva'],real:n?'reproducción asexual':'no se formó una planta nueva',mal:'¿Hubo unión de dos gametos? ¿Hubo planta nueva?'}}}),campos:[{c:'r',rot:'¿Echó raíces?',op:['sí','no'],real:q[2]},{c:'n',rot:'Raíces contadas',real:n,tol:.1,dec:0,inc:0}]});s.h[q[0]]=1;}};});return a;})(),
 clave:function(s){return TR.map(function(q){return [q[1],s.N[q[0]]?s.N[q[0]]+' raíces':'sin raíces'];});},
 analisis:['¿Qué condiciones necesitó el esqueje para formar raíces? Usa tus datos.','¿Por qué la hoja de menta no formó una planta, si en la violeta africana una hoja sí sirve para sembrar? ¿Qué parte le faltaba a tu montaje?','Las plantas nuevas, ¿son idénticas a la madre o distintas? ¿Qué ventaja y qué riesgo tiene eso?','Un cultivo entero sembrado con esquejes de una sola planta, ¿por qué es más vulnerable a una plaga?']});

/* ───────────── 11. Extracción de ADN de fresa ───────────── */
P({id:'adn',res:1,titulo:'Sacar el ADN de una fresa',tema:'Genética',min:20,
 meta:'lo que pasa en cada paso y cuánto ADN se recoge',
 resumen:'Con jabón, sal y alcohol frío saca el ADN de una fresa y míralo con tus ojos.',
 pregunta:'¿Dónde está el ADN y cómo se puede sacar de las células?',
 objetivo:'Extraer ADN de fresa con materiales caseros, explicar qué hace cada reactivo y relacionar el resultado con la estructura de la célula.',
 fundamento:'<p>El ADN está dentro del <b>núcleo</b> de cada célula. Para sacarlo hay que pasar tres barreras:</p><ul><li><b>Machacar</b>: rompe las paredes celulares y separa las células.</li><li><b>Jabón</b>: deshace las membranas, que son de lípidos, incluida la del núcleo.</li><li><b>Sal</b>: neutraliza las cargas negativas del ADN y lo ayuda a juntarse.</li></ul><p>El ADN se disuelve en agua, pero <b>no</b> en alcohol. Al poner alcohol frío encima, el ADN aparece entre las dos capas como hebras blancas.</p><p>La fresa de cultivo es <b>octoploide</b>: tiene ocho juegos de cromosomas, así que da mucho ADN.</p>',
 materiales:'Fresas, bolsa resellable, jabón lavaplatos, sal, agua, vaso, embudo con filtro de tela, tubo y alcohol antiséptico bien frío.',
 seguridad:['El alcohol es inflamable: lejos de llamas y de la plancha.','No te lleves nada a la boca: el jabón hace daño.','El alcohol frío puede irritar los ojos: usa gafas.'],
 residuos:'La mezcla se bota por el desagüe con bastante agua; la fresa machacada va al compostaje.',
 enlaces:[['genetica.html','Genética'],['celula.html','La célula']],
 nota:'El hilo que se ve es un ovillo de muchísimas moléculas de ADN con algo de proteína, no una sola molécula. La masa de ADN recogida es un dato de ejemplo.',
 hipotesis:'¿podrás ver el ADN sin microscopio? ¿De qué color crees que se verá?',
 tabla:[['p','Paso'],['o','Lo que se observa'],['q','Para qué sirve']],camara:{d:9,t:[0,.95,.2]},
 escena:function(L,s){s.h={};s.mg=red(az(1.6,2.6),1);
  L.pon('Bolsa','Lamina_Plastico',-2.9,.6,{n:'Bolsa con fresas',tinte:'#e0506a',e:2.2});L.pon('Jabon','Frasco',-2.1,1.6,{n:'Jabón lavaplatos',et:'Jabón',col:'#7ad0c8',vol:160,e:.85});L.pon('Sal','Frasco_Solido',-1.3,1.7,{n:'Sal',et:'Sal',tinte:'#ffffff',e:.8});
  L.pon('Vaso','Vaso_250mL',-1.4,.2,{n:'Vaso con agua',vol:90,col:'#e2eef5',alfa:.4});L.pon('Filtro','Embudo_Filtro',.3,.1,{n:'Embudo con filtro',fijo:1,e:1});L.pon('Tubo','Tubo_Ensayo',.3,.1,{n:'Tubo del filtrado',y:.02,vol:0,col:'#f0c9cc',alfa:.55,e:1.5,fijo:1});
  L.pon('Alcohol','Frasco_Ambar',1.9,1.5,{n:'Alcohol frío',et:'Alcohol\nfrío',col:'#eef4f8',vol:180,e:.9});L.pon('Varilla','Varilla_Vidrio',2.6,.8,{n:'Varilla',e:.8});},
 eppPos:[2.4,2.3],
 pasos:[EPP,
  {id:'STATE_02_MACHACAR',t:'Toca la <b>bolsa con fresas</b> para machacarlas durante 2 minutos.',ev:'Queda un puré de fresa.',er:'Machacar poco: salen menos células rotas y menos ADN.',haz:['Bolsa'],ok:function(s){return s.ma;}},
  {id:'STATE_03_LISIS',t:'Prepara la solución: lleva el <b>jabón</b> y la <b>sal</b> al <b>vaso con agua</b>.',ev:'El agua queda con jabón y sal disueltos.',er:'Agitar fuerte y hacer espuma: la espuma arrastra el ADN.',haz:['Jabon>Vaso','Sal>Vaso'],ok:function(s){return s.ja&&s.sa;}},
  {id:'STATE_04_MEZCLAR',t:'Lleva la <b>bolsa</b> al <b>vaso</b> y mezcla suave.',ev:'La solución se pone rosada.',er:'—',haz:['Bolsa>Vaso'],ok:function(s){return s.mz;}},
  {id:'STATE_05_FILTRAR',t:'Lleva el <b>vaso</b> al <b>embudo con filtro</b>.',ev:'Pasa un líquido rosado y los trozos quedan en el filtro.',er:'Exprimir el filtro: pasan trozos y el líquido queda turbio.',haz:['Vaso>Filtro'],ok:function(s){return s.fi;}},
  {id:'STATE_06_ALCOHOL',t:'Deja caer el <b>alcohol frío</b> por la pared del <b>tubo</b>, sin mezclar.',ev:'En el límite entre las dos capas aparecen hebras blancas de ADN.',er:'Revolver: el ADN se rompe en trozos y ya no se ve el hilo.',haz:['Alcohol>Tubo'],ok:function(s){return s.ac;}},
  {id:'STATE_07_RECOGER',t:'Toca la <b>varilla</b> para enrollar el ADN y pesarlo.',ev:'El ADN se enrolla en la varilla.',er:'—',haz:['Varilla'],ok:function(s){return s.re;}}],
 acc:{Bolsa:{p:'STATE_02_MACHACAR',cuando:function(s){return !s.ma;},f:async function(s,L){await L.agita('Bolsa',2.2,14);L.tinta('Bolsa','#c43a56');await nota(s,L,'Machacar las fresas','queda un puré rojo','romper las paredes y separar las células');s.ma=1;}},
  'Jabon>Vaso':{p:'STATE_03_LISIS',f:async function(s,L){await L.verter('Jabon','Vaso',12,{seg:1,col:'#7ad0c8',queda:'#dff0f2'});s.ja=1;if(s.sa)await nota(s,L,'Agregar jabón y sal','el agua queda transparente','el jabón deshace las membranas y la sal junta el ADN');}},
  'Sal>Vaso':{p:'STATE_03_LISIS',f:async function(s,L){await L.verter('Sal','Vaso',0,{solido:1,seg:.8,col:'#ffffff'});s.sa=1;if(s.ja)await nota(s,L,'Agregar jabón y sal','el agua queda transparente','el jabón deshace las membranas y la sal junta el ADN');}},
  'Bolsa>Vaso':{p:'STATE_04_MEZCLAR',f:async function(s,L){await L.verter('Bolsa','Vaso',0,{solido:1,seg:1.2,col:'#e0506a'});L.color('Vaso','#e58aa0',{alfa:.75},1);await L.agita('Vaso',1.6,4);s.mz=1;}},
  'Vaso>Filtro':{p:'STATE_05_FILTRAR',f:async function(s,L){await L.verter('Vaso','Filtro',70,{seg:1.6,col:'#e58aa0'});await L.espera(.3);await L.vol('Filtro',8,1.4);await L.vol('Tubo',9,1.6);L.color('Tubo','#f2b9c4',{alfa:.6},.5);await L.casa('Vaso');await nota(s,L,'Filtrar','pasa un líquido rosado y claro','dejar atrás los trozos de fruta y quedarse con lo disuelto');s.fi=1;}},
  'Alcohol>Tubo':{p:'STATE_06_ALCOHOL',f:async function(s,L){await L.verter('Alcohol','Tubo',9,{seg:2.2,col:'#eef4f8',queda:'#f7fbfd',alfa:.5,ang:1.2});L.emite('Tubo','burbujas',6);await L.espera(1.4);L.emite('Tubo','burbujas',0);
   L.campo(campo('<rect x="130" y="40" width="140" height="320" rx="16" fill="#eef7fb" stroke="#9db4c7" stroke-width="3"/><rect x="133" y="235" width="134" height="122" fill="#f2b9c4"/><path d="M150 232h100" stroke="#cbd5dc" stroke-width="2"/>'+[0,1,2,3,4,5].map(function(i){return '<path d="M'+(152+i*18)+' 236q'+(i%2?9:-9)+' -26 '+(i%2?4:-4)+' -52" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/>';}).join('')+'<text x="200" y="40" text-anchor="middle" font-size="15" font-weight="700" font-family="Outfit,Arial" fill="#0b2233">alcohol</text><text x="200" y="378" text-anchor="middle" font-size="15" font-weight="700" font-family="Outfit,Arial" fill="#0b2233">filtrado con ADN</text>','#dbe7ee'),'Hebras blancas de ADN en el límite entre el alcohol y el filtrado');
   await nota(s,L,'Agregar alcohol frío','hebras blancas entre las dos capas','el ADN no se disuelve en alcohol y por eso se separa');L.campo(null);s.ac=1;}},
  Varilla:{p:'STATE_07_RECOGER',f:async function(s,L){await L.sobre('Varilla','Tubo',{dy:-.6});await L.gira('Varilla',1.4);await L.casa('Varilla');
   await L.medir({t:'ADN recogido',campos:[{c:'x',rot:'¿Qué aspecto tiene?',op:['hebras blancas, como moco','un polvo rojo','un líquido aceitoso','cristales duros'],real:'hebras blancas, como moco'}],fila:false});s.re=1;L.aviso('Pesado con la varilla escurrida: '+c(s.mg,1)+' mg de hebras húmedas (ADN con algo de proteína y agua).','bien');L.fila({p:'Recoger el ADN',o:c(s.mg,1)+' mg de hebras húmedas',_r:{q:{rot:'«Recoger el ADN» sirve para…',op:['romper las paredes y separar las células','el jabón deshace las membranas y la sal junta el ADN','dejar atrás los trozos de fruta y quedarse con lo disuelto','sacarlo de la solución para verlo y pesarlo'],real:'sacarlo de la solución para verlo y pesarlo',mal:'¿Qué te permitió hacer con el ADN enrollarlo en la varilla?'}}});}}},
 clave:function(s){return [['Hebras recogidas (húmedas)',c(s.mg,1)+' mg']];},
 analisis:['¿Qué habría pasado si no usas jabón? ¿Y si no machacas la fresa?','¿Por qué el ADN aparece justo entre las dos capas?','Las hebras que viste, ¿son una sola molécula de ADN? Explica.','En una prueba de paternidad y en la identificación de una madera incautada se empieza por extraer ADN. ¿Qué información aporta el ADN en cada caso y por qué no bastaría con mirar la muestra?']});
async function nota(s,L,p,o,q){await L.medir({t:p,fila:false,campos:[{c:'o',rot:'¿Qué observas?',op:baraja(['queda un puré rojo','el agua queda transparente','pasa un líquido rosado y claro','hebras blancas entre las dos capas']),real:o}],mas:{}});L.fila({p:p,o:o,_r:{q:{rot:'«'+p+'» sirve para…',op:['romper las paredes y separar las células','el jabón deshace las membranas y la sal junta el ADN','dejar atrás los trozos de fruta y quedarse con lo disuelto','el ADN no se disuelve en alcohol y por eso se separa'],real:q,mal:'Lee en la guía qué hace cada reactivo.'}}});L.refresca();}

/* ───────────── 12. Cruces de Mendel ───────────── */
P({id:'punnett',res:'La proporción se escribe morados : amarillos, con números enteros sencillos.',titulo:'Cruces de Mendel con maíz',tema:'Genética',min:20,
 meta:'los granos de cada color en dos mazorcas',
 resumen:'Cuenta granos morados y amarillos en mazorcas de dos cruces y compara con lo que predice Mendel.',
 pregunta:'¿Por qué de dos padres morados pueden nacer hijos amarillos?',
 objetivo:'Contar fenotipos en mazorcas de dos cruces, calcular la proporción y compararla con la predicción del cuadro de Punnett.',
 fundamento:'<p>En el maíz, el grano <b>morado</b> (alelo <b>P</b>) domina sobre el <b>amarillo</b> (alelo <b>p</b>). Cada grano es un hijo distinto.</p><p>Cruce <b>Pp × Pp</b>: el cuadro de Punnett da PP, Pp, Pp y pp, es decir <b>3 morados : 1 amarillo</b>.</p><p>Cruce <b>Pp × pp</b> (cruce de prueba): da Pp, Pp, pp y pp, es decir <b>1 : 1</b>.</p><p>Las proporciones son <b>probabilidades</b>: en una mazorca real no salen exactas, igual que al lanzar una moneda 100 veces no salen 50 caras justas.</p>',
 materiales:'Dos mazorcas de maíz de cruces conocidos, lupa y hoja para contar.',
 seguridad:['Las mazorcas de laboratorio no se comen.','Lávate las manos al terminar.'],
 residuos:'Las mazorcas se guardan para el siguiente curso.',
 enlaces:[['genetica.html','Genética'],['division.html','División celular']],
 nota:'Granos simulados de dos mazorcas. Al sumar los de todo el curso, la proporción se acerca más a la teórica.',
 hipotesis:'¿qué proporción de colores esperas en cada mazorca?',
 tabla:[['m','Mazorca'],['mo','Granos morados',0],['am','Granos amarillos',0],['pr','Proporción observada (aprox.)']],camara:{d:8.4,t:[0,.8,.3]},
 escena:function(L,s){s.h={};s.M=[{n:'Mazorca A (Pp × Pp)',p:.75},{n:'Mazorca B (Pp × pp)',p:.5}].map(function(q){var t=ent(96,120),mo=0;for(var i=0;i<t;i++)if(LAB3D.azar()<q.p)mo++;return {n:q.n,t:t,mo:mo,am:t-mo};});
  s.M.forEach(function(q,i){L.pon('Maz_'+i,'Cilindro_Papa',-1.1+i*2.2,.2,{n:q.n,tinte:'#b07cc6',e:2.6,rz:1.5708});});L.pon('Lupa','Vidrio_Reloj',1.9,1.4,{n:'Lupa',adorno:1,e:.8});},
 eppPos:[-2.6,1.6],
 pasos:[SIN_EPP,
  {id:'STATE_02_CONTAR',t:'Toca cada <b>mazorca</b> y cuenta sus granos morados y amarillos.',ev:'Se ve la mazorca ampliada con sus granos.',er:'Contar solo una fila: las filas no tienen la misma proporción.',haz:['Maz_0','Maz_1'],ok:function(s){return Object.keys(s.h).length>=2;}},
  calculo(2)],
 acc:(function(){var a={};[0,1].forEach(function(i){a['Maz_'+i]={p:'STATE_02_CONTAR',f:async function(s,L){if(s.h[i]){L.aviso('Esa mazorca ya está en la tabla.','info');return;}var q=s.M[i],g=[],j,fil=14,y;
   for(j=0;j<q.t;j++)g.push(j<q.mo?1:0);g=baraja(g);var h='';
   for(j=0;j<q.t;j++){var col=j%fil,ren=Math.floor(j/fil);h+='<ellipse cx="'+(46+col*22+(ren%2?11:0))+'" cy="'+(52+ren*32)+'" rx="10.5" ry="14" fill="'+(g[j]?'#7b3f9d':'#e8c34a')+'" stroke="#5b4a2a" stroke-width="1.4"/>';}
   L.campo(campo('<rect x="26" y="26" width="348" height="'+(44+Math.ceil(q.t/fil)*32)+'" rx="22" fill="#efe6cf" stroke="#b9a87c" stroke-width="3"/>'+h,'#e6edf1'),q.n+': '+q.t+' granos en total, de ellos '+q.mo+' morados y '+q.am+' amarillos');
   await L.medir({t:q.n,mas:Object.assign({m:q.n},{_r:{pr:{rot:q.n+': proporción morados a amarillos, redondeada',op:['3 : 1','1 : 1','1 : 2 : 1','9 : 3 : 3 : 1','todos morados'],real:i===0?'3 : 1':'1 : 1',mal:'Divide los morados entre los amarillos y busca a qué proporción sencilla se parece.'}}}),campos:[{c:'mo',rot:'Granos morados',real:q.mo,tol:2.1,dec:0,inc:0},{c:'am',rot:'Granos amarillos',real:q.am,tol:2.1,dec:0,inc:0}]}).then(function(r){s.c=s.c||{};s.c[i]=r;});L.campo(null);s.h[i]=1;}};});return a;})(),
 clave:function(s){return s.M.map(function(q){return [q.n,q.mo+' morados y '+q.am+' amarillos (de '+q.t+')'];});},
 calculos:[{cs:[2,3],q:function(s){return 'En la <b>mazorca A</b> contaste '+s.c[0].mo+' morados y '+s.c[0].am+' amarillos. ¿Qué <b>porcentaje</b> de los granos es morado?';},r:function(s){return s.c[0].mo/(s.c[0].mo+s.c[0].am)*100;},u:'%',tol:.03,pista:'Divide los morados entre el total de granos y multiplica por 100.',sol:function(s){return s.c[0].mo+' ÷ '+(s.c[0].mo+s.c[0].am)+' × 100 = '+c(red(s.c[0].mo/(s.c[0].mo+s.c[0].am)*100,1),1)+' %. Lo esperado por Mendel es 75 %.';}},
  {cs:[2,3],q:function(s){var t=s.c[1].mo+s.c[1].am;return 'La <b>mazorca B</b> tiene '+t+' granos. Si el cruce Pp × pp da 1 : 1, ¿cuántos granos <b>morados</b> se esperaban?';},r:function(s){return (s.c[1].mo+s.c[1].am)/2;},u:'granos',tol:.03,pista:'En una proporción 1 : 1, la mitad de los granos es de cada color.',sol:function(s){var t=s.c[1].mo+s.c[1].am;return t+' ÷ 2 = '+c(red(t/2,1))+' granos morados esperados; contaste '+s.c[1].mo+'.';}}],
 analisis:['Dibuja el cuadro de Punnett de Pp × Pp y marca los genotipos que dan grano amarillo.','¿Por qué tus proporciones no salieron exactas? ¿Qué pasaría al sumar los datos de todo el curso?','Un grano morado, ¿qué genotipos puede tener? ¿Cómo se averiguaría?','¿En qué parte de la meiosis se separan los alelos P y p?']});

/* ───────────── 13. Selección natural ───────────── */
var FO=['clara','oscura'];
P({id:'seleccion',res:'Compara el porcentaje de polillas oscuras al principio y al final.',titulo:'Selección natural: polillas en dos bosques',tema:'Evolución',min:15,
 meta:'las polillas capturadas y las que quedan en cada generación',
 resumen:'Haz de depredador en un bosque claro y en uno con hollín, y mira cómo cambia la población.',
 pregunta:'¿Cómo cambia una población cuando el ambiente cambia?',
 objetivo:'Simular tres generaciones de depredación sobre polillas claras y oscuras en dos ambientes y explicar el cambio con la selección natural.',
 fundamento:'<p>En una población hay <b>variabilidad</b>: aquí, polillas claras y oscuras. El color se hereda.</p><p>Un <b>depredador</b> encuentra con más facilidad a las que contrastan con el tronco. Las que sobreviven dejan más descendientes y, generación tras generación, cambia la proporción de la población. Eso es la <b>selección natural</b>.</p><p>Es la población la que cambia: <b>ninguna polilla cambia de color</b> para esconderse. En Inglaterra, el hollín y los gases de las fábricas mataron los líquenes claros que cubrían los troncos y los dejaron oscuros; entonces la forma oscura (<i>carbonaria</i>) de la polilla <i>Biston betularia</i> pasó a ser la más común. Al bajar la contaminación volvieron los líquenes y volvió a dominar la clara.</p>',
 materiales:'Dos fondos (corteza clara y corteza con hollín), 40 polillas de papel de cada color (20 de cada color para cada bosque), cronómetro.',
 seguridad:['No hay riesgo químico: cuida las tijeras y recoge el papel al terminar.'],
 residuos:'Guarda las polillas de papel para el siguiente curso.',
 enlaces:[['evolucion.html','Evolución'],['ambiente.html','Ambiente y cambio climático']],
 nota:'La captura se simula con la probabilidad de que el depredador vea cada polilla: 70 % para la que contrasta y 30 % para la camuflada.',
 hipotesis:'¿qué color dominará en cada bosque después de tres generaciones?',
 tabla:[['b','Bosque'],['g','Generación',0],['cl','Claras',0],['os','Oscuras',0],['p','Oscuras (%)',0]],
 grafica:{t:'Polillas oscuras (%) en cada generación',x:function(f){return f.g;},y:function(f){return f.p==null?NaN:f.p;},rx:'Generación',ry:'Oscuras (%)',x0:0,y0:0},camara:{d:8.2,el:.75,t:[0,.4,.2]},
 escena:function(L,s){s.b={claro:{cl:20,os:20,g:0},hollin:{cl:20,os:20,g:0}};s.h={};
  ['claro','hollin'].forEach(function(k,i){L.pon('B_'+k,'Lamina_Plastico',-1.5+i*3,.2,{n:k==='claro'?'Bosque de corteza clara':'Bosque con hollín',tinte:k==='claro'?'#d8cfc0':'#4a4540',fijo:1,e:7});});
  L.pon('Tiempo','Voltimetro',0,2,{n:'Pasar a la siguiente generación',fijo:1,e:.7});L.pantalla('Tiempo','gen 0');},
 eppPos:[2.8,2.2],
 pasos:[SIN_EPP,
  {id:'STATE_02_GENERACIONES',t:'Toca cada <b>bosque</b> para cazar durante 10 segundos. Hazlo en las <b>tres generaciones</b>: anota lo que queda y toca el reloj para la siguiente.',ev:'Desaparecen sobre todo las polillas que contrastan con el tronco.',er:'Cazar dos veces el mismo bosque en la misma generación.',haz:(function(){var h=[];for(var g=1;g<=3;g++){h.push('B_claro','B_hollin');if(g<3)h.push('Tiempo');}return h;})(),ok:function(s){return Object.keys(s.h).length>=6;}},
  calculo(1)],
 acc:(function(){var a={Tiempo:{p:'STATE_02_GENERACIONES',f:async function(s,L){var g=s.b.claro.g;if(!s.h[g+1+'claro']||!s.h[g+1+'hollin']){L.aviso('Caza primero en los dos bosques de esta generación.','info');return;}
   ['claro','hollin'].forEach(function(k){var q=s.b[k],t=q.cl+q.os;q.cl=Math.round(40*q.cl/t);q.os=40-q.cl;q.g++;});L.pantalla('Tiempo','gen '+s.b.claro.g);L.aviso('Las sobrevivientes se reproducen hasta volver a 40 polillas, con la misma proporción.','info');await L.espera(.6);}}};
  ['claro','hollin'].forEach(function(k){a['B_'+k]={p:'STATE_02_GENERACIONES',f:async function(s,L){var q=s.b[k],g=q.g+1;if(s.h[g+k]){L.aviso('Ya cazaste en ese bosque en esta generación.','info');return;}
    var pc=k==='claro'?[.3,.7]:[.7,.3],cz=[0,0],i;for(i=0;i<q.cl;i++)if(LAB3D.azar()<pc[0])cz[0]++;for(i=0;i<q.os;i++)if(LAB3D.azar()<pc[1])cz[1]++;
    var qcl=q.cl-cz[0],qos=q.os-cz[1],h='',pos=U.reparte(q.cl+q.os,160,26),mez=baraja(pos.map(function(p,j){return [p,j<q.cl?0:1];}));
    mez.forEach(function(m){h+='<g transform="translate('+m[0][0].toFixed(1)+' '+m[0][1].toFixed(1)+')"><path d="M0 0l-17-10-3 12 20 7 20-7-3-12z" fill="'+(m[1]?'#2f2b27':'#ded5c6')+'" stroke="#1d2a33" stroke-width="1.2"/></g>';});
    L.campo(campo('<rect width="400" height="400" fill="'+(k==='claro'?'#d8cfc0':'#4a4540')+'"/>'+[0,1,2,3,4].map(function(j){return '<path d="M'+(30+j*85)+' 0v400" stroke="'+(k==='claro'?'#c2b7a4':'#39352f')+'" stroke-width="'+(6+j)+'"/>';}).join('')+h,k==='claro'?'#d8cfc0':'#4a4540'),'Bosque '+(k==='claro'?'claro':'con hollín')+' con '+q.cl+' polillas claras y '+q.os+' oscuras');
    await L.cronometro(10,2,'Cazando');
    await L.medir({t:(k==='claro'?'Bosque claro':'Bosque con hollín')+', generación '+g,mas:Object.assign({b:k==='claro'?'claro':'con hollín',g:g},{_r:{p:{rot:(k==='claro'?'Bosque claro':'Bosque con hollín')+', generación '+g+': oscuras (%)',real:red(qos/(qcl+qos)*100,0),dec:0,tol:.6,u:'%',mal:'Divide las oscuras que quedaron entre el total que quedó y multiplica por 100.'}}}),campos:[{c:'cl',rot:'Claras que quedaron',real:qcl,tol:.1,dec:0,inc:0},{c:'os',rot:'Oscuras que quedaron',real:qos,tol:.1,dec:0,inc:0}]});
    L.campo(null);q.cl=qcl;q.os=qos;s.h[g+k]=1;s.fin=s.fin||{};s.fin[k]=[qcl,qos];
    if(g===3&&s.h['3claro']&&s.h['3hollin'])L.aviso('Tres generaciones completas en los dos bosques.','bien');}};});return a;})(),
 clave:function(s){return ['claro','hollin'].map(function(k){return [k==='claro'?'Bosque claro':'Bosque con hollín',s.fin?s.fin[k][0]+' claras y '+s.fin[k][1]+' oscuras al final':'—'];});},
 calculos:[{cs:[2,3],q:function(s){return 'En el <b>bosque con hollín</b>, al final quedaron '+s.fin.hollin[0]+' claras y '+s.fin.hollin[1]+' oscuras. ¿Qué <b>porcentaje</b> es oscuro?';},r:function(s){return s.fin.hollin[1]/(s.fin.hollin[0]+s.fin.hollin[1])*100;},u:'%',tol:.03,pista:'Divide las oscuras entre el total que quedó y multiplica por 100.',sol:function(s){var t=s.fin.hollin[0]+s.fin.hollin[1];return s.fin.hollin[1]+' ÷ '+t+' × 100 = '+c(red(s.fin.hollin[1]/t*100,0))+' %. Al comenzar era 50 %.';}}],
 analisis:['Compara los dos bosques al final. ¿Qué cambió y por qué?','¿Alguna polilla cambió de color durante la práctica? Corrige la frase «las polillas se adaptaron oscureciéndose».','¿Qué pasaría en el bosque con hollín si se limpia el aire y los troncos vuelven a aclararse?','¿Qué papel cumple la variabilidad inicial? ¿Qué pasaría si todas fueran claras?']});

/* ───────────── 14. Calidad del agua con bioindicadores ───────────── */
var BI=[['Plecóptero (mosca de las piedras): dos colas',10,'n'],['Efemeróptero (mosca de mayo): tres colas',8,'n'],['Tricóptero: dentro de una casita de arena o palitos',7,'n'],['Caracol de agua',5,'m'],['Larva de mosquito: sin patas, cuelga de la superficie',2,'s'],['Tubifex (gusano rojo)',1,'s']];
var QA=['muy buena','aceptable','dudosa','crítica'];
function clase(p){return p>100?QA[0]:p>60?QA[1]:p>35?QA[2]:QA[3];}
P({id:'agua',res:'Suma los puntajes y busca el rango en la tabla de la guía.',titulo:'¿Está sana esta quebrada? Bioindicadores',tema:'Ecosistemas y ambiente',min:20,
 meta:'los grupos de invertebrados de tres puntos de la quebrada',
 resumen:'Revisa muestras de tres puntos de una quebrada, identifica los invertebrados y califica el agua.',
 pregunta:'¿Qué dicen los animales pequeños de una quebrada sobre la calidad de su agua?',
 objetivo:'Identificar invertebrados acuáticos en tres puntos de una quebrada, calcular un índice biótico y relacionarlo con la contaminación.',
 fundamento:'<p>Algunos invertebrados solo viven en agua con <b>mucho oxígeno</b> y sin contaminación; otros aguantan aguas muy sucias. Por eso sirven de <b>bioindicadores</b>.</p><table class="l3-t"><tr><th>Grupo</th><th>Puntaje</th><th>Vive en</th></tr>'+BI.map(function(q){return '<tr><td>'+q[0]+'</td><td>'+q[1]+'</td><td>'+({n:'agua limpia',m:'agua regular',s:'agua contaminada'})[q[2]]+'</td></tr>';}).join('')+'</table><p>En este laboratorio usamos un <b>índice de abundancia</b>: se multiplica el puntaje de cada grupo por los individuos que encontraste y se suman todos los productos. Según el total:</p><table class="l3-t"><tr><th>Más de 100</th><th>61 a 100</th><th>36 a 60</th><th>35 o menos</th></tr><tr><td>muy buena</td><td>aceptable</td><td>dudosa</td><td>crítica</td></tr></table><p>Los puntajes de la primera tabla son los del índice <b>BMWP/Col</b> (Roldán, 2003), pero el BMWP verdadero <b>no cuenta los individuos</b>: suma una sola vez el puntaje de cada familia presente. Por eso nuestro total no se puede comparar con el de un estudio real, aunque los nombres y los límites de la segunda tabla se parecen a los del BMWP/Col: allí, de 61 a 100 puntos es «aceptable» y de 36 a 60, «dudosa».</p>',
 materiales:'Tres bandejas con muestras del fondo de la quebrada (punto 1: arriba del pueblo; punto 2: frente al pueblo; punto 3: abajo del vertimiento), pinzas, lupa y clave de grupos.',
 seguridad:['Nunca entres solo a una quebrada ni con creciente; ve con un adulto.','Usa botas y guantes: el agua puede tener bacterias o vidrios.','Devuelve los animales vivos al agua después de contarlos.','No tomes agua de la quebrada ni te lleves las manos a la cara.'],
 residuos:'El agua y el sedimento vuelven a la quebrada, en el mismo punto de donde salieron.',
 enlaces:[['ecosistemas.html','Ecosistemas'],['ambiente.html','Ambiente'],['muestreo.html','Muestreo de biodiversidad']],
 nota:'Muestras simuladas con proporciones típicas de una quebrada de montaña antes y después de un vertimiento de aguas residuales.',
 hipotesis:'¿en qué punto esperas encontrar más grupos distintos?',
 tabla:[['pt','Punto'],['b0','Plecóptero',0],['b1','Efemeróptero',0],['b2','Tricóptero',0],['b3','Caracol',0],['b4','Larva de mosquito',0],['b5','Tubifex',0],['n','Individuos',0],['g','Grupos distintos',0],['ix','Índice',0],['q','Calidad del agua']],
 grafica:{t:'Índice en cada punto',x:function(f){return typeof f.pt==='string'?+f.pt.replace(/\D/g,''):NaN;},y:function(f){return f.ix==null?NaN:f.ix;},rx:'Punto de la quebrada',ry:'Índice',x0:0,y0:0},camara:{d:8.6,el:.72,t:[0,.4,.2]},
 escena:function(L,s){s.h={};s.M=[[[0,5],[1,6],[2,5],[3,3],[4,1],[5,0]],[[0,0],[1,1],[2,2],[3,4],[4,4],[5,2]],[[0,0],[1,0],[2,0],[3,1],[4,5],[5,9]]].map(function(m){return m.map(function(q){return [q[0],q[1]?Math.max(0,q[1]+ent(-1,1)):0];});});
  s.M.forEach(function(m,i){L.pon('P_'+i,'Caja_Petri',-2.4+i*2.4,.2,{n:'Punto '+(i+1),vol:16,col:'#cfe0e4',alfa:.5,e:2.1,fijo:1});});L.pon('Pinza','Pinzas_Madera',1.9,1.6,{n:'Pinzas',e:1,adorno:1});L.pon('Lupa','Vidrio_Reloj',2.7,1.5,{n:'Lupa',adorno:1,e:.8});},
 eppPos:[-2.8,1.7],
 pasos:[EPP,
  {id:'STATE_02_REVISAR',t:'Toca cada <b>bandeja</b> y cuenta los invertebrados de cada grupo.',ev:'Se ve la bandeja con los animales encontrados.',er:'Contar el mismo animal dos veces: sepáralos a un lado cuando los cuentes.',haz:[0,1,2].map(function(i){return 'P_'+i;}),ok:function(s){return Object.keys(s.h).length>=3;}},
  calculo(1)],
 acc:(function(){var a={};[0,1,2].forEach(function(i){a['P_'+i]={p:'STATE_02_REVISAR',f:async function(s,L){if(s.h[i]){L.aviso('Ese punto ya está en la tabla.','info');return;}
   var m=s.M[i],tot=m.reduce(function(x,q){return x+q[1];},0),ix=m.reduce(function(x,q){return x+q[1]*BI[q[0]][1];},0),gr=m.filter(function(q){return q[1];}).length;
   var pos=U.reparte(tot,150,32),k=0,h='';m.forEach(function(q){for(var j=0;j<q[1];j++){var p=pos[k++];if(!p)continue;h+='<g transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+ent(0,360)+')">'+bicho(q[0])+'</g>';}});
   L.campo(campo('<circle cx="200" cy="200" r="178" fill="#e3eef0" stroke="#9db4c7" stroke-width="4"/>'+h,'#cfdde2'),'Bandeja del punto '+(i+1)+' con '+tot+' invertebrados');
   await L.medir({t:'Punto '+(i+1)+': ¿cuántos hay de cada grupo?',mas:Object.assign({pt:'Punto '+(i+1)},{_r:{g:{rot:'Punto '+(i+1)+': grupos distintos',real:gr,dec:0,tol:.1,mal:'Cuenta cuántos grupos tienen al menos un individuo en esa fila.'},ix:{rot:'Punto '+(i+1)+': índice',real:ix,dec:0,tol:.5,mal:'Multiplica los individuos de cada grupo por su puntaje y suma todo.'},q:{rot:'Punto '+(i+1)+': calidad del agua',op:QA,real:clase(ix),mal:'Busca tu índice en la tabla de rangos de la guía.'}}}),campos:BI.map(function(q,j){return {c:'b'+j,rot:q[0],real:m[j][1],tol:.1,dec:0,inc:0};}).concat([{c:'n',rot:'Total de individuos',real:tot,tol:.1,dec:0,inc:0}])});
   L.campo(null);s.h[i]=1;s.ix=s.ix||{};s.ix[i]=ix;}};});return a;})(),
 clave:function(s){return [0,1,2].map(function(i){var ix=s.M[i].reduce(function(x,q){return x+q[1]*BI[q[0]][1];},0);return ['Punto '+(i+1),'índice '+ix+': '+clase(ix)];});},
 calculos:[{cs:[2,3],q:function(s){return 'El índice pasó de <b>'+s.ix[0]+'</b> en el punto 1 a <b>'+s.ix[2]+'</b> en el punto 3. ¿En qué <b>porcentaje</b> disminuyó?';},r:function(s){return (s.ix[0]-s.ix[2])/s.ix[0]*100;},u:'%',tol:.03,pista:'Resta los dos índices, divide entre el del punto 1 y multiplica por 100.',sol:function(s){return '('+s.ix[0]+' − '+s.ix[2]+') ÷ '+s.ix[0]+' × 100 = '+c(red((s.ix[0]-s.ix[2])/s.ix[0]*100,0))+' %.';}}],
 analisis:['¿En qué punto está más sana la quebrada? Justifica con el índice y con los grupos encontrados.','El punto 3 tenía muchos individuos pero de pocos grupos. ¿Por qué un número alto de animales no significa agua limpia?','¿Qué le pasa al oxígeno del agua cuando llegan aguas residuales?','Propón dos acciones para el pueblo del punto 2 y di qué esperarías ver en la quebrada después.','¿Qué le pasaría a tu índice si en el punto 1 hubiera un solo plecóptero en lugar de cinco? El BMWP verdadero solo mira qué grupos hay, no cuántos: ¿qué ventaja y qué desventaja tiene cada forma de contar?']});
function bicho(k){var C=['#4a6b8a','#6b8f4e','#8a6d34','#9a7b3a','#7a7f92','#b2443c'][k];
 if(k===3)return '<path d="M0 0a12 12 0 1 0 .1 0M4 4q10 2 12 10" fill="'+C+'" stroke="#2c3a46" stroke-width="1.4"/>';
 if(k===5)return '<path d="M-14 0q7 -8 14 0t14 0" stroke="'+C+'" stroke-width="5" fill="none" stroke-linecap="round"/>';
 if(k===4)return '<path d="M-14 0q4 -7 12 -5t14 3" stroke="'+C+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-15" cy="1" r="5" fill="#2c3a46"/><path d="M16 -2l7 -8" stroke="#2c3a46" stroke-width="1.6"/>';
 if(k===2)return '<path d="M-16 -6h22l8 6-8 6h-22z" fill="#9a7b3a" stroke="#2c3a46" stroke-width="1.4"/><path d="M-16 -6l-5 1v10l5 1z" fill="'+C+'"/><path d="M-6 6l-2 6M1 6l-2 6M8 6l-2 6" stroke="#2c3a46" stroke-width="1.4"/>';
 var h='<rect x="-13" y="-4.5" width="26" height="9" rx="4.5" fill="'+C+'" stroke="#2c3a46" stroke-width="1.2"/>',i;
 for(i=0;i<3;i++)h+='<path d="M'+(-7+i*7)+' -4l-3 -7M'+(-7+i*7)+' 4l-3 7" stroke="#2c3a46" stroke-width="1.4"/>';
 if(k===0)h+='<path d="M13 0l9 -5M13 0l9 5" stroke="#2c3a46" stroke-width="1.4" fill="none"/>';
 if(k===1)h+='<path d="M13 0l9 -6M13 0h10M13 0l9 6" stroke="#2c3a46" stroke-width="1.3" fill="none"/>';
 return h;}

/* ───────────── 15. El suelo y el agua ───────────── */
var SU=[['arena','Arena',78,1],['arcilla','Arcilla',24,4],['franco','Suelo franco con materia orgánica',52,2]];
P({id:'suelo',res:'El agua retenida es la que entró menos la que salió.',titulo:'¿Qué suelo retiene más agua?',tema:'Ambiente y ciclos',min:15,
 meta:'el agua que sale de cada columna y el tiempo que tarda',
 resumen:'Echa la misma agua en tres suelos y mide cuánta pasa, cuánta queda y qué tan rápido.',
 pregunta:'¿Por qué en unos suelos el agua se va de una y en otros se queda?',
 objetivo:'Comparar la infiltración y la retención de agua en arena, arcilla y suelo franco, y relacionarlas con el ciclo del agua y la erosión.',
 fundamento:'<p>Entre las partículas del suelo hay <b>poros</b>. En la <b>arena</b> los granos son grandes y los poros también: el agua pasa rápido y casi no queda. En la <b>arcilla</b> las partículas son muy finas: el agua entra despacio y la mayor parte se queda o se escurre por encima.</p><p>Un <b>suelo franco</b>, con arena, limo, arcilla y materia orgánica, deja pasar el agua y además retiene bastante: por eso es el mejor para cultivar.</p><p>Un suelo sin vegetación ni materia orgánica retiene poca agua: el agua corre por encima, arrastra la capa fértil y causa <b>erosión</b>.</p>',
 materiales:'Tres columnas con 200 g de suelo seco (arena, arcilla y suelo franco), tres vasos para recoger, probeta con 100 mL de agua y cronómetro.',
 seguridad:['No uses tierra de un sitio contaminado ni con vidrios.','Lávate las manos después de tocar el suelo.','Seca lo que se derrame: el piso mojado resbala.'],
 residuos:'El suelo usado se seca y vuelve a la huerta; el agua va al desagüe.',
 enlaces:[['ambiente.html','Ambiente y cambio climático'],['ecosistemas.html','Ecosistemas'],['regiones.html','Ecosistemas de Colombia']],
 nota:'Datos simulados con 100 mL de agua en cada columna y 200 g de suelo seco. El tiempo de la arcilla se abrevió: en el laboratorio real puede pasar de media hora.',
 hipotesis:'¿por cuál columna pasará más agua? ¿Por cuál pasará más rápido?',
 tabla:[['s','Suelo'],['v','Agua recogida (mL)',0],['t','Tiempo en salir (s)',0],['r','Agua retenida (mL)',0]],
 grafica:{t:'Agua recogida en cada suelo',x:function(f,i){return i;},y:function(f){return f.v;},rx:'Suelo (en orden)',ry:'Agua recogida (mL)',y0:0},camara:{d:9.2,t:[0,1.05,.2]},
 escena:function(L,s){s.h={};s.V={};SU.forEach(function(q,i){s.V[q[0]]=[Math.round(q[2]+az(-4,4)),Math.round(q[3]*q[3]*12*az(.85,1.2))];
  L.pon('C_'+q[0],'Columna_Suelo',-2.4+i*2.4,0,{n:q[1],vol:0,col:'#dfeaf2',alfa:.4,e:1,tinte:['#e0cf9e','#b4705a','#5a4530'][i]});
  L.pon('R_'+q[0],'Vaso_250mL',-2.4+i*2.4,1.35,{n:'Vaso del '+q[1].toLowerCase(),vol:0,col:'#dfeaf2',alfa:.4,e:.8});});
  L.pon('Probeta','Probeta_100mL',2.6,1.1,{n:'Probeta con 100 mL de agua',vol:100,col:'#cfe6f5',alfa:.45,e:.85});},
 eppPos:[-2.9,1.9],
 pasos:[EPP,
  {id:'STATE_02_VASOS',t:'Pon un <b>vaso</b> debajo de cada <b>columna</b>.',ev:'Cada columna queda con su vaso.',er:'—',haz:SU.map(function(q){return 'R_'+q[0]+'>C_'+q[0];}),ok:function(s){return SU.every(function(q){return s['v'+q[0]];});}},
  {id:'STATE_03_AGUA',t:'Echa los <b>100 mL de agua</b> en cada <b>columna</b>, pasa a la probeta lo que recojas y mide el volumen y el tiempo.',ev:'En la arena el agua sale pronto; en la arcilla casi no sale.',er:'Echar el agua de golpe: se desborda por los lados y no atraviesa el suelo.',haz:SU.map(function(q){return 'Probeta>C_'+q[0];}),ok:function(s){return Object.keys(s.h).length>=3;}},
  calculo(1)],
 acc:(function(){var a={};SU.forEach(function(q){a['R_'+q[0]+'>*']={p:'STATE_02_VASOS',f:async function(s,L,x,b){if(b!=='C_'+q[0]){L.aviso('Ese vaso va debajo de «'+q[1]+'».','info');return L.casa(x);}var o=L.O[b];await L.lleva(x,[o.g.position.x,0,o.g.position.z+.02],{t:.7});L.O[x].fijo=true;L.fijaCasa(x);s['v'+q[0]]=1;}};
   a['Probeta>C_'+q[0]]={p:'STATE_03_AGUA',f:async function(s,L){if(s.h[q[0]]){L.aviso('Ese suelo ya está en la tabla.','info');return L.casa('Probeta');}var V=s.V[q[0]],seg=V[1];
    await L.verter('Probeta','C_'+q[0],100,{seg:1.4,col:'#cfe6f5',lleno:1});L.vol('Probeta',100);
    var cr=L.cronometro(seg,Math.min(4,seg/9+1.2),q[1]);L.emite('C_'+q[0],'burbujas',4);await L.vol('R_'+q[0],V[0],Math.min(3.6,seg/10+1));L.emite('C_'+q[0],'burbujas',0);await cr;
    await L.medir({t:q[1],foco:'R_'+q[0],dist:4.4,dy:.5,mas:Object.assign({s:q[1]},{_r:{r:{rot:q[1]+': agua retenida',real:100-V[0],dec:0,tol:1.6,u:'mL',mal:'Entraron 100 mL. ¿Cuántos no salieron?'}}}),campos:[{c:'v',rot:'Agua recogida, medida en la probeta',u:'mL',real:V[0],tol:1.1,dec:0,inc:1,ins:'Probeta de 100 mL'},{c:'t',rot:'Tiempo hasta que dejó de gotear',u:'s',real:seg,tol:.6,dec:0,inc:1,ins:'Cronómetro'}]});
    await L.casa('Probeta');s.h[q[0]]=1;}};});return a;})(),
 clave:function(s){return SU.map(function(q){return [q[1],s.V[q[0]][0]+' mL en '+s.V[q[0]][1]+' s'];});},
 calculos:[{cs:[2,3],q:function(s){return 'En el <b>suelo franco</b> se recogieron '+s.V.franco[0]+' mL de los 100 mL. ¿Qué <b>porcentaje</b> del agua retuvo el suelo?';},r:function(s){return 100-s.V.franco[0];},u:'%',tol:.03,pista:'Primero halla los mL que se quedaron; de 100 mL, esos mililitros son directamente el porcentaje.',sol:function(s){return '100 − '+s.V.franco[0]+' = '+(100-s.V.franco[0])+' mL retenidos, es decir el '+(100-s.V.franco[0])+' % del agua.';}}],
 analisis:['Ordena los tres suelos por el agua que retienen. Explica la diferencia con el tamaño de sus partículas.','¿Cuál suelo escogerías para una huerta? ¿Por qué?','En una ladera sin vegetación, el agua no alcanza a entrar al suelo. ¿Qué consecuencias trae?','Con tus datos, explica qué pasaría con el agua de una lluvia fuerte si toda la ladera fuera de arcilla y qué pasaría si fuera de arena. ¿Qué papel cumple entonces el suelo en el ciclo del agua?']});
})();
