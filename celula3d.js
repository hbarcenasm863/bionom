/* BioNom · Célula en 3D (cortada para ver adentro), con organelos modelados en Blender.
   Requiere three.min.js (r149) y celula3d-datos.js (generado por herramientas/blender/organelos.py).
   Uso:  var v = CEL3D.montar(elemento, {tipo:'animal', alTocar:function(id){…}});
         v.setTipo('vegetal') · v.seleccionar(id) · v.aislar(id) · v.volver() · v.etiquetas(true) · v.tieneModelo(id)
   - Arrastrar gira (en el celular, solo de lado, para no bloquear el desplazamiento de la página); pellizco o Ctrl+rueda acerca.
   - Tocar un organelo lo resalta y la cámara se acerca; «Ver por dentro» lo muestra solo, cortado, con la lista de sus partes.
   Las proporciones imitan las ilustraciones de los libros de texto: no están a escala real. */
(function(){
var T=window.THREE,D=window.CEL3D_DATOS;
if(!T||!D){window.CEL3D=null;return;}

/* ── geometrías (se decodifican una sola vez) ── */
var CACHE={};
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function geo(id,i){
  var k=id+'#'+i;if(CACHE[k])return CACHE[k];
  var p=D[id].partes[i],pos=new Int16Array(b64(p.p)),idx=new Uint16Array(b64(p.i)),f=new Float32Array(pos.length);
  for(var j=0;j<pos.length;j++)f[j]=pos[j]/20000;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();
  return (CACHE[k]=g);
}
/* nombre de parte → id del organelo de la ficha (para que tocar el nucléolo muestre «Nucléolo») */
var PARTE_ID={'Nucléolo':'nucleolo','Poros nucleares':'nucleo','Ribosomas':'ribosoma','Subunidad mayor':'ribosoma','Subunidad menor':'ribosoma'};
var MODELO={mitocondria:'mitocondria',nucleo:'nucleo',nucleolo:'nucleo',rer:'rer',rel:'rel',golgi:'golgi',lisosoma:'lisosoma',centriolo:'centriolo',vacuola:'vacuola',cloroplasto:'cloroplasto',
  ribosoma:'ribosoma',membrana:'membrana',pared:'pared',nucleoide:'nucleoide',plasmido:'plasmido',flagelo:'flagelo',pili:'pili'};

/* ── una malla por parte; los materiales son únicos para poder resaltarlos ── */
function material(p,corte){
  var tr=p.a<1;
  var m=new T.MeshStandardMaterial({color:p.c,roughness:p.r,metalness:0.02,transparent:tr,opacity:p.a,side:tr?T.DoubleSide:T.FrontSide,depthWrite:!tr,
    emissive:new T.Color(p.c),emissiveIntensity:p.e||0});
  m.userData.base=p.e||0;m.userData.a=p.a;
  if(corte){m.clippingPlanes=corte;m.clipIntersection=true;}
  return m;
}
function grupoOrg(id,opts){
  opts=opts||{};var g=new T.Group(),d=D[MODELO[id]||id];if(!d)return g;
  d.partes.forEach(function(p,i){
    var me=new T.Mesh(geo(MODELO[id]||id,i),material(p,opts.corte&&p.k?opts.corte:null));
    me.userData={org:PARTE_ID[p.n]||id,modelo:MODELO[id]||id,parte:p.n,k:p.k};
    me.renderOrder=p.a<1?3:1;g.add(me);
  });
  g.userData={org:id};return g;
}

/* ── planos del corte (se quita el octante x>0, y>0, z>0) ── */
function planosCorte(largo){var a=[new T.Plane(new T.Vector3(0,-1,0),0),new T.Plane(new T.Vector3(0,0,-1),0)];if(!largo)a.unshift(new T.Plane(new T.Vector3(-1,0,0),0));return a;}
var ALARGADOS={mitocondria:1,cloroplasto:1};

/* ── escenas: [id, posición, tamaño (extensión máxima), rotación] ── */
function r(a){return a*Math.PI/180;}
var CEL={
 animal:{
  cuerpo:{tipo:'elipsoide',r:[3.5,2.55,2.7]},
  colores:{mem:'#e98e7a',cit:'#fde6df'},
  org:[
   ['nucleo',[-0.9,0.3,0.0],2.1,[0,0,0]],
   ['rer',[1.2,-0.7,0.9],1.8,[r(-90),0,r(-35)]],
   ['rer',[-2.0,-0.9,-1.2],1.3,[r(-80),r(20),r(40)]],
   ['rel',[-0.4,-1.5,0.9],1.6,[0,r(30),0]],
   ['golgi',[2.1,0.9,0.4],1.5,[r(-100),0,r(20)]],
   ['mitocondria',[0.9,0.6,-1.4],1.15,[0,r(25),r(15)]],
   ['mitocondria',[-2.4,-0.8,1.0],1.05,[r(30),r(-40),0]],
   ['mitocondria',[0.7,1.55,0.6],1.0,[0,r(-30),r(-25)]],
   ['mitocondria',[-1.4,1.45,-1.2],1.0,[r(20),r(60),0]],
   ['lisosoma',[2.6,-0.5,-0.6],0.55,[0,0,0]],
   ['lisosoma',[-2.6,0.8,0.5],0.5,[0,0,0]],
   ['lisosoma',[0.4,-1.7,-0.9],0.5,[0,0,0]],
   ['centriolo',[-0.3,-1.0,1.7],0.6,[r(20),r(30),0]],
   ['vacuola',[2.3,-1.3,1.2],0.65,[0,0,0]],
   ['vacuola',[-1.7,1.6,0.9],0.6,[0,0,0]]
  ],
  ribos:40,ribosR:[2.9,2.0,2.2]
 },
 vegetal:{
  cuerpo:{tipo:'caja',r:[3.7,2.45,2.7]},
  pared:true,
  colores:{mem:'#e0a96d',cit:'#f1f8e6',par:'#d9b98a'},
  org:[
   ['vacuola',[-0.5,0,0],1,[0,0,0],[4.8,3.3,3.9]],
   ['nucleo',[2.7,0.8,0.6],1.3,[0,0,0]],
   ['rer',[2.8,-0.7,0.1],1.1,[r(-90),0,r(-30)]],
   ['golgi',[2.4,1.7,-0.9],1.0,[r(-100),0,r(30)]],
   ['rel',[-0.2,-2.0,1.5],1.1,[0,r(30),0]],
   ['cloroplasto',[-2.9,0.9,1.0],1.2,[0,r(20),r(40)]],
   ['cloroplasto',[-3.0,-0.9,-0.6],1.2,[r(30),0,r(-30)]],
   ['cloroplasto',[-1.4,1.95,0.6],1.2,[0,r(-35),r(10)]],
   ['cloroplasto',[0.8,-1.95,0.9],1.2,[r(10),r(50),0]],
   ['cloroplasto',[-1.0,-1.95,-1.3],1.2,[0,r(20),r(-20)]],
   ['cloroplasto',[0.3,1.95,-1.6],1.2,[r(-20),0,r(30)]],
   ['mitocondria',[1.6,-1.8,1.4],0.8,[0,r(30),r(20)]],
   ['mitocondria',[2.8,-1.4,-1.0],0.75,[r(30),0,r(-20)]]
  ],
  ribos:30,ribosR:[3.3,2.0,2.3]
 },
 procariota:{
  cuerpo:{tipo:'capsula',largo:4.0,rad:1.45},
  colores:{mem:'#e07a5f',cit:'#fbf0e0',par:'#9a7b4a',cap:'#d9c49a'},
  org:[
   ['nucleoide',[0.2,0.05,0.15],1.9,[0,r(25),0]],
   ['plasmido',[-1.35,0.5,0.35],0.9,[r(30),0,0]]
  ],
  ribos:40,ribosR:[2.4,0.95,0.95],
  flagelo:[[3.8,0.0,0.0],2.6],
  pili:true
 }
};

function montar(el,op){
  op=op||{};
  var cont=document.createElement('div');cont.className='c3';el.appendChild(cont);
  var cv=document.createElement('canvas');cv.className='c3-cv';cv.setAttribute('role','img');
  cv.setAttribute('aria-label','Modelo tridimensional de una célula cortada para ver su interior. Arrastra o usa las flechas para girar, más y menos para acercar; elige un organelo en la lista.');cv.tabIndex=0;cont.appendChild(cv);
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});
  rend.localClippingEnabled=true;rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1.5,0.1,100);
  scene.add(new T.HemisphereLight(0xffffff,0x8aa0b4,0.95));
  var dl=new T.DirectionalLight(0xffffff,0.9);dl.position.set(4,6,7);scene.add(dl);
  var dl2=new T.DirectionalLight(0xbfd8ff,0.35);dl2.position.set(-5,-2,-4);scene.add(dl2);

  var estado={tipo:op.tipo||'animal',modo:'celula',sel:null,corte:true,auto:true,etq:false,aisl:null,parte:null};
  var vista={th:0.75,ph:1.18,R:12,tx:0,ty:0,tz:0},meta=null,sucio=true,visible=true,interac=false,ultimo=0;
  var raiz=new T.Group();scene.add(raiz);
  var pick=[],orgs={},etiquetas=[],planos=planosCorte(),instRib=null;

  /* ── barra, lista de partes, rótulos y título ── */
  var barra=document.createElement('div');barra.className='c3-bar';cont.appendChild(barra);
  function bt(txt,tit,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.title=tit;b.setAttribute('aria-label',tit);b.addEventListener('click',fn);barra.appendChild(b);return b;}
  var bCorte=bt('✂ Corte','Mostrar u ocultar el corte para ver adentro',function(){estado.corte=!estado.corte;aplicarCorte();sync();});
  var bAuto=bt('⟳ Girar','Giro automático',function(){estado.auto=!estado.auto;sync();});
  bt('＋','Acercar',function(){vista.R=Math.max(2.5,vista.R/1.2);sucio=true;});
  bt('－','Alejar',function(){vista.R=Math.min(26,vista.R*1.2);sucio=true;});
  bt('⌂','Restablecer la vista',function(){volver();});
  var sel=document.createElement('select');sel.className='c3-sel';sel.setAttribute('aria-label','Elegir organelo (alternativa al toque)');barra.appendChild(sel);
  sel.addEventListener('change',function(){if(!sel.value||estado.modo!=='celula')return;seleccionar(sel.value);if(op.alTocar)op.alTocar(sel.value);});
  function llenarSel(){sel.innerHTML='<option value="">Elegir organelo…</option>';Object.keys(orgs).concat(['membrana','citoplasma']).concat(estado.tipo!=='animal'?['pared']:[]).concat(estado.tipo==='procariota'?['capsula']:[]).forEach(function(id){var o=document.createElement('option');o.value=id;o.textContent=nombre(id);sel.appendChild(o);});}
  var tl=document.createElement('input');tl.type='range';tl.min=25;tl.max=290;tl.value=Math.round(vista.ph*100);tl.className='c3-tilt';tl.setAttribute('aria-label','Inclinación vertical (en pantallas táctiles)');tl.addEventListener('input',function(){vista.ph=tl.value/100;sucio=true;});barra.appendChild(tl);
  var bAisl=bt('🔍 Ver por dentro','Ver el organelo elegido solo, cortado, con sus partes',function(){if(estado.sel&&MODELO[estado.sel])aislar(estado.sel);});
  var bVolver=bt('← Volver a la célula','Volver a la célula completa',function(){volver();});
  var partes=document.createElement('div');partes.className='c3-partes';partes.hidden=true;cont.appendChild(partes);
  var tip=document.createElement('div');tip.className='c3-tip';tip.hidden=true;cont.appendChild(tip);
  var pie=document.createElement('div');pie.className='c3-pie';cont.appendChild(pie);
  function sync(){
    bCorte.classList.toggle('on',estado.corte);bAuto.classList.toggle('on',estado.auto);
    bAisl.hidden=estado.modo!=='celula'||!estado.sel||!MODELO[estado.sel]||(estado.sel==='pared'&&estado.tipo==='procariota');
    bVolver.hidden=estado.modo==='celula';
    bCorte.hidden=estado.modo!=='celula'&&!aisladoTieneCorte();sel.hidden=estado.modo!=='celula';if(estado.sel&&sel.value!==estado.sel&&estado.modo==='celula')sel.value=estado.sel;
    if(estado.modo==='celula'){pie.hidden=false;pie.textContent='Arrastra para girar · toca un organelo para ver qué es · el corte deja ver adentro';}
    sucio=true;
  }
  function aisladoTieneCorte(){return estado.modo==='organelo'&&D[MODELO[estado.aisl]]&&D[MODELO[estado.aisl]].partes.some(function(p){return p.k;});}

  /* ── construir la célula ── */
  function limpiar(){
    while(raiz.children.length){var o=raiz.children[0];raiz.remove(o);
      o.traverse(function(x){if(x.material){(Array.isArray(x.material)?x.material:[x.material]).forEach(function(m){m.dispose();});}});}
    pick=[];orgs={};etiquetas.forEach(function(e){e.el.remove();});etiquetas=[];instRib=null;
  }
  function cuerpoGeo(c){
    if(c.tipo==='capsula')return new T.CapsuleGeometry(c.rad,c.largo,10,40);
    var g=new T.SphereGeometry(1,64,40);
    if(c.tipo==='caja'){ // caja de esquinas redondeadas: mezcla entre cubo y esfera
      var p=g.attributes.position,v=new T.Vector3();
      for(var i=0;i<p.count;i++){v.fromBufferAttribute(p,i);var m=Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z)),s=0.55;
        var ln=v.length();v.multiplyScalar((1-s)+s*(ln/m));p.setXYZ(i,v.x,v.y,v.z);}
      g.computeVertexNormals();
    }
    return g;
  }
  function capa(c,color,alfa,lado,esc,id,orden){
    var g=cuerpoGeo(c),m=new T.MeshStandardMaterial({color:color,roughness:0.5,transparent:true,opacity:alfa,side:lado,depthWrite:false,clippingPlanes:planos,clipIntersection:true});
    m.userData.base=0;m.userData.a=alfa;
    var me=new T.Mesh(g,m);if(c.tipo==='capsula'){me.rotation.z=Math.PI/2;me.scale.set(esc,esc,esc);}else me.scale.set(c.r[0]*esc,c.r[1]*esc,c.r[2]*esc);
    me.userData={org:id,cascara:true};me.renderOrder=orden;raiz.add(me);pick.push(me);return me;
  }
  function construir(){
    limpiar();var c=CEL[estado.tipo];meta=c;
    var col=c.colores,cu=c.cuerpo;
    if(c.pared)capa(cu,col.par,0.30,T.DoubleSide,1.0,'pared',5);
    if(estado.tipo==='procariota'){capa(cu,col.cap,0.14,T.DoubleSide,1.22,'capsula',6);capa(cu,col.par,0.32,T.DoubleSide,1.0,'pared',5);}
    capa(cu,col.mem,estado.tipo==='procariota'?0.34:0.30,T.DoubleSide,estado.tipo==='vegetal'?0.965:estado.tipo==='procariota'?0.9:1.0,'membrana',4);
    capa(cu,col.cit,0.42,T.BackSide,estado.tipo==='vegetal'?0.94:estado.tipo==='procariota'?0.86:0.975,'citoplasma',2);
    c.org.forEach(function(o){
      var g=grupoOrg(o[0],{});var e=D[MODELO[o[0]]].ext;
      if(o[4])g.scale.set(o[4][0],o[4][1],o[4][2]);else g.scale.setScalar(o[2]);g.position.set(o[1][0],o[1][1],o[1][2]);g.rotation.set(o[3][0],o[3][1],o[3][2]);
      g.traverse(function(x){if(x.isMesh)pick.push(x);});raiz.add(g);
      (orgs[o[0]]=orgs[o[0]]||[]).push(g);
    });
    // ribosomas sueltos (instancias de las dos subunidades)
    var rr=new T.Group(),sub=[1,2].map(function(i){return D.ribosoma.partes[i];});
    var rn=c.ribos,R=c.ribosR,rnd=mulberry(7),i,mats=[];
    var pos=[];
    for(i=0;i<rn;i++){
      var p;for(var t=0;t<30;t++){p=[(rnd()*2-1)*R[0],(rnd()*2-1)*R[1],(rnd()*2-1)*R[2]];
        if(estado.tipo==='procariota'){if(Math.abs(p[0])<2.6&&Math.hypot(p[1],p[2])<R[1]){break;}}
        else if(dentroElipse(p,R)&&!dentroDeOrg(p))break;}
      pos.push(p);
    }
    [1,2].forEach(function(idx){
      var ms=material(D.ribosoma.partes[idx],null),im=new T.InstancedMesh(geo('ribosoma',idx),ms,pos.length),m4=new T.Matrix4(),q=new T.Quaternion(),e2=new T.Euler();
      pos.forEach(function(p,k){e2.set(rnd()*6.28,rnd()*6.28,rnd()*6.28);q.setFromEuler(e2);m4.compose(new T.Vector3(p[0],p[1],p[2]),q,new T.Vector3(.3,.3,.3));im.setMatrixAt(k,m4);});
      im.userData={org:'ribosoma',inst:true};im.renderOrder=1;rr.add(im);pick.push(im);
    });
    rr.userData={org:'ribosoma'};raiz.add(rr);(orgs.ribosoma=[rr]);
    if(c.flagelo){var f=grupoOrg('flagelo');f.scale.setScalar(c.flagelo[1]);f.position.set(c.flagelo[0][0],0,0);
      f.traverse(function(x){if(x.isMesh)pick.push(x);});raiz.add(f);orgs.flagelo=[f];}
    if(c.pili){var pr=mulberry(3),pl=[];
      for(i=0;i<16;i++){var a=pr()*6.28,xx=(pr()*2-1)*1.5,g2=grupoOrg('pili');g2.scale.setScalar(0.9);
        g2.position.set(xx,1.42*Math.cos(a),1.42*Math.sin(a));g2.rotation.set(0,0,0);g2.lookAt(new T.Vector3(xx,3*Math.cos(a),3*Math.sin(a)));g2.rotateY(-Math.PI/2);
        g2.traverse(function(x){if(x.isMesh)pick.push(x);});raiz.add(g2);pl.push(g2);}
      orgs.pili=pl;}
    // rótulos HTML
    Object.keys(orgs).forEach(function(id){if(id==='ribosoma')return;
      var d=document.createElement('span');d.className='c3-etq';d.textContent=nombre(id);d.hidden=!estado.etq;cont.appendChild(d);etiquetas.push({el:d,g:orgs[id][0],id:id});});
    aplicarCorte();llenarSel();
    vista.tx=vista.ty=vista.tz=0;vista.R=Rbase();vista.th=0.75;vista.ph=1.18;
    if(estado.tipo==='procariota'){vista.th=0.55;}
    sucio=true;
  }
  function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function dentroElipse(p,R){return p[0]*p[0]/(R[0]*R[0])+p[1]*p[1]/(R[1]*R[1])+p[2]*p[2]/(R[2]*R[2])<1;}
  function dentroDeOrg(p){return meta.org.some(function(o){var dx=p[0]-o[1][0],dy=p[1]-o[1][1],dz=p[2]-o[1][2];return Math.sqrt(dx*dx+dy*dy+dz*dz)<o[2]*0.62;});}
  function nombre(id){return (op.nombres&&op.nombres[id])||id;}
  function aplicarCorte(){
    var on=estado.corte;
    raiz.traverse(function(x){if(x.isMesh&&x.userData.cascara)x.material.clippingPlanes=on?planos:null;});
    sucio=true;
  }

  /* ── resaltado ── */
  function resaltar(id,parte){
    raiz.traverse(function(x){if(!x.isMesh&&!x.isInstancedMesh)return;var u=x.userData,m=x.material;if(!m||!m.emissive)return;
      var grupo=u.org||(x.parent&&x.parent.userData&&x.parent.userData.org);
      var on=id&&grupo===id&&(!parte||u.parte===parte);
      m.emissiveIntensity=on?0.35:(m.userData.base||0);
      if(id&&u.cascara)m.opacity=m.userData.a*(grupo===id?1.6:1);else if(u.cascara)m.opacity=m.userData.a;
    });
    sucio=true;
  }

  /* ── selección y cámara ── */
  function Rbase(){var a=Math.max(0.3,cont.clientWidth/Math.max(1,cont.clientHeight)),b=estado.tipo==='vegetal'?10.2:estado.tipo==='procariota'?10.4:9.8;return b*Math.max(1,1.55/a);}
  var objetivo=null;
  function irA(x,y,z,R){objetivo={x:x,y:y,z:z,R:R};}
  function seleccionar(id,sinCamara){
    estado.sel=id;resaltar(id);
    if(!sinCamara&&estado.modo==='celula'){
      var g=orgs[id]&&orgs[id][0];
      if(g){var p=g.position;irA(p.x,p.y,p.z,Math.max(4.2,g.scale.x*2.6+2.2));}
      else irA(0,0,0,Rbase());
    }
    sync();
  }
  function aislar(id){
    var m=MODELO[id];if(!m||!D[m])return;
    estado.modo='organelo';estado.aisl=id;estado.sel=id;estado.corte=true;
    raiz.visible=false;
    if(aisl)scene.remove(aisl);
    aisl=grupoOrg(id,{corte:planosCorte(ALARGADOS[m])});aisl.scale.setScalar(m==='flagelo'?3.2:m==='pared'||m==='membrana'?3.4:3.6);scene.add(aisl);
    aisl.traverse(function(x){if(x.isMesh)x.userData.org=id;});
    vista.tx=vista.ty=vista.tz=0;vista.R=(ALARGADOS[m]||m==='flagelo'?6.4:7.0)*Math.max(1,1.55/Math.max(0.3,cont.clientWidth/Math.max(1,cont.clientHeight)));vista.th=0.7;vista.ph=1.2;objetivo=null;
    partes.hidden=false;partes.innerHTML='<b>Partes de este organelo</b>';
    var seen={};D[m].partes.forEach(function(p){
      var b=document.createElement('button');b.type='button';b.textContent=p.n;b.addEventListener('click',function(){
        partes.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});
        if(estado.parte===p.n){estado.parte=null;resaltarAisl(null);}else{estado.parte=p.n;b.classList.add('on');resaltarAisl(p.n);}
      });partes.appendChild(b);});
    estado.parte=null;
    pie.textContent='Corte para ver el interior · toca una parte de la lista para resaltarla en el modelo.';pie.hidden=false;
    sync();if(op.alAislar)op.alAislar(id);
  }
  var aisl=null;
  function resaltarAisl(n){
    if(!aisl)return;aisl.traverse(function(x){if(!x.isMesh)return;var m=x.material;
      var on=n&&x.userData.parte===n;m.emissiveIntensity=on?0.3:(m.userData.base||0);
      m.opacity=n?(on?Math.max(m.userData.a,0.9):Math.min(m.userData.a,0.25)):m.userData.a;});
    sucio=true;
  }
  function volver(){
    if(aisl){scene.remove(aisl);aisl=null;}
    estado.modo='celula';estado.aisl=null;raiz.visible=true;partes.hidden=true;pie.hidden=true;estado.parte=null;
    vista.th=0.75;vista.ph=1.18;vista.tx=vista.ty=vista.tz=0;vista.R=Rbase();objetivo=null;
    aplicarCorte();resaltar(estado.sel);sync();
  }
  function setTipo(t){estado.tipo=t;estado.sel=null;if(estado.modo!=='celula'){if(aisl){scene.remove(aisl);aisl=null;}estado.modo='celula';raiz.visible=true;partes.hidden=true;pie.hidden=true;}construir();sync();}

  /* ── cámara y entrada ── */
  function pos(){
    var s=Math.sin(vista.ph),x=vista.R*s*Math.sin(vista.th),y=vista.R*Math.cos(vista.ph),z=vista.R*s*Math.cos(vista.th);
    cam.position.set(vista.tx+x,vista.ty+y,vista.tz+z);cam.lookAt(vista.tx,vista.ty,vista.tz);
  }
  var ptrs=new Map(),arr=null,pinch0=0,R0=0,movio=false,tactil=false;
  cv.addEventListener('pointerdown',function(e){
    cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});movio=false;interac=true;estado.auto=estado.auto&&false;
    tactil=e.pointerType==='touch';
    if(ptrs.size===1)arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};
    else if(ptrs.size===2){var q=Array.from(ptrs.values());pinch0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);R0=vista.R;arr=null;}
    sync();
  });
  cv.addEventListener('pointermove',function(e){
    if(!ptrs.has(e.pointerId)){hover(e);return;}
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){var q=Array.from(ptrs.values()),d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(pinch0){vista.R=Math.max(2.5,Math.min(26,R0*pinch0/d));sucio=true;}movio=true;return;}
    if(!arr)return;var dx=e.clientX-arr.x,dy=e.clientY-arr.y;if(Math.abs(dx)+Math.abs(dy)>5)movio=true;
    vista.th=arr.th-dx*0.009;if(!tactil)vista.ph=Math.max(0.25,Math.min(2.9,arr.ph-dy*0.009));objetivo=null;sucio=true;
  });
  function fin(e){
    var estaba=ptrs.has(e.pointerId);ptrs.delete(e.pointerId);
    if(ptrs.size===1){var q=Array.from(ptrs.values())[0];arr={x:q.x,y:q.y,th:vista.th,ph:vista.ph};}else arr=null;
    if(estaba&&e.type==='pointerup'&&!movio&&ptrs.size===0)tocar(e);
  }
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();vista.R=Math.max(2.5,Math.min(26,vista.R*(e.deltaY>0?1.1:1/1.1)));sucio=true;},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key,h=true;
    if(k==='ArrowLeft')vista.th-=.15;else if(k==='ArrowRight')vista.th+=.15;else if(k==='ArrowUp')vista.ph=Math.max(.25,vista.ph-.12);else if(k==='ArrowDown')vista.ph=Math.min(2.9,vista.ph+.12);
    else if(k==='+'||k==='=')vista.R=Math.max(2.5,vista.R/1.15);else if(k==='-')vista.R=Math.min(26,vista.R*1.15);else h=false;
    if(h){e.preventDefault();estado.auto=false;sync();}});
  var rc=new T.Raycaster(),ndc=new T.Vector2();
  function recortado(p){return estado.corte&&p.x>0&&p.y>0&&p.z>0&&estado.modo==='celula';}
  function que(e){
    var b=cv.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);rc.setFromCamera(ndc,cam);
    var objs=estado.modo==='celula'?pick:(aisl?[aisl]:[]),hits=rc.intersectObjects(objs,true),sh=null;
    for(var i=0;i<hits.length;i++){var h=hits[i],u=h.object.userData;
      if(estado.modo==='celula'&&u.cascara){if(recortado(h.point))continue;if(!sh)sh=u.org;continue;}
      if(estado.modo==='organelo'){return {id:u.org,parte:u.parte};}
      if(u.org==='nucleo'){for(var j=i+1;j<hits.length;j++)if(hits[j].object.userData.parte==='Nucléolo')return {id:'nucleolo'};}
      return {id:u.org};}
    return sh?{id:sh}:null;
  }
  function hover(e){
    var q=que(e);cv.style.cursor=q?'pointer':'grab';
    if(q&&estado.modo==='celula'){tip.hidden=false;tip.textContent=nombre(q.id);var b=cont.getBoundingClientRect();tip.style.left=(e.clientX-b.left+12)+'px';tip.style.top=(e.clientY-b.top+12)+'px';}
    else if(q&&q.parte){tip.hidden=false;tip.textContent=q.parte;var b2=cont.getBoundingClientRect();tip.style.left=(e.clientX-b2.left+12)+'px';tip.style.top=(e.clientY-b2.top+12)+'px';}
    else tip.hidden=true;
  }
  function tocar(e){
    var q=que(e);if(!q){return;}
    if(estado.modo==='organelo'){if(q.parte){var bs=partes.querySelectorAll('button');bs.forEach(function(b){if(b.textContent===q.parte)b.click();});}return;}
    seleccionar(q.id);if(op.alTocar)op.alTocar(q.id);
  }
  cv.addEventListener('pointerleave',function(){tip.hidden=true;});

  /* ── ciclo de dibujo (solo cuando algo cambia) ── */
  var dimensionado=false;
  function tamano(){
    var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;
    var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;if(!dimensionado){dimensionado=true;if(estado.modo==='celula'&&!objetivo)vista.R=Rbase();}}
    return true;
  }
  function marco(t){
    if(!cont.isConnected){return;}
    requestAnimationFrame(marco);
    if(!visible||document.hidden)return;
    if(!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;
    if(estado.auto&&!reducir){vista.th+=dt*0.25;sucio=true;}
    if(objetivo){var k=1-Math.pow(0.001,dt);vista.tx+=(objetivo.x-vista.tx)*k;vista.ty+=(objetivo.y-vista.ty)*k;vista.tz+=(objetivo.z-vista.tz)*k;vista.R+=(objetivo.R-vista.R)*k;sucio=true;
      if(Math.abs(objetivo.R-vista.R)<0.02&&Math.abs(objetivo.x-vista.tx)<0.02)objetivo=null;}
    if(!sucio)return;sucio=false;
    pos();
    if(estado.etq&&estado.modo==='celula'){
      var W=cont.clientWidth,H=cont.clientHeight,v=new T.Vector3();
      etiquetas.forEach(function(e){v.copy(e.g.position).project(cam);var ok=v.z<1;e.el.hidden=!ok;if(ok){e.el.style.left=((v.x+1)/2*W)+'px';e.el.style.top=((1-v.y)/2*H)+'px';}});
    }else etiquetas.forEach(function(e){e.el.hidden=true;});
    rend.render(scene,cam);
  }
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reducir)estado.auto=false;
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  if(window.ResizeObserver)new ResizeObserver(function(){sucio=true;}).observe(cont);
  construir();sync();requestAnimationFrame(marco);

  return {
    setTipo:setTipo,seleccionar:seleccionar,aislar:aislar,volver:volver,
    etiquetas:function(b){estado.etq=!!b;sucio=true;},
    tieneModelo:function(id){return !!MODELO[id];},
    ids:function(){return Object.keys(orgs).concat(['membrana','citoplasma']).concat(estado.tipo!=='animal'?['pared']:[]).concat(estado.tipo==='procariota'?['capsula']:[]);},
    el:cont,nombres:function(n){op.nombres=n;etiquetas.forEach(function(e){e.el.textContent=nombre(e.id);});}
  };
}

/* ── estilos propios (una sola vez) ── */
if(!document.getElementById('c3-css')){
  var st=document.createElement('style');st.id='c3-css';
  st.textContent='.c3{position:relative;width:100%;height:min(66vh,520px);min-height:340px;background:radial-gradient(circle at 50% 38%,#fff,#dfeaf4 80%);border-radius:14px;overflow:hidden;border:1px solid #cbd5e1}'+
  '.c3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.c3-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.c3-bar{position:absolute;top:8px;left:8px;right:8px;display:flex;flex-wrap:wrap;gap:5px;pointer-events:none}'+
  '.c3-tilt{display:none}@media(pointer:coarse){.c3-tilt{display:block;width:110px;min-height:44px;pointer-events:auto}}.c3-bar select{pointer-events:auto;font:600 12px Outfit,system-ui,sans-serif;min-height:44px;border-radius:8px;border:1px solid #94a3b8;background:rgba(255,255,255,.93);color:#0f172a;max-width:190px}.c3-bar button{pointer-events:auto;font:600 12px Outfit,system-ui,sans-serif;padding:5px 10px;min-height:44px;min-width:44px;border-radius:8px;border:1px solid #94a3b8;background:rgba(255,255,255,.93);color:#0f172a;cursor:pointer}'+
  '.c3-bar button.on{background:#0f172a;color:#fff;border-color:#0f172a}.c3-bar button[hidden]{display:none}'+
  '.c3-partes{position:absolute;right:8px;bottom:8px;max-width:min(46%,260px);max-height:62%;overflow:auto;display:flex;flex-direction:column;gap:4px;background:rgba(255,255,255,.93);border:1px solid #cbd5e1;border-radius:10px;padding:8px;font:500 12px Outfit,system-ui,sans-serif;color:#0f172a}'+
  '.c3-partes b{font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#475569}'+
  '.c3-partes button{text-align:left;font:600 12px Outfit,system-ui,sans-serif;padding:5px 8px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;cursor:pointer;min-height:44px}'+
  '.c3-partes button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.c3-tip{position:absolute;pointer-events:none;background:#0f172a;color:#fff;font:600 12px Outfit,system-ui,sans-serif;padding:4px 8px;border-radius:6px;z-index:3}'+
  '.c3-pie{position:absolute;left:8px;bottom:8px;max-width:50%;font:500 11.5px Outfit,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.88);border-radius:8px;padding:5px 9px;pointer-events:none}'+
  '.c3-etq{position:absolute;transform:translate(-50%,-50%);font:700 12px Outfit,system-ui,sans-serif;color:#10261a;background:rgba(255,255,255,.85);border:1px solid #94a3b8;border-radius:6px;padding:1px 6px;pointer-events:none;white-space:nowrap}';
  document.head.appendChild(st);
}
window.CEL3D={montar:montar,soportado:function(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')));}catch(e){return false;}}};
})();
