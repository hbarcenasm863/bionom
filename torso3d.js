/* BioNom · «Ficha viva»: el torso humano por sistemas en 3D.
   Requiere three.min.js (r149) y torso3d-datos.js (generado por herramientas/blender/torso.py).
   Uso:  var v = TORSO3D.montar(elemento, {sistema:'todos'});   v.sistema('digestivo')   v.organo('higado')   v.solo(true)
   - Se gira con el dedo o el ratón (en el celular solo de lado, para no bloquear el desplazamiento de la página).
   - Un sistema se muestra opaco y los demás se atenúan (o se ocultan con «Solo este»). Tocar un órgano lo resalta,
     lo acerca y muestra su nombre y su función. Los órganos también están en una lista de botones.
   - Lateralidad: se ve de frente, como en un libro: el hígado queda a la derecha del paciente (a la izquierda de quien mira)
     y el estómago, el bazo y la punta del corazón a su izquierda.
   - Los órganos reproductores son un esquema escolar: se muestran juntos los femeninos y los masculinos.
   Proporciones didácticas, no a escala clínica. */
(function(){
var T=window.THREE,D=window.TORSO3D_DATOS;
if(!T||!D){window.TORSO3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function geom(p){
  var q=new Int16Array(b64(p.p)),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));
  g.setIndex(new T.BufferAttribute(new Uint16Array(b64(p.i)),1));g.computeVertexNormals();g.computeBoundingBox();return g;}

/* sistemas: id, texto del botón, color (los mismos de cuerpo.js / sistemas.html) y frase de apoyo */
var SIS=[
 ['todos','Todos','#ffffff','Se ven todos los sistemas a la vez. Toca un sistema para verlo solo.'],
 ['digestivo','Digestivo','#e07a3f','Transforma los alimentos en nutrientes que la sangre puede absorber.'],
 ['respiratorio','Respiratorio','#c0607a','Toma el oxígeno del aire y expulsa el dióxido de carbono.'],
 ['circulatorio','Circulatorio','#d62828','Transporta oxígeno, nutrientes y desechos a todas las células.'],
 ['excretor','Excretor','#b9922a','Elimina los desechos de la sangre y mantiene el equilibrio de agua y sales.'],
 ['nervioso','Nervioso','#d4a017','Recibe información, la procesa y coordina las respuestas con mensajes eléctricos.'],
 ['oseo','Esquelético','#7a6a4f','Huesos del esqueleto (en el dibujo 2D, Locomotor, se agregan los músculos).'],
 ['endocrino','Endocrino','#8e44ad','Coordina el cuerpo con hormonas que viajan por la sangre.'],
 ['reproductor','Reproductor','#d1558c','Esquema escolar: se muestran juntos los órganos femeninos y los masculinos. El dibujo 2D solo muestra las gónadas (sistema endocrino); la reproducción, el ciclo menstrual y la prevención se estudian en el módulo de Reproducción.'],
 ['inmune','Inmune y linfático','#2e9a5a','Defiende al cuerpo de microbios y células dañadas; incluye el bazo y el timo (órganos linfáticos).']];
var NSIS={};SIS.forEach(function(s){NSIS[s[0]]=s;});

/* órganos: id → [sistemas, nombre, función en una línea, color (de cuerpo.js), opacidad en «Todos» (si no, .94)] */
var ORG={
 esofago:[['digestivo'],'Esófago','Lleva el bolo al estómago con ondas (peristaltismo).','#c47a66'],
 estomago:[['digestivo'],'Estómago','Mezcla el alimento con ácido y enzimas: forma el quimo.','#e89a7c'],
 higado:[['digestivo'],'Hígado','Produce bilis, guarda glucosa y limpia la sangre.','#a8543f'],
 vesicula:[['digestivo'],'Vesícula biliar','Guarda la bilis y la suelta al intestino con las grasas.','#6aa84a'],
 pancreas:[['digestivo','endocrino'],'Páncreas','Da enzimas al intestino y fabrica insulina.','#e0a84a'],
 intdelgado:[['digestivo'],'Intestino delgado','Termina la digestión y absorbe los nutrientes.','#f2a98c'],
 intgrueso:[['digestivo'],'Intestino grueso','Absorbe el agua que sobra y forma las heces.','#c98a64'],
 traquea:[['respiratorio'],'Tráquea y bronquios','Llevan el aire hasta los pulmones.','#9cc3de'],
 pulmon_der:[['respiratorio'],'Pulmón derecho (3 lóbulos)','El O₂ pasa a la sangre y sale el CO₂.','#e89aab'],
 pulmon_izq:[['respiratorio'],'Pulmón izquierdo (2 lóbulos)','Más pequeño: deja sitio al corazón. Intercambia gases.','#e89aab'],
 diafragma:[['respiratorio'],'Diafragma','Músculo que baja al inspirar y sube al espirar.','#c2574f',0.3],
 corazon:[['circulatorio'],'Corazón','Bomba de 4 cavidades: derecha a los pulmones, izquierda al cuerpo. Incluye los vasos pulmonares que salen y llegan a él.','#b8282c'],
 arterias:[['circulatorio'],'Aorta y arterias','Llevan la sangre desde el corazón, con mucha presión.','#d23a3e'],
 venas:[['circulatorio'],'Venas cavas y venas','Devuelven la sangre al corazón.','#3f72b8'],
 rinones:[['excretor'],'Riñones','Filtran la sangre y producen la orina.','#b0443f'],
 ureteres:[['excretor'],'Uréteres','Llevan la orina de cada riñón a la vejiga.','#d9b44a'],
 vejiga:[['excretor'],'Vejiga','Guarda la orina hasta eliminarla por la uretra.','#e8c460'],
 cerebro:[['nervioso'],'Cerebro','Centro de control: interpreta, decide y guarda la memoria.','#e8a4b6'],
 cerebelo:[['nervioso'],'Cerebelo','Coordina el equilibrio y los movimientos.','#d68aa0'],
 medula:[['nervioso'],'Médula espinal','Lleva mensajes entre el cerebro y el cuerpo; controla reflejos.','#e8c240'],
 nervios:[['nervioso'],'Nervios del brazo','Cables que llevan órdenes a los músculos y traen información.','#f0c43c'],
 craneo:[['oseo'],'Cráneo y mandíbula','Protegen el encéfalo y forman la cara.','#e7dcc4',0.28],
 columna:[['oseo'],'Columna vertebral','Sostiene el cuerpo y protege la médula espinal.','#e3d6b8',0.5],
 costillas:[['oseo'],'Costillas y esternón','Forman la jaula que protege el corazón y los pulmones.','#eadfc6',0.34],
 pelvis:[['oseo'],'Pelvis','Sostiene los órganos del abdomen y une la columna con las piernas.','#e3d6b8',0.4],
 extremidades:[['oseo'],'Hombro y brazo (clavícula, escápula, húmero)','Unen el brazo al tronco y funcionan como palancas.','#ddd0b0',0.4],
 pineal:[['endocrino'],'Glándula pineal','Produce melatonina, que regula el sueño y los ciclos de luz y oscuridad.','#c27af0'],
 paratiroides:[['endocrino'],'Paratiroides','Regulan el calcio de la sangre.','#a65fd6'],
 hipofisis:[['endocrino'],'Hipófisis','Dirige a las demás glándulas; produce la hormona del crecimiento.','#a65fd6'],
 tiroides:[['endocrino'],'Tiroides','Regula la velocidad del metabolismo (necesita yodo).','#a65fd6'],
 suprarrenales:[['endocrino'],'Glándulas suprarrenales','Producen adrenalina para responder al peligro.','#a65fd6'],
 utero:[['reproductor'],'Útero y trompas (esquema)','Allí se desarrolla el embrión; las trompas llevan el óvulo.','#e690b4'],
 ovarios:[['reproductor','endocrino'],'Ovarios (esquema)','Producen óvulos y hormonas sexuales (estrógenos y progesterona).','#d1558c'],
 prostata:[['reproductor'],'Próstata (esquema)','Produce parte del líquido del semen.','#c8689a'],
 testiculos:[['reproductor','endocrino'],'Testículos y conductos (esquema)','Producen espermatozoides y testosterona.','#d1558c'],
 bazo:[['inmune'],'Bazo','Filtra la sangre y recicla los glóbulos rojos viejos.','#b05a7c'],
 timo:[['inmune','endocrino'],'Timo','Entrena a los linfocitos T (es grande en la niñez).','#4fb06a']
};
var BAJA={craneo:1,columna:1,costillas:1,pelvis:1,extremidades:1,diafragma:1};   // al tocar en «Todos» se prefieren los otros órganos
var COLP={tronco_pulmonar:'#3f72b8',venas_pulmonares:'#d23a3e',esofago_cardias:'#e89a7c',mandibula:'#e7dcc4'};
function nombreSis(id){return NSIS[id]?NSIS[id][1]:id;}
function listaSis(o){return o[0].map(nombreSis).join(' y ');}

function montar(cont,op){
  op=op||{};
  cont.classList.add('tor3');
  /* ── estructura: barra de sistemas, escenario 3D, lista de órganos, texto de estado ── */
  var bar=document.createElement('div');bar.className='tor3-bar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Sistema que se muestra');cont.appendChild(bar);
  var stage=document.createElement('div');stage.className='tor3-stage';cont.appendChild(stage);
  var cv=document.createElement('canvas');cv.className='tor3-cv';cv.tabIndex=0;
  cv.setAttribute('role','group');cv.setAttribute('aria-roledescription','modelo 3D interactivo');
  cv.setAttribute('aria-label','Torso humano en 3D con los órganos de cada sistema. Arrastra para girarlo. Teclas: las flechas giran el modelo, la rueda del ratón o pellizcar acercan, más y menos acercan o alejan, Mayús con las flechas o el botón derecho desplazan, de 0 a 9 eligen el sistema, corchetes cambian de órgano, la tecla S muestra solo el sistema elegido, la tecla P pausa o reanuda la animación, la tecla E encuadra el órgano elegido, la tecla R vuelve a la vista inicial y Escape quita la selección. Haz clic en la figura o pulsa Tab para activar el teclado.');
  stage.appendChild(cv);
  var cEst=document.createElement('div');cEst.className='tor3-chip tor3-est';cEst.setAttribute('aria-hidden','true');stage.appendChild(cEst);
  var dot=document.createElement('div');dot.className='tor3-dot';dot.hidden=true;stage.appendChild(dot);
  var chip=document.createElement('div');chip.className='tor3-org';chip.hidden=true;chip.setAttribute('aria-hidden','true');stage.appendChild(chip);
  var base=document.createElement('div');base.className='tor3-base';stage.appendChild(base);
  var cAyu=document.createElement('span');cAyu.className='tor3-y';cAyu.textContent='arrastra: girar · rueda o pellizco: zoom · botón derecho o dos dedos: mover';base.appendChild(cAyu);
  var ctl=document.createElement('div');ctl.className='tor3-ctl';ctl.setAttribute('role','group');ctl.setAttribute('aria-label','Controles de la vista');cont.appendChild(ctl);
  function bt(txt,lab){var b=document.createElement('button');b.type='button';b.className='tor3-btn';b.textContent=txt;b.setAttribute('aria-label',lab);ctl.appendChild(b);return b;}
  var bMas=bt('Acercar','Acercar la vista (tecla +)'),bMenos=bt('Alejar','Alejar la vista (tecla −)'),bEnc=bt('Encuadrar','Encuadrar el órgano o el sistema elegido (tecla E)'),
      bVista=bt('Vista inicial','Volver a la vista inicial (tecla R)'),bDentro=bt('Ver por dentro','Hacer transparente lo que tapa el órgano elegido'),bPausa=bt('Pausar','Pausar la animación');
  bDentro.setAttribute('aria-pressed','false');bPausa.setAttribute('aria-pressed','false');
  var lblSel=document.createElement('label');lblSel.className='tor3-lbl';lblSel.textContent='Elegir un órgano: ';
  var selOrg=document.createElement('select');selOrg.className='tor3-sel';lblSel.appendChild(selOrg);ctl.appendChild(lblSel);
  var lista=document.createElement('div');lista.className='tor3-lista';lista.setAttribute('role','group');lista.setAttribute('aria-label','Órganos del sistema');cont.appendChild(lista);
  var vivo=document.createElement('p');vivo.className='tor3-vivo';vivo.setAttribute('aria-live','polite');cont.appendChild(vivo);

  var bSis={};
  SIS.forEach(function(s){
    var b=document.createElement('button');b.type='button';b.className='tor3-s';b.setAttribute('aria-pressed','false');b.setAttribute('data-s',s[0]);
    b.innerHTML='<i style="background:'+s[2]+'" aria-hidden="true"></i>'+s[1];bar.appendChild(b);bSis[s[0]]=b;
    b.addEventListener('click',function(){sistema(s[0]);});});
  var bSolo=document.createElement('button');bSolo.type='button';bSolo.className='tor3-s tor3-solo';bSolo.setAttribute('aria-pressed','false');bSolo.textContent='Solo este';bar.appendChild(bSolo);
  bSolo.addEventListener('click',function(){solo(!soloOn);});

  /* ── escena ── */
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,1,700);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luz=new T.DirectionalLight(0xffffff,0.95);luz.position.set(40,80,120);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.4);luz2.position.set(-60,-20,-80);scene.add(luz2);
  var raiz=new T.Group();scene.add(raiz);

  /* ── mallas ── */
  var M=[],porOrg={},cajaOrg={},cajaSis={},cajaPiel=new T.Box3(),tmpC=new T.Color();
  Object.keys(D.partes).forEach(function(k){
    var p=D.partes[k],o=p.o,esPiel=o==='piel',g=geom(p);
    var col=esPiel?'#e9c9b0':(COLP[k]||ORG[o][3]);
    tmpC.set(col);if(p.t)tmpC.offsetHSL(0,0,p.t*0.5);
    var mat=new T.MeshStandardMaterial({color:tmpC.clone(),roughness:esPiel?0.8:0.5,metalness:0,transparent:true,opacity:esPiel?0.1:0.9,
      depthWrite:!esPiel,side:(o==='diafragma')?T.DoubleSide:T.FrontSide,emissive:new T.Color(0x000000),emissiveIntensity:0});
    var m=new T.Mesh(g,mat);m.renderOrder=esPiel?10:(o==='diafragma'?2:1);raiz.add(m);
    var bb=g.boundingBox,ctr=bb.getCenter(new T.Vector3());
    var e={m:m,mat:mat,o:o,k:k,c:ctr,op:mat.opacity,tg:mat.opacity,piel:esPiel};
    M.push(e);
    if(esPiel){cajaPiel.union(bb);return;}
    (porOrg[o]=porOrg[o]||[]).push(e);
    (cajaOrg[o]=cajaOrg[o]||new T.Box3()).union(bb);
    ORG[o][0].forEach(function(s){(cajaSis[s]=cajaSis[s]||new T.Box3()).union(bb);});
  });
  var ids=Object.keys(ORG);
  function porSis(s){return ids.filter(function(i){return ORG[i][0].indexOf(s)>=0;});}

  /* animación suave: la respiración mueve los pulmones y el diafragma; el corazón late */
  var AN={pul:[],dia:[],cor:[]};
  M.forEach(function(e){if(e.o==='pulmon_der'||e.o==='pulmon_izq')AN.pul.push(e);else if(e.o==='diafragma')AN.dia.push(e);else if(e.o==='corazon'&&(e.k.indexOf('ventriculo')===0||e.k.indexOf('auricula')===0))AN.cor.push(e);});

  /* ── estado ── */
  var sis=op.sistema||'todos',soloOn=false,sel=null,pausa=false,auto=true,visible=true,ultimo=0,tseg=0;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir){auto=false;pausa=true;}
  var sucio=150,vista={th:0,ph:1.46,R:170},mira=new T.Vector3(0,0,0),mT=new T.Vector3(0,0,0),RT=170,RI=170,CI=new T.Vector3(),tocado=false,iniciado=false,dentro=false,RMIN=9,RMAX=320;
  var tmp=new T.Vector3(),tmp2=new T.Vector3(),cp=new T.Vector3(),tamC=new T.Vector3(),ctrC=new T.Vector3();

  function encuadre(caja,margen,minR){
    caja.getSize(tamC);caja.getCenter(ctrC);
    var asp=cam.aspect||1,t=Math.tan(cam.fov*Math.PI/360);
    var R=Math.max((tamC.y/2*margen)/t,(tamC.x/2*margen)/(t*asp))+tamC.z*0.5;
    return {R:Math.max(minR||0,R),c:ctrC.clone()};}
  function limR(r){return Math.max(RMIN,Math.min(RMAX,r));}
  function encuadrar(){                                   // opcional: pone la cámara sobre el órgano o el sistema elegido
    var f;
    if(sel&&cajaOrg[sel]){var c=cajaOrg[sel];c.getSize(tamC);f=encuadre(c,1.9,RMIN+4);}
    else if(sis==='todos')f=encuadre(cajaPiel,1.08,60);
    else f=encuadre(cajaSis[sis],1.32,40);
    mT.copy(f.c);RT=limR(f.R);sucio=150;}
  function vistaInicial(){var f=encuadre(cajaPiel,1.08,60);CI.copy(f.c);RI=f.R;mT.copy(CI);RT=RI;vista.th=0;vista.ph=1.46;auto=false;sucio=150;}
  function zoomPor(fac){RT=limR(RT*fac);tocado=true;sucio=150;}
  var Rx=new T.Vector3(),Uy=new T.Vector3();
  function pan(dx,dy){                                    // dx, dy en píxeles de pantalla: la cámara y su punto de giro se desplazan juntos
    var sc=2*vista.R*Math.tan(cam.fov*Math.PI/360)/Math.max(1,stage.clientHeight);
    Rx.setFromMatrixColumn(cam.matrixWorld,0);Uy.setFromMatrixColumn(cam.matrixWorld,1);
    tmp.copy(Rx).multiplyScalar(-dx*sc).addScaledVector(Uy,dy*sc);
    mT.add(tmp);mira.add(tmp);
    mT.x=Math.max(-70,Math.min(70,mT.x));mT.y=Math.max(-80,Math.min(80,mT.y));mT.z=Math.max(-50,Math.min(50,mT.z));mira.copy(mT);
    tocado=true;sucio=150;}

  /* ── opacidades objetivo según sistema, «Solo este» y órgano elegido ── */
  function objetivos(){
    var enCerebro=sel==='hipofisis'||sel==='pineal';
    M.forEach(function(e){
      if(e.piel){e.tg=(sel||dentro)?(dentro||enCerebro?0:0.04):0.1;return;}
      var o=ORG[e.o],act=sis==='todos'||o[0].indexOf(sis)>=0,t;
      if(sis==='todos')t=o[4]||0.94;else t=act?0.95:(soloOn?0:(e.o==='craneo'||e.o==='columna'||e.o==='costillas'||e.o==='pelvis'||e.o==='extremidades'?0.05:0.08));
      if(e.o==='diafragma'&&act&&sis!=='todos'&&!sel)t=0.55;
      if(sel){
        if(e.o===sel)t=1;
        else if(dentro)t=soloOn&&!act?0:0.05;
        else if(enCerebro&&(e.o==='cerebro'||e.o==='craneo'))t=e.o==='craneo'?0.04:0.1;
        else if(sel==='pancreas'&&e.o==='estomago')t=0.15;
        else if(act||!soloOn)t=Math.min(t,0.22);
      }
      e.tg=t;
    });}

  (function(){var o0=document.createElement('option');o0.value='';o0.textContent='Elige un órgano…';selOrg.appendChild(o0);
    SIS.slice(1).forEach(function(s){var g=document.createElement('optgroup');g.label=s[1];
      ids.filter(function(i){return ORG[i][0][0]===s[0];}).forEach(function(i){var o=document.createElement('option');o.value=i;o.textContent=ORG[i][1];g.appendChild(o);});
      if(g.children.length)selOrg.appendChild(g);});})();
  selOrg.setAttribute('aria-label','Elegir un órgano de cualquier sistema');
  selOrg.addEventListener('change',function(){organo(selOrg.value||null);});
  function pintaBotones(){
    SIS.forEach(function(s){var on=s[0]===sis;bSis[s[0]].setAttribute('aria-pressed',on?'true':'false');});
    bSolo.setAttribute('aria-pressed',soloOn?'true':'false');
    bSolo.disabled=sis==='todos';
    var ae=document.activeElement,foco=ae&&lista.contains(ae)?ae.getAttribute('data-o'):null;
    lista.innerHTML='';
    if(sis==='todos'){var s0=document.createElement('span');s0.className='tor3-lista-t';s0.textContent='Elige un sistema para ver la lista de sus órganos.';lista.appendChild(s0);}
    else{
      var t=document.createElement('span');t.className='tor3-lista-t';t.textContent='Órganos:';lista.appendChild(t);
      porSis(sis).forEach(function(i){var b=document.createElement('button');b.type='button';b.className='tor3-o';b.setAttribute('data-o',i);b.setAttribute('aria-pressed',sel===i?'true':'false');b.textContent=ORG[i][1];
        b.addEventListener('click',function(){organo(sel===i?null:i);});lista.appendChild(b);});}
    if(foco){var bf=lista.querySelector('[data-o="'+foco+'"]');if(bf)bf.focus();}
    cEst.textContent=sis==='todos'?'Todos los sistemas':'Sistema '+nombreSis(sis).toLowerCase();
  }
  function textoVivo(){
    if(sel){var o=ORG[sel];vivo.textContent=o[1]+' (sistema '+listaSis(o).toLowerCase()+'): '+o[2];}
    else if(sis==='todos')vivo.textContent=NSIS.todos[3];
    else{var n=porSis(sis).length;vivo.textContent='Sistema '+nombreSis(sis).toLowerCase()+' ('+n+' '+(n===1?'órgano':'órganos')+'): '+NSIS[sis][3]+(soloOn?' Se muestra solo este sistema.':'');}
  }
  /* chip flotante del órgano elegido: se mide una vez y se ancla a su centro */
  var chW=0,chH=0,baseH=40,anc=new T.Vector3();
  /* órganos de a dos: el punto señala uno de los dos lados, no el espacio que queda en medio */
  var PARES={extremidades:1,ureteres:1,nervios:1,paratiroides:1,suprarrenales:1,ovarios:1,testiculos:1,rinones:1};
  function unLado(o,a){
    var cx=a.x,sx=0,sy=0,sz=0,n=0,vs=[];
    porOrg[o].forEach(function(e){var p=e.m.geometry.attributes.position;for(var i=0;i<p.count;i++)if(p.getX(i)>cx){vs.push([p.getX(i),p.getY(i),p.getZ(i)]);sx+=p.getX(i);sy+=p.getY(i);sz+=p.getZ(i);n++;}});
    if(!n)return;sx/=n;sy/=n;sz/=n;var m=1e9,b=vs[0];
    vs.forEach(function(v){var d=(v[0]-sx)*(v[0]-sx)+(v[1]-sy)*(v[1]-sy)+(v[2]-sz)*(v[2]-sz);if(d<m){m=d;b=v;}});
    a.set(b[0],b[1],b[2]);
  }
  function pintaChip(){
    if(!sel){chip.hidden=true;dot.hidden=true;return;}
    var o=ORG[sel];
    chip.innerHTML='<b>'+o[1]+'</b><small>'+listaSis(o)+'</small><span>'+o[2]+'</span>';
    chip.hidden=false;dot.hidden=false;chip.style.visibility='hidden';chip.style.transform='translate(0,0)';
    chW=chip.offsetWidth;chH=chip.offsetHeight;baseH=base.offsetHeight+10;chip.style.visibility='';
    cajaOrg[sel].getCenter(anc);
    if(PARES[sel])unLado(sel,anc);
    ubica();
  }
  function aplica(){sucio=150;objetivos();pintaBotones();textoVivo();pintaChip();selOrg.value=sel||'';bDentro.setAttribute('aria-pressed',dentro?'true':'false');
    if(op.alCambiar)op.alCambiar(sis,sel,soloOn);}
  function sistema(s){
    if(!NSIS[s])return;sis=s;if(s==='todos')soloOn=false;
    if(sel&&s!=='todos'&&ORG[sel][0].indexOf(s)<0)sel=null;
    aplica();}
  function solo(b){soloOn=!!b&&sis!=='todos';aplica();}
  function organo(id){
    if(id&&!ORG[id])return;
    sel=id||null;
    if(sel&&sis!=='todos'&&ORG[sel][0].indexOf(sis)<0)sis=ORG[sel][0][0];
    aplica();}

  if(reducir)bPausa.hidden=true;
  function pintaPausa(){bPausa.textContent=pausa?'Animar':'Pausar';bPausa.setAttribute('aria-pressed',pausa?'true':'false');bPausa.setAttribute('aria-label',pausa?'Reanudar la animación':'Pausar la animación');}
  bPausa.addEventListener('click',function(){sucio=150;pausa=!pausa;if(!pausa&&!reducir)auto=true;pintaPausa();});pintaPausa();
  bMas.addEventListener('click',function(){zoomPor(0.8);});bMenos.addEventListener('click',function(){zoomPor(1.25);});
  bEnc.addEventListener('click',function(){encuadrar();});
  bVista.addEventListener('click',function(){vistaInicial();tocado=false;});
  bDentro.addEventListener('click',function(){dentro=!dentro;aplica();});

  /* ── entrada: un dedo o botón izquierdo gira; rueda y pellizco acercan; botón derecho, Mayús o dos dedos desplazan ── */
  var arr=null,tactil=false,movido=0,modo='rot',ray=new T.Raycaster(),pt=new T.Vector2(),g2=null;
  cv.addEventListener('contextmenu',function(e){e.preventDefault();});
  cv.addEventListener('pointerdown',function(e){sucio=150;if(g2)return;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);tactil=e.pointerType==='touch';
    modo=(!tactil&&(e.button===2||e.shiftKey))?'pan':'rot';
    arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph,px:e.clientX,py:e.clientY};movido=0;auto=false;tocado=true;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr||g2)return;sucio=150;
    var dx=e.clientX-arr.x,dy=e.clientY-arr.y;movido=Math.max(movido,Math.abs(dx)+Math.abs(dy));
    if(modo==='pan'){pan(e.clientX-arr.px,e.clientY-arr.py);arr.px=e.clientX;arr.py=e.clientY;return;}
    vista.th=arr.th-dx*0.011;if(!tactil)vista.ph=Math.max(0.55,Math.min(2.5,arr.ph-dy*0.011));});
  cv.addEventListener('pointerup',function(e){
    if(!arr)return;var click=movido<7&&modo==='rot';arr=null;
    if(!click||g2)return;
    var r=cv.getBoundingClientRect();pt.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    elegirEn(pt);});
  cv.addEventListener('pointercancel',function(){arr=null;});
  cv.addEventListener('wheel',function(e){e.preventDefault();zoomPor(Math.exp(Math.max(-120,Math.min(120,e.deltaY))*0.0016));},{passive:false});
  /* dos dedos: pellizcar acerca o aleja y arrastrar desplaza; se maneja aquí para no mover la página */
  function dist2(t){var a=t[0],b=t[1];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1;}
  cv.addEventListener('touchstart',function(e){if(e.touches.length>=2){arr=null;g2={d:dist2(e.touches),cx:(e.touches[0].clientX+e.touches[1].clientX)/2,cy:(e.touches[0].clientY+e.touches[1].clientY)/2};e.preventDefault();}},{passive:false});
  cv.addEventListener('touchmove',function(e){if(!g2||e.touches.length<2)return;e.preventDefault();
    var d=dist2(e.touches),cx=(e.touches[0].clientX+e.touches[1].clientX)/2,cy=(e.touches[0].clientY+e.touches[1].clientY)/2;
    zoomPor(g2.d/d);pan(cx-g2.cx,cy-g2.cy);g2.d=d;g2.cx=cx;g2.cy=cy;auto=false;cAyu.hidden=true;},{passive:false});
  function finToque(e){if(g2&&e.touches.length<2){g2=null;arr=null;}}
  cv.addEventListener('touchend',finToque);cv.addEventListener('touchcancel',finToque);
  /* elegir: gana el órgano visible más cercano a la cámara; los muy atenuados se tocan si no hay otro, y lo que está dentro de otro (cerebro) se alcanza igual */
  function elegirEn(p){
    ray.setFromCamera(p,cam);var h=ray.intersectObjects(malla,false),el=null,i,e1,t1=null,t2=null,t3=null,t4=null;
    for(i=0;i<h.length;i++){e1=M[mallaIdx(h[i].object)];if(e1.op<0.05)continue;
      var baja=!!BAJA[e1.o]&&!(sis!=='todos'&&ORG[e1.o][0].indexOf(sis)>=0),fuerte=e1.op>=0.28;
      if(fuerte&&!baja){t1=e1.o;break;}
      if(fuerte&&!t2)t2=e1.o;else if(!fuerte&&!baja&&!t3)t3=e1.o;else if(!fuerte&&baja&&!t4)t4=e1.o;}
    el=t1||t2||t3||t4;
    organo(el&&el===sel?null:el);}
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();cont.hidden=true;if(op.alFallar)op.alFallar();});
  function mallaIdx(m){for(var i=0;i<M.length;i++)if(M[i].m===m)return i;return 0;}
  var malla=M.filter(function(e){return !e.piel&&e.m;}).map(function(e){return e.m;});
  cv.addEventListener('keydown',function(e){var k=e.key;sucio=150;
    if(e.shiftKey&&k.indexOf('Arrow')===0){pan(k==='ArrowLeft'?-30:k==='ArrowRight'?30:0,k==='ArrowUp'?-30:k==='ArrowDown'?30:0);}
    else if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.55,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.5,vista.ph+0.15);
    else if(k==='+'||k==='=')zoomPor(0.8);
    else if(k==='-'||k==='_')zoomPor(1.25);
    else if(k>='0'&&k<='9'){sistema(SIS[+k][0]);}
    else if(k==='['||k===']'){var l=sis==='todos'?ids:porSis(sis),j=l.indexOf(sel);j=k===']'?(j+1)%l.length:(j<=0?l.length-1:j-1);organo(l[j]);}
    else if(k==='s'||k==='S'){if(sis!=='todos')solo(!soloOn);}
    else if(k==='p'||k==='P'){pausa=!pausa;pintaPausa();}
    else if(k==='e'||k==='E')encuadrar();
    else if(k==='Escape'){if(sel)organo(null);else return;}
    else if(k==='r'||k==='R'){vistaInicial();tocado=false;}
    else return;
    e.preventDefault();auto=false;});

  function tamano(){var W=stage.clientWidth,H=stage.clientHeight;if(!W||!H)return false;var dpr=Math.min(window.matchMedia&&matchMedia('(pointer:coarse)').matches?1.5:2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=150;if(!tocado){var f0=encuadre(cajaPiel,1.08,60);CI.copy(f0.c);RI=f0.R;if(!iniciado){vista.R=RI;mira.copy(CI);iniciado=true;}mT.copy(CI);RT=RI;}baseH=base.offsetHeight+10;}
    return true;}
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(mira.x+vista.R*s*Math.sin(vista.th),mira.y+vista.R*Math.cos(vista.ph),mira.z+vista.R*s*Math.cos(vista.th));cam.lookAt(mira);}

  function ubica(){
    if(!sel)return;
    var Wc=stage.clientWidth,Hc=stage.clientHeight;
    cp.copy(anc).project(cam);var ax=(cp.x*0.5+0.5)*Wc,ay=(-cp.y*0.5+0.5)*Hc;
    var x=Math.max(8,Math.min(Wc-chW-8,ax-chW/2)),y=ay-chH-16;
    if(y<46)y=ay+16;
    y=Math.max(46,Math.min(Hc-chH-baseH,y));
    chip.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';
    dot.style.transform='translate('+Math.round(ax-6)+'px,'+Math.round(ay-6)+'px)';
  }
  function escala(e,sx,sy,sz){e.m.scale.set(sx,sy,sz);e.m.position.set(e.c.x*(1-sx),e.c.y*(1-sy),e.c.z*(1-sz));}
  var i0,e0;
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;
    if(pausa&&sucio<=0)return;
    if(sucio>0)sucio--;
    if(!pausa)tseg+=dt;
    var k=1-Math.pow(0.002,dt);
    /* opacidad y brillo */
    var pul=0.5+0.5*Math.sin(tseg*2.4),sub=0.45+0.2*Math.sin(tseg*5);
    for(i0=0;i0<M.length;i0++){e0=M[i0];
      if(Math.abs(e0.tg-e0.op)>0.004){e0.op+=(e0.tg-e0.op)*k;e0.mat.opacity=e0.op;e0.m.visible=e0.op>0.012;e0.mat.depthWrite=!e0.piel&&e0.op>0.6;}
      if(sel){if(e0.o===sel){e0.mat.emissive.copy(e0.mat.color);e0.mat.emissiveIntensity=reducir?0.5:sub*(pausa?0.8:1);}else if(e0.mat.emissiveIntensity!==0)e0.mat.emissiveIntensity=0;}
      else if(e0.mat.emissiveIntensity!==0)e0.mat.emissiveIntensity=0;}
    /* respiración y latido */
    if(!reducir){
      var b=0.5-0.5*Math.cos(tseg*2*Math.PI/4.2);
      for(i0=0;i0<AN.pul.length;i0++)escala(AN.pul[i0],1+0.025*b,1+0.04*b,1+0.025*b);
      for(i0=0;i0<AN.dia.length;i0++)AN.dia[i0].m.position.set(0,-1.4*b,0);
      var u=(tseg*1.2)%1,l=u<0.3?Math.sin(Math.PI*u/0.3):0,s=1+0.04*l;
      for(i0=0;i0<AN.cor.length;i0++){e0=AN.cor[i0];e0.m.scale.setScalar(s);e0.m.position.copy(e0.c).multiplyScalar(1-s);}
    }
    /* cámara */
    if(auto&&!pausa&&!reducir)vista.th=0.5*Math.sin(tseg*0.3);
    mira.lerp(mT,k);vista.R+=(RT-vista.R)*k;posCam();
    ubica();
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);

  /* el botón de pantalla completa (lo pone bio.js al principio del recuadro) pasa al escenario */
  function moverBoton(){var bp=cont.querySelector(':scope>.btn-pantalla');if(bp)stage.appendChild(bp);}
  moverBoton();setTimeout(moverBoton,0);
  sistema(sis);vistaInicial();vista.R=RT;mira.copy(mT);posCam();requestAnimationFrame(marco);
  return {sistema:sistema,organo:organo,solo:solo,el:cont,actual:function(){return {sistema:sis,organo:sel,solo:soloOn};}};
}

if(!document.getElementById('tor3-css')){
  var st=document.createElement('style');st.id='tor3-css';
  st.textContent=
  '.tor3{position:relative;width:100%;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%);display:flex;flex-direction:column;color:#e8fff6}'+
  '.tor3-bar{display:flex;flex-wrap:wrap;gap:6px;padding:10px 10px 8px}'+
  '.tor3-s{display:inline-flex;align-items:center;gap:6px;font:700 12px Outfit,system-ui,sans-serif;min-height:36px;padding:3px 11px;border-radius:999px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;cursor:pointer}'+
  '.tor3-s i{display:inline-block;width:11px;height:11px;border-radius:50%;border:1.5px solid #fff;flex:none}'+
  '.tor3-s[aria-pressed=true]{background:#e8fff6;color:#0f2f27;border-color:#fff;box-shadow:0 0 0 2px #5bd1a8}'+
  '.tor3-s:disabled{opacity:.6;cursor:default}.tor3-s[aria-pressed=true] i{border-color:#0f2f27}.tor3 .btn-pantalla .gira-aviso{display:none}.tor3.en-pantalla .tor3-est{top:56px}.tor3.en-pantalla .tor3-bar{flex-wrap:nowrap;overflow-x:auto}.tor3-s{flex:none}.tor3-solo{border-style:dashed}'+
  '.tor3-s:focus-visible,.tor3-btn:focus-visible,.tor3-o:focus-visible,.tor3 .btn-pantalla:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
  '.tor3-stage{position:relative;width:100%;height:min(66vh,540px);min-height:340px;touch-action:pan-y}'+
  '.tor3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.tor3-cv:active{cursor:grabbing}.tor3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.tor3-chip{position:absolute;font:700 12px Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;line-height:1.25;z-index:2}'+
  '.tor3-est{left:10px;top:10px;max-width:calc(100% - 200px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.tor3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.tor3-base{position:absolute;left:10px;right:10px;bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;z-index:2;pointer-events:none}'+
  '.tor3-btn{pointer-events:auto;font:700 12px Outfit,system-ui,sans-serif;min-height:34px;padding:3px 12px;border-radius:9px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;cursor:pointer}'+
  '.tor3-y{color:#a9d8c6;font:600 12px Outfit,system-ui,sans-serif}'+
  '.tor3-org{position:absolute;left:0;top:0;z-index:2;pointer-events:none;max-width:min(300px,calc(100% - 16px));width:max-content;padding:6px 10px;border-radius:10px;background:rgba(10,32,26,.92);color:#fff;border:2px solid #fff;font:700 13px Outfit,system-ui,sans-serif;line-height:1.25}'+
  '.tor3-org b{display:block;font-size:13px}.tor3-org small{display:block;font-weight:600;font-size:11px;color:#a9d8c6}.tor3-org span{display:block;font-weight:500;font-size:12px;color:#e8fff6;margin-top:2px}'+
  '.tor3-dot{position:absolute;left:0;top:0;width:12px;height:12px;border-radius:50%;background:#ffd45c;border:2px solid #0f172a;box-shadow:0 0 0 2px #fff;pointer-events:none;z-index:2}'+
  '.tor3-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px 0}.tor3-lbl{font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;display:inline-flex;align-items:center;gap:6px}'+
  '.tor3-sel{min-height:36px;border-radius:9px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;font:600 12px Outfit,system-ui,sans-serif;max-width:220px;padding:2px 6px}'+
  '.tor3-btn[aria-pressed=true]{background:#e8fff6;color:#0f2f27}.tor3-btn{flex:none}'+
  '.tor3.en-pantalla .tor3-ctl{flex-wrap:nowrap;overflow-x:auto}'+
  '.tor3-lista{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px 2px}'+
  '.tor3-lista-t{font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5}'+
  '.tor3-o{font:700 12px Outfit,system-ui,sans-serif;min-height:34px;padding:3px 10px;border-radius:9px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;cursor:pointer}'+
  '.tor3-o[aria-pressed=true]{background:#ffd45c;color:#0f172a;border-color:#fff}'+
  '.tor3-vivo{margin:0;padding:6px 12px 10px;font:600 13px Outfit,system-ui,sans-serif;color:#e8fff6;min-height:2.6em}'+
  '.tor3.con-pantalla.en-pantalla{height:100%;border-radius:0;border:0;box-shadow:none;padding:0;display:flex;flex-direction:column;overflow:auto;background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.tor3.en-pantalla .tor3-stage{flex:1;height:auto;min-height:0}'+
  '@media(max-width:520px){.tor3-stage{height:min(52vh,360px);min-height:0}.tor3-y{display:none}.tor3-est{max-width:calc(100% - 175px)}}'+
  '@media (orientation:landscape) and (max-height:500px){.tor3-y{display:none}.tor3-bar{flex-wrap:nowrap;overflow-x:auto;padding:6px 8px}.tor3-s{min-height:32px}.tor3-lista{display:none}.tor3-ctl{flex-wrap:nowrap;overflow-x:auto;padding:4px 8px 0}.tor3-stage{min-height:0;height:min(66vh,540px)}.tor3-vivo{min-height:0;padding:4px 10px 6px}}'+
  '@media (prefers-reduced-motion:reduce){.tor3-s,.tor3-o{transition:none}}';
  document.head.appendChild(st);
}

window.TORSO3D={montar:montar};
})();
