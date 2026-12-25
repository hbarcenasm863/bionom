/* LAB3D — motor del laboratorio virtual (IonNom, ChromaNom y BioNom, el mismo archivo).
   Usa three.min.js y lab3d.glb (hecho en Blender con herramientas/blender/laboratorio_glb.py).
   Las prácticas están en lab3d-practicas.js: LAB3D.practica({id, titulo, …, pasos, acc}).
   Cada práctica es una máquina de estados: `pasos` en orden, cada uno con su condición `ok(s)`;
   `acc` dice qué pasa al llevar un objeto a otro ('Frasco>Vaso') o al tocarlo ('Plancha').
   Lo que el estudiante mide lo escribe él mismo; el cuaderno lo guarda y arma el informe. */
(function(){
'use strict';
var AQUI=(document.currentScript||{}).src||'',BASE=AQUI.replace(/[^\/]*$/,''),VER=(AQUI.match(/\?.*$/)||[''])[0];
var PRA=[],MOD=null,cargando=null,LAB3D=window.LAB3D={veloz:1,practicas:PRA,practica:function(p){if(p.res)conResultados(p);PRA.push(p);}};
/* los resultados (conclusiones y cuentas de la tabla) no salen solos: al terminar de medir, el estudiante los elige o los calcula */
function conResultados(p){var x={id:'STATE_RESULTADOS',t:'Mira tus datos en la pestaña <b>Datos</b> y completa los <b>resultados</b>: elige o calcula lo que falta en cada casilla.'+(typeof p.res==='string'?' '+p.res:''),ev:'La tabla muestra solo lo observado o medido; el estudiante decide los resultados.',er:'Resultado que no se apoya en los datos: se da una pista y puede corregirlo.',haz:[{res:1}],ok:function(s,G){return !!G.resOk;}},i=p.pasos.findIndex(function(y){return y.id==='STATE_CALCULO';});p.pasos=p.pasos.slice();p.pasos.splice(i<0?p.pasos.length:i,0,x);}LAB3D.conResultados=conResultados;
function acuesta(){return window.innerHeight<=500&&window.innerWidth>window.innerHeight;}/* celular en horizontal */
function movil(){return window.innerWidth<=900&&!acuesta();}
var T=null,raizEl,V=null;
/* sonidos: los pone lab3d-sonido.js; si no está cargado, el laboratorio trabaja en silencio */
function son(n,o){if(LAB3D.son)LAB3D.son(n,o);}function fondo(k,t,v){if(LAB3D.fondo)LAB3D.fondo(k,t,v);}
var QUIETO=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function el(t,c,h){var x=document.createElement(t);if(c)x.className=c;if(h!=null)x.innerHTML=h;return x;}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function cl(v,a,b){return v<a?a:v>b?b:v;}
function num(t){return parseFloat(String(t).trim().replace(/\s/g,'').replace(/[−–]/,'-').replace(',','.'));}
function coma(v,d){return typeof v==='number'?(d==null?String(v):v.toFixed(d)).replace('.',',').replace('-','−'):v;}
function sinHtml(t){var d=el('div','',t);return d.textContent;}
LAB3D.coma=coma;
/* azar con semilla: la misma muestra da siempre los mismos valores (así el docente los puede comprobar) */
var SE=1;LAB3D.siembra=function(n){SE=(Math.imul(n>>>0,2654435761)^0x9e3779b9)>>>0;for(var i=0;i<4;i++)LAB3D.azar();};
LAB3D.azar=function(){SE=(SE+0x6d2b79f5)>>>0;var t=SE;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
/* cifras significativas de lo que escribió el estudiante: [mínimo, máximo] (los ceros finales de un entero son dudosos) */
function cifras(t){t=String(t).trim().replace(/^[−–-]/,'').replace('.',',');var d=t.replace(',','').replace(/\D/g,'').replace(/^0+/,'');return [t.indexOf(',')<0?Math.max(1,d.replace(/0+$/,'').length):d.length,d.length];}LAB3D.cifras=cifras;
var SITIO=function(){return LAB3D.sitio||'lab';};
function lee(k,d){try{return JSON.parse(localStorage.getItem(SITIO()+'_lab_'+k))||d;}catch(e){return d;}}
/* Modo Estudiante: juego.html guarda aquí al estudiante que entró con su código.
   El laboratorio lo usa para llenar el informe; vale 12 horas (una jornada). */
function estudiante(){try{var d=JSON.parse(localStorage.getItem(SITIO()+'_estudiante')||'null');if(d&&d.nom&&Date.now()-(d.t||0)<432e5)return d;}catch(e){}return null;}
function sinEstudiante(){try{localStorage.removeItem(SITIO()+'_estudiante');}catch(e){}}
LAB3D.estudiante=estudiante;
function guarda(k,v){try{localStorage.setItem(SITIO()+'_lab_'+k,JSON.stringify(v));}catch(e){}}

/* ── lector de lab3d.glb (solo lo que exporta el generador: mallas, nodos y materiales) ── */
function leerGLB(buf){
  var dv=new DataView(buf),n=dv.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n))),b0=20+n+8;
  function acc(i){var a=J.accessors[i],v=J.bufferViews[a.bufferView],C={5120:Int8Array,5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType],k={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],o=b0+(v.byteOffset||0)+(a.byteOffset||0);
    return new T.BufferAttribute(new C(buf.slice(o,o+a.count*k*C.BYTES_PER_ELEMENT)),k);}
  var geo={};
  function nodo(i){var N=J.nodes[i],o;
    if(N.mesh!=null){var ps=J.meshes[N.mesh].primitives;o=new T.Group();
      ps.forEach(function(p,q){var id=N.mesh+'-'+q,g=geo[id];if(!g){g=geo[id]=new T.BufferGeometry();g.setAttribute('position',acc(p.attributes.POSITION));g.setAttribute('normal',acc(p.attributes.NORMAL));g.setIndex(acc(p.indices));}
        var m=new T.Mesh(g,null);m.name=N.name;m.userData.mat=J.materials[p.material].name;o.add(m);});
      if(o.children.length===1){o=o.children[0];}}
    else o=new T.Group();
    o.name=N.name;if(N.extras){for(var k in N.extras){var x=N.extras[k];try{o.userData[k]=typeof x==='string'?JSON.parse(x):x;}catch(e){o.userData[k]=x;}}}
    if(N.translation)o.position.fromArray(N.translation);if(N.rotation)o.quaternion.fromArray(N.rotation);if(N.scale)o.scale.fromArray(N.scale);
    (N.children||[]).forEach(function(c){o.add(nodo(c));});return o;}
  var M={};J.scenes[J.scene||0].nodes.forEach(function(i){var o=nodo(i);M[o.name]=o;});return M;}
function cargar(){
  if(!cargando)cargando=fetch(BASE+'lab3d.glb'+VER).then(function(r){if(!r.ok)throw new Error('lab3d.glb');return r.arrayBuffer();}).then(function(b){T=window.THREE;if(T.ColorManagement){T.ColorManagement.legacyMode=false;T.ColorManagement.enabled=true;}MOD=leerGLB(b);materiales();});
  return cargando;}

/* ── materiales ── */
var MAT={};
/* los líquidos incoloros también necesitan un borde que los haga visibles */
function borde(m){m.onBeforeCompile=function(h){h.fragmentShader=h.fragmentShader.replace('#include <output_fragment>','float bo=pow(1.0-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.0)*(1.0-metalness);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.62,.75),bo*.8);diffuseColor.a=clamp(diffuseColor.a+bo*.4,0.0,1.0);\n#include <output_fragment>');};}
function materiales(){
  function m(n,c,r,me,x){var p={color:c,roughness:r,metalness:me||0};for(var k in x||{})p[k]=x[k];MAT[n]=new T.MeshStandardMaterial(p);}
  MAT.Mat_Vidrio_Lab=new T.MeshPhysicalMaterial({color:0xd3e6f0,roughness:.04,metalness:0,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.03});
  /* borde del vidrio más visible (efecto Fresnel): sin él, los recipientes casi no se distinguen */
  MAT.Mat_Vidrio_Lab.onBeforeCompile=function(h){h.fragmentShader=h.fragmentShader.replace('#include <output_fragment>','float bo=pow(1.0-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.6);outgoingLight=mix(outgoingLight,vec3(.10,.22,.32),bo*.75);diffuseColor.a=clamp(diffuseColor.a+bo*.62,0.0,1.0);\n#include <output_fragment>');};
  MAT.Mat_Vidrio_Ambar=new T.MeshPhysicalMaterial({color:0x9a4a10,roughness:.08,transparent:true,opacity:.74,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.4});
  m('Mat_Liq',0xcfe6f5,.08,0);m('Mat_Metal',0xc2cad2,.27,.95);m('Mat_Metal_Oscuro',0x59636f,.42,.7);m('Mat_Negro',0x262d36,.5);m('Mat_Hoja','#3a8c3e',.5,0,{side:T.DoubleSide});m('Mat_Papel','#f6f3e8',.9,0,{side:T.DoubleSide});m('Mat_Gris',0x7d8a98,.5);m('Mat_Blanco',0xf1f4f7,.4);
  m('Mat_Madera',0xc79358,.7);m('Mat_Caucho',0xb23a30,.7);m('Mat_Teflon',0x1f6aa8,.35);m('Mat_Ceramica',0xf1ede2,.3);m('Mat_Tinte',0xffffff,.45);m('Mat_Etiqueta',0xffffff,.7);m('Mat_Pantalla',0x0e2230,.25);m('Mat_Verde',0x1e7a58,.5);m('Mat_Azul',0x245c96,.5);
}

/* ── vista 3D ── */
function Vista(caja){
  if(window.LAB_MUDO)LAB3D.mudo=true;
  var R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!LAB3D.captura});
  R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.78;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  var cv=R.domElement;cv.className='l3-cv';cv.setAttribute('role','img');cv.setAttribute('aria-label','Mesón de laboratorio en 3D');caja.insertBefore(cv,caja.firstChild);
  var E=new T.Scene();E.background=new T.Color(0xdfeaf2);E.fog=new T.Fog(0xdfeaf2,16,34);
  (function(){var s=new T.Scene();s.background=new T.Color(0x9fb4c4);function luz(x,y,z,w,h,i){var q=new T.Mesh(new T.BoxGeometry(w,h,.1),new T.MeshBasicMaterial({color:new T.Color(i,i,i)}));q.position.set(x,y,z);q.lookAt(0,0,0);s.add(q);}
    luz(-5,4,4,2.2,6,9);luz(6,3,2,1.2,6,5);luz(0,7,0,6,4,6);luz(0,2,-7,8,3,1.6);if(LAB3D.mudo)return;var p=new T.PMREMGenerator(R);E.environment=p.fromScene(s,.03).texture;})();
  E.add(new T.HemisphereLight(0xffffff,0xb9a58c,.35));
  var sol=new T.DirectionalLight(0xffffff,1.05);sol.position.set(-4,9,6);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);var sc=sol.shadow.camera;sc.left=-6;sc.right=6;sc.top=6;sc.bottom=-3;sc.far=24;sol.shadow.bias=-.0006;sol.shadow.radius=5;E.add(sol);
  var meson=new T.Mesh(new T.BoxGeometry(30,.4,7),new T.MeshStandardMaterial({color:0xc6bba8,roughness:.6}));meson.position.set(0,-.2,.2);meson.receiveShadow=true;E.add(meson);
  var canto=new T.Mesh(new T.BoxGeometry(30,.42,.1),new T.MeshStandardMaterial({color:0x8a6a48,roughness:.6}));canto.position.set(0,-.21,3.72);E.add(canto);
  var pared=new T.Mesh(new T.PlaneGeometry(40,16),new T.MeshStandardMaterial({color:0xb4cbd8,roughness:.95}));pared.position.set(0,6,-3.6);E.add(pared);
  (function(){for(var i=0;i<4;i++){var l=new T.Mesh(new T.BoxGeometry(40,.025,.02),new T.MeshStandardMaterial({color:0xb9ccd6}));l.position.set(0,.9+i*1.6,-3.58);E.add(l);}})();
  var cam=new T.PerspectiveCamera(32,1.6,.1,60),C={az:0,el:.3,d:9.4,t:new T.Vector3(0,1.25,0)},H={az:0,el:.3,d:9.4,t:new T.Vector3(0,1.25,0)},M=null;
  function pon(){var k=Math.max(1,1.45/cam.aspect),d=C.d*k;cam.position.set(C.t.x+d*Math.sin(C.az)*Math.cos(C.el),C.t.y+d*Math.sin(C.el),C.t.z+d*Math.cos(C.az)*Math.cos(C.el));cam.lookAt(C.t);if(sac>0){cam.position.x+=(Math.random()-.5)*sac*.3;cam.position.y+=(Math.random()-.5)*sac*.3;}}
  var sac=0;
  function tam(){var w=caja.clientWidth||600,en=!!caja.closest('.en-pantalla'),h=en?caja.clientHeight:Math.round(acuesta()?Math.max(200,window.innerHeight-(en?0:74)):w<560?w*1.02:Math.min(w*.62,window.innerHeight*.74));if(!en)caja.style.height=h+'px';
    R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.setSize(w,h,false);cv.style.width='100%';cv.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix();vivo();}
  var hasta=0,vis=true,id=0,ult=0,tics=[],anims=[];
  function vivo(ms){hasta=Math.max(hasta,performance.now()+(ms||400));if(!id)id=requestAnimationFrame(cuadro);}
  function cuadro(ts){id=-1;/* mientras se calcula un cuadro no se pide otro */var dt=Math.min(.05,(ts-(ult||ts))/1000);ult=ts;if(caja.isConnected===false){id=0;R.dispose();return;}
    if(M){M.k=Math.min(1,M.k+dt/M.s);var q=M.k*M.k*(3-2*M.k);['az','el','d'].forEach(function(p){C[p]=M.a[p]+(M.b[p]-M.a[p])*q;});C.t.lerpVectors(M.a.t,M.b.t,q);if(M.k>=1)M=null;hasta=ts+300;}
    var v=LAB3D.veloz,sig=[];anims.forEach(function(a){a.k=Math.min(1,a.k+dt*v/a.s);a.f(a.lin?a.k:a.k*a.k*(3-2*a.k));if(a.k>=1)a.fin();else sig.push(a);});anims=sig;if(anims.length)hasta=ts+300;
    tics.forEach(function(f){if(f(dt*v,ts))hasta=ts+300;});if(sac>0){sac=Math.max(0,sac-dt*1.7);hasta=ts+300;}
    pon();if(vis&&!LAB3D.mudo)R.render(E,cam);etiquetas();if(ts<hasta)id=requestAnimationFrame(cuadro);else{id=0;ult=0;}}
  var etiquetas=function(){};
  function irA(b,s){M={a:{az:C.az,el:C.el,d:C.d,t:C.t.clone()},b:b,k:0,s:(s||.8)/Math.min(8,LAB3D.veloz)};vivo();}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)vivo();}).observe(caja);
  if('ResizeObserver' in window)new ResizeObserver(function(){tam();}).observe(caja);
  window.addEventListener('resize',tam);
  return {R:R,E:E,cam:cam,cv:cv,C:C,vivo:vivo,tam:tam,irA:irA,
    casa:function(o){for(var k in o||{})if(k==='t')H.t.set(o.t[0],o.t[1],o.t[2]);else H[k]=o[k];},
    vuelve:function(s){irA({az:H.az,el:H.el,d:H.d,t:H.t.clone()},s);},
    tic:function(f){tics.push(f);vivo();},sinTic:function(){tics=[];},
    anim:function(s,f,lin){return new Promise(function(ok){if(s<=0){f(1);ok();return;}anims.push({s:s,k:0,f:f,lin:lin,fin:ok});vivo();});},
    limpiaAnim:function(){anims=[];},sacude:function(f){if(!QUIETO){sac=f;vivo();}},
    etiquetas:function(f){etiquetas=f;}};
}

/* ── una práctica en marcha ── */
function Sesion(P,U,E){
  var O={},s={},L={},ocupado=false,fin=false,pi=0,parts=[],emis=[],llamas=[],flujo=null,sel=null,controles={},muerto=false;
  var grupo=new T.Group();V.E.add(grupo);
  var G={filas:[],inc:[],pts:100,calc:{},txt:lee('txt_'+P.id,{}),fecha:new Date().toLocaleDateString('es-CO'),muestra:E.muestra,ensayo:E.n,dis:E.dis,mal:[],ins:{}};LAB3D.siembra(E.muestra);
  L.O=O;L.s=s;L.G=G;L.coma=coma;
  L.azar=function(a,b){return a+LAB3D.azar()*(b-a);};
  L.anim=V.anim;L.espera=function(t){return V.anim(t,function(){},true);};

  /* objetos */
  function mundoBoca(o,k){return new T.Vector3(o.g.position.x,o.g.position.y+o.boca*o.esc+(k||0),o.g.position.z);}
  function tablaVol(per,cap){var v=[0],t=0;for(var i=1;i<per.length;i++){var a=per[i-1],b=per[i],h=Math.max(0,b[1]-a[1]);t+=Math.PI*h/3*(a[0]*a[0]+a[0]*b[0]+b[0]*b[0]);v.push(t);}var k=cap/t;return v.map(function(x){return x*k;});}
  function corte(o,ml){ /* perfil del líquido hasta el volumen pedido */
    var p=o.per,t=o.tab,Q=[[0,p[0][1]]];ml=cl(ml,0,o.cap);
    for(var i=1;i<p.length;i++){Q.push(p[i-1]);if(t[i]>=ml){var k=t[i]>t[i-1]?(ml-t[i-1])/(t[i]-t[i-1]):0,a=p[i-1],b=p[i],r0=a[0],r1=b[0];
        if(Math.abs(r1-r0)>.02){var lo=0,hi=1;for(var j=0;j<18;j++){var m=(lo+hi)/2,rm=r0+(r1-r0)*m,f=m*(r0*r0+r0*rm+rm*rm)/(r0*r0+r0*r1+r1*r1);if(f<k)lo=m;else hi=m;}k=lo;}
        Q.push([r0+(r1-r0)*k,a[1]+(b[1]-a[1])*k]);break;}
      if(i===p.length-1)Q.push(p[i]);}
    var z=Q[Q.length-1][1];Q.push([0,z]);return {q:Q,z:z};}
  function lathe(Q){return new T.LatheGeometry(Q.map(function(a){return new T.Vector2(Math.max(a[0],.0001),a[1]);}),30);}
  function pintaLiq(o){if(!o.liq)return;var ml=o.vol;o.liq.visible=ml>.02;if(ml>.02){var c=corte(o,ml);o.liq.geometry.dispose();o.liq.geometry=lathe(c.q);o.nivel=c.z;}else o.nivel=o.per[0][1];
    if(o.pp){o.pp.visible=o.pv>.02;if(o.pv>.02){var d=corte(o,o.pv);o.pp.geometry.dispose();o.pp.geometry=lathe(d.q.map(function(a,i){return [a[0]*1.012,a[1]+(i===d.q.length-1?.0:0)];}));}}
    V.vivo();}
  function colorea(o){var m=o.liq.material;m.color.set(o.col);m.opacity=o.alfa;m.metalness=o.met||0;m.roughness=o.rug==null?.08:o.rug;m.depthWrite=o.alfa>.9;V.vivo();}
  function lona(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t;}
  function etiqueta(o,d,txt,col){var L2=(d.z1-d.z0)/(d.r*1.9),t=lona(256,Math.round(256*L2),function(x,w,h){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle=col||'#0d4a73';x.fillRect(0,0,w,h*.13);x.fillRect(0,h*.93,w,h*.07);x.fillStyle='#0b2233';x.textAlign='center';x.textBaseline='middle';
      var ls=txt.split('\n'),f=Math.min(h*.72/ls.length,86);ls.forEach(function(q){x.font='800 '+f+'px Outfit,Arial,sans-serif';while(x.measureText(q).width>w*.9&&f>16){f-=2;x.font='800 '+f+'px Outfit,Arial,sans-serif';}});ls.forEach(function(q,i){x.fillText(q,w/2,h*.55+(i-(ls.length-1)/2)*f*1.05);});});
    var m=new T.Mesh(new T.CylinderGeometry(d.r*1.004,d.r*1.004,d.z1-d.z0,20,1,true,-.95,1.9),new T.MeshStandardMaterial({map:t,roughness:.7}));m.position.y=(d.z0+d.z1)/2;m.renderOrder=4;o.g.add(m);}
  function escala(o){ /* graduación de bureta y probeta */
    var bur=/^Bureta/.test(o.mod);if(!bur&&!/^Probeta/.test(o.mod))return;var z0=corte(o,0.01).z,z1=corte(o,o.cap).z,r=bur?.103:.219,max=o.cap;
    var t=lona(128,2048,function(x,w,h){x.clearRect(0,0,w,h);x.strokeStyle=x.fillStyle='#10324a';x.textBaseline='middle';var n=max;for(var i=0;i<=n;i++){var y=16+(h-32)*i/n,g=i%10===0?56:i%5===0?40:24;x.lineWidth=i%5===0?5:3;x.beginPath();x.moveTo(6,y);x.lineTo(6+g,y);x.stroke();if(i%10===0){x.font='800 44px Arial';x.fillText(String(bur?i:max-i),68,y);}}});
    var h=(z1-z0)*2048/2016,m=new T.Mesh(new T.CylinderGeometry(r,r,h,16,1,true,-.8,1.6),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.position.y=(z0+z1)/2;m.renderOrder=5;o.g.add(m);}
  L.pon=function(id,mod,x,z,op){op=op||{};var M=MOD[mod];if(!M)throw new Error('No existe el modelo '+mod);
    var g=new T.Group(),c=M.clone(true),o={id:id,mod:mod,g:g,c:c,nom:op.n||id.replace(/_/g,' '),fijo:!!op.fijo,esc:op.e||1,boca:M.userData.boca||1,radio:M.userData.radio||.4,vol:0,col:op.col||'#cfe6f5',alfa:op.alfa==null?.45:op.alfa,partes:{},adorno:!!op.adorno,dy:op.dy};
    c.position.set(0,0,0);g.add(c);g.scale.setScalar(o.esc);g.position.set(x,op.y||0,z);g.rotation.y=op.ry||0;if(op.rz)g.rotation.z=op.rz;
    c.traverse(function(q){o.partes[q.name.replace(/\.\d+$/,'')]=q;if(!q.isMesh)return;var n=q.userData.mat;q.userData.id=id;
      if(n==='Mat_Tinte'){q.material=MAT.Mat_Tinte.clone();if(op.tinte)q.material.color.set(op.tinte);if(op.metal){q.material.metalness=.55;q.material.roughness=.36;}(o.tin=o.tin||[]).push(q);}
      else if(n==='Mat_Liq'){q.material=new T.MeshPhysicalMaterial({color:o.col,transparent:true,opacity:o.alfa,roughness:.08,side:T.DoubleSide,depthWrite:false,envMapIntensity:.45});borde(q.material);q.renderOrder=2;if(M.userData.perfil&&/^Liq_/.test(q.name))o.liq=q;else o.liqFijo=q;}
      else q.material=MAT[n]||MAT.Mat_Gris;
      if(/Vidrio/.test(n))q.renderOrder=6;else if(n!=='Mat_Liq'){q.castShadow=true;q.receiveShadow=true;}});
    if(M.userData.perfil&&o.liq){o.per=M.userData.perfil;o.cap=M.userData.cap;o.tab=tablaVol(o.per,o.cap);o.liq.position.set(0,0,0);o.liq.quaternion.identity();
      o.pp=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({color:'#fff',roughness:.9}));o.pp.visible=false;o.pp.userData.id=id;o.pp.renderOrder=1;o.pv=0;c.add(o.pp);o.vol=op.vol||0;colorea(o);pintaLiq(o);}
    if(o.liqFijo&&op.col){o.liqFijo.material.color.set(op.col);}
    if(M.userData.etiqueta&&op.et)etiqueta(o,M.userData.etiqueta,op.et,op.etc);
    escala(o);
    var bb=new T.Box3().setFromObject(c);o.alto=bb.max.y;
    /* zona de toque amplia e invisible: en el celular los objetos finos son difíciles de tocar */
    var b2=new T.Box3().setFromObject(c),tz=new T.Vector3(),ct=new T.Vector3();b2.getSize(tz);b2.getCenter(ct);
    if(!op.adorno){var hit=new T.Mesh(new T.BoxGeometry(Math.max(tz.x,.34),Math.max(tz.y,.3),Math.max(tz.z,.34)),new T.MeshBasicMaterial({visible:false}));hit.position.copy(ct);hit.userData.id=id;hit.userData.hit=1;g.add(hit);o.hit=hit;}
    o.casa=g.position.clone();o.giro=g.rotation.clone();grupo.add(g);O[id]=o;V.vivo();return o;};
  /* un adorno (o un objeto fijo) pasa a poderse tocar; con libre=true también se puede llevar a otro */
  L.toque=function(id,nom,libre){var o=O[id];if(nom)o.nom=nom;o.adorno=false;o.fijo=!libre;if(o.hit)return;var e=o.esc,b=new T.Box3().setFromObject(o.c),t=new T.Vector3(),m=new T.Vector3();b.getSize(t).divideScalar(e);b.getCenter(m).sub(o.g.position).divideScalar(e);var h=new T.Mesh(new T.BoxGeometry(t.x,t.y,t.z),new T.MeshBasicMaterial({visible:false}));h.position.copy(m);h.userData.id=id;h.userData.hit=1;o.g.add(h);o.hit=h;};
  L.quita=function(id){var o=O[id];if(o){grupo.remove(o.g);delete O[id];if(sel===id)sel=null;V.vivo();}};
  L.ver=function(id,v){O[id].g.visible=v;V.vivo();};
  L.tinta=function(id,c,t){var o=O[id];if(!t){o.tin.forEach(function(q){q.material.color.set(c);});V.vivo();return Promise.resolve();}var a=o.tin[0].material.color.clone(),b=new T.Color(c);return V.anim(t,function(k){o.tin.forEach(function(q){q.material.color.lerpColors(a,b,k);});});};
  L.brilla=function(id,c,i){O[id].tin.forEach(function(q){q.material.emissive.set(c);q.material.emissiveIntensity=i;});V.vivo();};
  L.vol=function(id,ml,t){var o=O[id],a=o.vol;return V.anim(t||0,function(k){o.vol=a+(ml-a)*k;pintaLiq(o);},true);};
  L.nivel=function(id){var o=O[id];return o.g.position.y+o.nivel*o.esc;};
  /* cambia color, transparencia, brillo metálico y aspereza del líquido */
  L.color=function(id,c,op,t){var o=O[id],a=new T.Color(o.col),b=new T.Color(c||o.col),n=op||{},A={alfa:o.alfa,met:o.met||0,rug:o.rug==null?.08:o.rug};
    return V.anim(t||0,function(k){o.col='#'+a.clone().lerp(b,k).getHexString();['alfa','met','rug'].forEach(function(p){if(n[p]!=null)o[p]=A[p]+(n[p]-A[p])*k;});colorea(o);});};
  L.ppt=function(id,c,ml,t){var o=O[id],a=o.pv;if(c)o.pp.material.color.set(c);return V.anim(t||0,function(k){o.pv=a+(ml-a)*k;pintaLiq(o);});};
  /* movimiento */
  L.lleva=function(id,p,op){op=op||{};var o=O[id],a=o.g.position.clone(),b=new T.Vector3(p[0],p[1],p[2]),r0=o.g.rotation.z,r1=op.rz==null?0:op.rz,y0=o.g.rotation.y,y1=op.ry==null?y0:op.ry,al=op.arco==null?Math.max(.25,Math.min(1.2,a.distanceTo(b)*.35)):op.arco;
    return V.anim(op.t||.7,function(k){o.g.position.lerpVectors(a,b,k);o.g.position.y+=Math.sin(Math.PI*k)*al;o.g.rotation.z=r0+(r1-r0)*k;o.g.rotation.y=y0+(y1-y0)*k;});};
  L.casa=function(id,t){var o=O[id];return L.lleva(id,[o.casa.x,o.casa.y,o.casa.z],{t:t||.6,rz:o.giro.z,ry:o.giro.y});};
  L.fijaCasa=function(id){var o=O[id];o.casa.copy(o.g.position);o.giro.copy(o.g.rotation);};
  L.donde=function(id,sock){var o=O[id],q=sock&&o.partes[sock];V.E.updateMatrixWorld();if(q){var v=new T.Vector3();q.getWorldPosition(v);return [v.x,v.y,v.z];}var g=o.g.position;return [g.x,g.y+o.boca*o.esc,g.z];};
  L.sobre=function(id,b,op){op=op||{};var p=L.donde(b,op.s);return L.lleva(id,[p[0]+(op.dx||0),p[1]+(op.dy||0),p[2]+(op.dz||0)],op);};
  /* vaciar inclinando el recipiente: la boca queda quieta sobre la boca del otro */
  L.verter=async function(de,a,ml,op){op=op||{};var o=O[de],d=O[a],v0=o.vol,w0=d?d.vol:0,an=op.ang||(o.cap?1.45:1.7),lado=op.lado||(o.g.position.x<d.g.position.x?-1:1),bo=o.boca*o.esc;
    var B=new T.Vector3(d.g.position.x,d.g.position.y+(op.y!=null?op.y:d.boca*d.esc),d.g.position.z);function pos(t){return [B.x+lado*(.04+Math.sin(t)*bo),B.y+.16-Math.cos(t)*bo+(t<.3?.0:0),B.z];}
    var p0=pos(.5);await L.lleva(de,p0,{t:.7,rz:lado*.5});
    function gira(k,x,y){var t=x+(y-x)*k,p=pos(t);o.g.position.set(p[0],p[1],p[2]);o.g.rotation.z=lado*t;}
    await V.anim(.45,function(k){gira(k,.5,an);});
    if(!op.solido){son('vierte',{d:op.seg||1.4});chorro(B.x,B.y+.12,B.z,d.liq?L.nivel(a):d.g.position.y+.05,op.col||o.col,.018);}else L.polvo(a,op.col||'#fff',op.seg||1);
    var c0=d.liq&&new T.Color(d.col),c1=d.liq&&new T.Color(op.queda||op.col||(w0<.05?o.col:d.col)),a0=d.alfa,a1=op.alfa==null?(w0<.05&&!op.solido?o.alfa:d.alfa):op.alfa;
    await V.anim(op.seg||1.4,function(k){if(o.liq&&!op.lleno){o.vol=Math.max(0,v0-ml*k);pintaLiq(o);}if(d.liq){if(w0<.05){d.col=op.queda||op.col||o.col;d.alfa=a1;}else{d.col='#'+c0.clone().lerp(c1,k).getHexString();d.alfa=a0+(a1-a0)*k;}colorea(d);d.vol=w0+(op.solido?0:ml)*k;pintaLiq(d);if(flujo)flujo.y0=L.nivel(a);}},true);
    chorro(null);await V.anim(.35,function(k){gira(k,an,.5);});await L.casa(de);};
  /* gotas: el gotero se inclina sobre la boca y cae cada gota */
  L.gotear=async function(de,a,n,op){op=op||{};var o=O[de],d=O[a],b=mundoBoca(d,0),lado=o.g.position.x<b.x?-1:1,h=o.boca*o.esc*1.5,an=2.1;
    await L.lleva(de,[b.x+lado*(Math.sin(an)*h+.02),b.y+.3-Math.cos(an)*h,b.z],{rz:lado*an,t:.7});
    for(var i=0;i<n;i++){await L.gota(b.x,b.y+.26,b.z,d.liq&&d.vol>.05?L.nivel(a):d.g.position.y+.06,op.col||'#dbeafe');if(d.liq){d.vol+=op.ml||.05;pintaLiq(d);}await L.espera(.12);}
    if(!op.queda)await L.casa(de);};
  L.gota=function(x,y,z,y1,c){var m=new T.Mesh(new T.SphereGeometry(.028,10,8),new T.MeshPhysicalMaterial({color:c||'#dbeafe',transparent:true,opacity:.85,roughness:.05}));m.renderOrder=7;grupo.add(m);return V.anim(.32,function(k){m.position.set(x,y+(y1-y)*k*k,z);},true).then(function(){grupo.remove(m);son('gota');});};
  function chorro(x,y1,z,y0,c,r){if(x===null||x===undefined){if(flujo){grupo.remove(flujo.m);flujo=null;}V.vivo();return;}if(!flujo){flujo={m:new T.Mesh(new T.CylinderGeometry(1,1,1,10),new T.MeshPhysicalMaterial({transparent:true,opacity:.75,roughness:.05}))};flujo.m.renderOrder=7;grupo.add(flujo.m);}
    flujo.x=x;flujo.z=z;flujo.y1=y1;flujo.y0=y0;flujo.r=r;flujo.m.material.color.set(c);}
  L.chorro=chorro;
  L.agita=async function(id,seg,gr){var o=O[id],r=o.g.rotation.z,A=(gr||5)*Math.PI/180;await V.anim(seg||2,function(k){o.g.rotation.z=r+A*Math.sin(k*(seg||2)*11)*(k<1?1:0);},true);o.g.rotation.z=r;};
  L.gira=async function(id,seg){var o=O[id],p=o.g.position.clone();await V.anim(seg||1.4,function(k){var a=k*(seg||1.4)*10;o.g.position.set(p.x+Math.cos(a)*.05*Math.sin(Math.PI*k),p.y,p.z+Math.sin(a)*.05*Math.sin(Math.PI*k));},true);o.g.position.copy(p);};

  /* partículas: burbujas, vapor, humo, polvo */
  var disco=lona(64,64,function(x){var g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);}),
      anillo=lona(64,64,function(x){x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=7;x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.arc(32,32,26,0,7);x.fill();x.stroke();});
  function part(p){var m=new T.Sprite(new T.SpriteMaterial({map:p.tex||disco,color:p.c||'#fff',transparent:true,opacity:p.o,depthWrite:false,blending:p.luz?T.AdditiveBlending:T.NormalBlending}));m.scale.setScalar(p.r);m.position.set(p.x,p.y,p.z);m.renderOrder=p.ro||8;grupo.add(m);p.m=m;p.t=0;parts.push(p);}
  /* emisor: L.emite('Vaso','burbujas',tasa) ; tasa 0 lo apaga */
  L.emite=function(id,tipo,tasa,c){if(tipo==='burbujas')fondo(P.id+id+'b','burbujas',tasa>0?Math.min(1,.18+tasa/45):0);else if(tipo==='chispas')fondo(P.id+id+'c','siseo',tasa>0?.7:0);emis=emis.filter(function(e){return !(e.id===id&&e.tipo===tipo);});if(tasa>0)emis.push({id:id,tipo:tipo,tasa:tasa,c:c,ac:0});V.vivo();};
  /* explosión: destello, bola de fuego, chispas, salpicaduras, humo, temblor y estruendo. f = fuerza (0,4 a 1,6) */
  L.estalla=function(id,op){op=op||{};var o=O[id],f=op.f||1,x=o.g.position.x+(op.dx||0),z=o.g.position.z+(op.dz||0),y=op.y!=null?op.y:(o.liq&&o.vol>1?L.nivel(id):o.g.position.y+o.boca*o.esc)+.05,i,a,v,c=op.c||'#ffb347';
    son('explosion',{f:Math.min(1.3,f)});V.sacude(.55*f);
    if(!QUIETO){var d=new T.PointLight(op.luz||'#ffd9a0',9*f,14);d.position.set(x,y+.5,z);grupo.add(d);V.anim(.55,function(k){d.intensity=9*f*(1-k);},true).then(function(){grupo.remove(d);});
      part({x:x,y:y+.25,z:z,vy:0,r:.5*f,cr:9*f,o:.95,v:.24,vida:.24,luz:1,c:'#fff6dd',ro:12});}
    for(i=0;i<34*f;i++){a=Math.random()*7;v=Math.random()*1.7*f;part({x:x,y:y,z:z,vy:.9+Math.random()*3*f,vx:Math.cos(a)*v,vz:Math.sin(a)*v,r:.22+Math.random()*.22*f,cr:1.1*f,o:.9,v:.6,vida:.35+Math.random()*.3,luz:1,c:[c,'#ff7a1a','#ffe08a'][i%3],ro:11});}
    for(i=0;i<46*f;i++){a=Math.random()*7;v=.8+Math.random()*3.4*f;part({x:x,y:y,z:z,vy:2+Math.random()*4.2*f,vx:Math.cos(a)*v,vz:Math.sin(a)*v,g:8,r:.04+Math.random()*.05,o:1,v:1.3,vida:1.3,luz:1,c:i%2?'#ffd27a':c,ro:11});}
    if(o.liq&&o.vol>5)for(i=0;i<40*f;i++){a=Math.random()*7;v=.3+Math.random()*2*f;part({x:x,y:y,z:z,vy:1.6+Math.random()*3*f,vx:Math.cos(a)*v,vz:Math.sin(a)*v,g:9,r:.05+Math.random()*.06,o:.9,v:1.1,vida:1.4,c:op.agua||'#cfe8f7'});}
    if(op.humo!==false)for(i=0;i<16*f;i++){a=Math.random()*7;v=Math.random()*.7*f;part({x:x,y:y+.1,z:z,vy:.5+Math.random()*1.1,vx:Math.cos(a)*v,vz:Math.sin(a)*v,r:.3,cr:.75,o:.42,v:2.3,vida:2.3,c:op.humo||'#e8edf0'});}
    V.vivo(1800);return L.espera(op.t||1.1);};
  /* destello corto y sin humo (hidrógeno que hace «pop», mezcla de gases) */
  L.pop=function(id,c){var o=O[id],x=o.g.position.x,y=o.g.position.y+o.boca*o.esc,z=o.g.position.z,i,a;son('pop');V.sacude(.1);part({x:x,y:y+.1,z:z,vy:.4,r:.25,cr:3,o:.9,v:.2,vida:.2,luz:1,c:c||'#9cc8ff',ro:12});for(i=0;i<9;i++){a=Math.random()*7;part({x:x,y:y,z:z,vy:.7+Math.random(),vx:Math.cos(a)*.7,vz:Math.sin(a)*.7,r:.14,cr:.5,o:.7,v:.35,vida:.35,luz:1,c:c||'#9cc8ff',ro:11});}return L.espera(.4);};
  L.son=son;L.fondo=function(k,t,v){fondo(P.id+k,t,v);};
  L.polvo=function(id,c,seg){son('polvo');var o=O[id],y=o.g.position.y+o.boca*o.esc+.12,yb=o.liq&&o.vol>.1?L.nivel(id):o.g.position.y+.06;return V.anim(seg||1,function(){for(var i=0;i<2;i++)part({x:o.g.position.x+(Math.random()-.5)*.08,y:y,z:o.g.position.z+(Math.random()-.5)*.08,vy:-1.6,r:.05,o:1,v:Math.max(.1,(y-yb)/1.6),c:c});},true);};
  /* cable o manguera entre dos puntos: L.cable('n',[x,y,z],[x,y,z],color,caída) · L.cable('n',null) lo quita */
  var cables={};
  L.cable=function(n,a,b,c,ca,gr){if(cables[n]){grupo.remove(cables[n]);cables[n].geometry.dispose();delete cables[n];}V.vivo();if(!a)return;var A=new T.Vector3().fromArray(a),B=new T.Vector3().fromArray(b),m=A.clone().lerp(B,.5);m.y=Math.max(A.y,B.y)+(ca==null?.35:ca);
    var q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([A,A.clone().lerp(m,.55).setY((A.y+m.y*2)/3),m,B.clone().lerp(m,.55).setY((B.y+m.y*2)/3),B]),36,gr||.022,8),new T.MeshStandardMaterial({color:c||'#1f2937',roughness:.6}));q.castShadow=true;grupo.add(q);cables[n]=q;};
  L.llama=function(id,on,op){op=op||{};llamas=llamas.filter(function(f){if(f.id===id){grupo.remove(f.g);return false;}return true;});V.vivo();fondo(P.id+id+'f','llama',on?.55:0);if(!on)return;son('enciende');
    var g=new T.Group(),h=op.h||.7,r=op.r||.13;function cono(rr,hh,c,o){var Q=[],n=22,A=[];for(var k=0;k<=n;k++){var t=k/n;Q.push(new T.Vector2(rr*(.62+.38*Math.sin(Math.min(1,t*3.2)*Math.PI/2))*Math.pow(1-t,.62)*(1-.22*Math.sin(Math.PI*t))+.0001,hh*t));}
      var g2=new T.LatheGeometry(Q,22),ps=g2.attributes.position;for(k=0;k<ps.count;k++){t=ps.getY(k)/hh;A.push(1,1,1,Math.min(1,.35+t*3)*(1-.8*t*t));}g2.setAttribute('color',new T.Float32BufferAttribute(A,4));
      var m=new T.Mesh(g2,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,vertexColors:true,depthWrite:false,toneMapped:false}));m.renderOrder=9;g.add(m);return m;}
    var f={id:id,g:g,a:cono(r,h,op.c||'#3b82f6',op.o||.5),b:cono(r*.55,h*.55,op.c2||'#bfe3ff',.8),dy:op.dy||0,dx:op.dx||0};grupo.add(g);llamas.push(f);};
  L.tinteLlama=function(id,c,c2,h){llamas.forEach(function(f){if(f.id===id){f.a.material.color.set(c);f.a.material.opacity=.72;f.b.material.color.set(c2||c);f.g.scale.y=h||1;}});V.vivo();};
  V.tic(function(dt,ts){if(muerto)return false;var act=false;
    emis.forEach(function(e){var o=O[e.id];if(!o)return;e.ac+=dt*e.tasa;var x=o.g.position.x,z=o.g.position.z,es=o.esc;while(e.ac>1){e.ac--;if(parts.length>160)continue;
        if(e.tipo==='burbujas'&&o.liq){var y0=o.g.position.y+(o.per[0][1]+.03+(o.pv?.05:0))*es,y1=L.nivel(e.id),r=o.per[Math.min(2,o.per.length-1)][0]*.7*es,a=Math.random()*7,q=Math.sqrt(Math.random())*r;part({tex:anillo,x:x+Math.cos(a)*q,y:y0,z:z+Math.sin(a)*q,vy:.35+Math.random()*.4,r:.022+Math.random()*.045,o:.95,v:9,y1:y1,cx:x,cz:z,cono:o,ro:3,c:e.c||'#ffffff'});}
        else if(e.tipo==='vapor'||e.tipo==='humo')part({x:x+(Math.random()-.5)*o.radio*es*.6,y:o.g.position.y+o.boca*es*(o.dy||1),z:z+(Math.random()-.5)*o.radio*es*.5,vy:.45+Math.random()*.3,r:.16,cr:.35,o:e.tipo==='humo'?.6:.4,v:1.5,vida:1.5,c:e.c||'#fff'});
        else if(e.tipo==='chispas'){var va=Math.random()*7,vv=.6+Math.random()*1.5;part({x:x,y:(e.y!=null?e.y:o.liq&&o.vol>1?L.nivel(e.id):o.g.position.y+o.boca*es*.8),z:z,vy:1.2+Math.random()*2.2,vx:Math.cos(va)*vv,vz:Math.sin(va)*vv,g:5,r:.035+Math.random()*.04,o:1,v:.75,vida:.75,luz:1,c:e.c||'#ffd27a'});}
        else if(e.tipo==='derrame')part({x:x+(Math.random()-.5)*.1,y:o.g.position.y+.05,z:z+.05,vy:-1.4,vx:(Math.random()-.5)*.8,r:.07,o:.9,v:.5,c:e.c||'#bfe0f5'});}act=true;});
    parts=parts.filter(function(p){p.t+=dt;p.v-=dt;if(p.g)p.vy-=p.g*dt;p.m.position.y+=p.vy*dt;if(p.g&&p.m.position.y<.03){p.m.position.y=.03;p.vy*=-.25;p.vx*=.5;p.vz*=.5;}if(p.vx)p.m.position.x+=p.vx*dt;if(p.vz)p.m.position.z+=p.vz*dt;if(p.cono){var k=(p.m.position.y-p.cono.g.position.y)/p.cono.esc,pr=p.cono.per,R0=.1;for(var i=1;i<pr.length;i++)if(k<=pr[i][1]){R0=pr[i][0];break;}var dx=p.m.position.x-p.cx,dz=p.m.position.z-p.cz,d=Math.hypot(dx,dz)||1,mx=R0*.82*p.cono.esc;if(d>mx){p.m.position.x=p.cx+dx/d*mx;p.m.position.z=p.cz+dz/d*mx;}}
      if(p.cr)p.m.scale.setScalar(p.r+p.cr*p.t);if(p.vida)p.m.material.opacity=p.o*Math.max(0,1-p.t/p.vida);
      if(p.v<=0||(p.y1&&p.m.position.y>=p.y1)){grupo.remove(p.m);p.m.material.dispose();return false;}return true;});
    if(parts.length)act=true;
    llamas.forEach(function(f){var o=O[f.id];if(!o)return;var q=1+.05*Math.sin(ts/47)+.04*Math.sin(ts/31+1);f.g.position.set(o.g.position.x+f.dx,o.g.position.y+o.boca*o.esc+f.dy,o.g.position.z);f.a.scale.set(1/q,q,1/q);f.b.scale.set(1,2-q,1);act=true;});
    if(flujo){var h=Math.max(.01,flujo.y1-flujo.y0),r=flujo.r*(1+.08*Math.sin(ts/30));flujo.m.scale.set(r,h,r);flujo.m.position.set(flujo.x,(flujo.y1+flujo.y0)/2,flujo.z);act=true;}
    if(P.tic&&!fin&&!G.rest){if(P.tic(dt,s,L))act=true;if(!ocupado&&s.epp)avanza();}
    return act;});

  /* pantallas digitales de los aparatos */
  L.pantalla=function(id,txt){var o=O[id];if(o.pant===txt)return;o.pant=txt;if(/\d/.test(txt))U.dice(sinHtml(o.nom)+': '+txt);var q=o.partes.Pantalla||o.partes.Pantalla_Plancha;if(!q)return;
    if(!o.pl){q.geometry.computeBoundingBox();var b=q.geometry.boundingBox,w=b.max.x-b.min.x,h=b.max.y-b.min.y;o.pc=document.createElement('canvas');o.pc.width=256;o.pc.height=Math.round(256*h/w);o.pt=new T.CanvasTexture(o.pc);o.pt.encoding=T.sRGBEncoding;o.pl=new T.Mesh(new T.PlaneGeometry(w*.96,h*.92),new T.MeshBasicMaterial({map:o.pt,toneMapped:false}));o.pl.position.set((b.max.x+b.min.x)/2,(b.max.y+b.min.y)/2,b.max.z+.006);q.add(o.pl);}
    var x=o.pc.getContext('2d'),W=o.pc.width,H2=o.pc.height,f=H2*.72;x.fillStyle='#0b1f2c';x.fillRect(0,0,W,H2);x.fillStyle='#7ff0b2';x.textAlign='center';x.textBaseline='middle';do{x.font='700 '+f+'px "JetBrains Mono",monospace';f-=2;}while(x.measureText(txt).width>W*.93&&f>10);x.fillText(txt,W/2,H2*.54);o.pt.needsUpdate=true;V.vivo();};
  L.termo=function(id,t,max){var q=O[id].partes.Liq_Termometro;if(q)q.scale.y=cl(.12+1.55*t/(max||110),.05,1.7);V.vivo();};
  L.enfoca=function(id,d,dy,dx){var o=O[id],p=o.g.position;U.volver(true);V.irA({az:V.C.az*.3,el:.14,d:d||3.4,t:new T.Vector3(p.x+(dx||0),p.y+(dy==null?o.boca*o.esc*.55:dy),p.z)});};
  L.vista=function(){U.volver(false);V.vuelve();};

  /* avisos, puntaje, bitácora */
  L.aviso=function(t,tipo){U.aviso(t,tipo||'info');};
  L.error=function(t,p,crit){p=p==null?5:p;G.pts=Math.max(0,G.pts-p);G.inc.push({t:sinHtml(t),p:p});U.aviso(t,crit?'critico':'error',p);U.puntos(G.pts);};
  L.cronometro=function(sim,real,txt){var o=U.reloj(true);return V.anim(real,function(k){var q=Math.round(sim*(1-k));o.textContent=(txt?txt+' ':'')+Math.floor(q/60).toString().padStart(2,'0')+':'+(q%60).toString().padStart(2,'0');},true).then(function(){U.reloj(false);});};
  L.reloj=function(t){var o=U.reloj(t!=null);if(t!=null){o.textContent=t;U.dice(t);}};
  L.lupa=function(d){U.lupa(d);};
  L.campo=function(svg,t){U.campo(svg,t);};/* lo que se ve por el ocular: un SVG redondo sobre la escena */
  L.control=function(id,d){controles[id]=U.control(id,d);return controles[id];};
  L.sinControl=function(id){if(controles[id]){controles[id].quita();delete controles[id];}};
  L.boton=function(id,t,f){controles[id]=U.boton(t,f);};
  L.refresca=function(){U.datos();};
  L.fila=function(f){G.filas.push(f);U.datos();};
  /* medir: el estudiante escribe lo que lee. campos: [{c,rot,real,tol,dec,u} | {c,rot,op:[…],real}] */
  L.medir=async function(d){var _r=null;(d.campos||[]).forEach(function(k){if(k.res){_r=_r||{};_r[k.c]={rot:k.rot,op:k.op,real:k.real,mal:k.mal,u:k.u,dec:k.dec,tol:k.tol};}});if(_r)d=Object.assign({},d,{campos:d.campos.filter(function(k){return !k.res;})});var dx=window.innerWidth>900?(d.dx!=null?d.dx:.08*(d.dist||3.4)):0;if(d.foco)L.enfoca(d.foco,d.dist,d.dy,dx);if(d.lupa)U.lupa(d.lupa);
    (d.campos||[]).forEach(function(k){if(k.op||k.real==null||k.inc===0)return;var lu=d.lupa&&(d.lupa.u||'')===(k.u||''),i=k.inc!=null?k.inc:lu?(d.lupa.paso||.1)/2:Math.pow(10,-(k.dec||0)),n=k.ins||(lu&&d.lupa.t)||(d.foco&&O[d.foco]?sinHtml(O[d.foco].nom).replace(/ \(.*/,''):sinHtml(k.rot));if(!G.ins[n+(k.u||'')])G.ins[n+(k.u||'')]={n:n,u:k.u||'',i:i,esc:!!lu||!!k.esc};});
    var r=await U.medir(d,function(mal,n){if(n<=1)L.error(mal,2);if(d.foco)L.enfoca(d.foco,(d.dist||3.4)*.7,d.dy,dx*.7);});if(d.lupa)U.lupa(null);if(d.foco)L.vista();if(r._mal){r._mal.forEach(function(m){G.mal.push(m);});delete r._mal;}if(_r)r._r=Object.assign({},d.mas&&d.mas._r,_r);if(d.fila!==false)L.fila(Object.assign({},d.mas||{},r));return r;};

  /* interacción */
  function idx(n){for(var i=0;i<P.pasos.length;i++)if(P.pasos[i].id===n)return i;return -1;}
  function avanza(){var c=false;while(pi<P.pasos.length&&P.pasos[pi].ok(s,G)){pi++;c=true;if(P.pasos[pi]&&P.pasos[pi].al)P.pasos[pi].al(s,L);}if(c)U.paso(pi);if(pi>=P.pasos.length&&!fin){fin=true;U.fin();}}
  L.vuelve=function(n){pi=idx(n);U.paso(pi);};L.avanza=avanza;L.paso=function(){return P.pasos[pi]&&P.pasos[pi].id;};
  function marca(id,v){var o=O[id];if(!o)return;if(v&&!o.mk){var r=Math.max(.3,Math.min(1.1,o.radio))*o.esc+.08,m=new T.Mesh(new T.TorusGeometry(r,.03,8,44),new T.MeshBasicMaterial({color:v===2?'#16a34a':'#f97316'}));m.rotation.x=Math.PI/2;m.position.y=.03;m.userData.v=v;o.g.add(m);o.mk=m;}else if(!v&&o.mk){o.g.remove(o.mk);o.mk=null;}V.vivo();}
  function escoge(id){if(sel)marca(sel,0);sel=id;if(id){marca(id,1);U.mano(O[id].nom);}else U.mano(null);}
  L.suelta=function(){escoge(null);};
  async function usar(a,b){
    if(G.rest){U.aviso('Estos datos vienen de una sesión anterior. Completa el informe o empieza de nuevo para volver a medir.','info');return;}if(ocupado||fin&&!P.libre||muerto)return;escoge(null);var A=O[a],k=b?a+'>'+b:a;
    if(P.epp&&/^EPP_/.test(a)){ocupado=true;U.ocupado(true);s[a]=1;var o=O[a],p=o.g.position.clone();await V.anim(.7,function(q){o.g.position.set(p.x*(1-q),p.y+q*2.2,p.z+q*3);o.g.scale.setScalar(o.esc*(1-q*.6));});L.ver(a,false);U.epp(a);ocupado=false;U.ocupado(false);s.epp=!!(s.EPP_Bata&&s.EPP_Gafas);avanza();return;}
    if(!s.epp){L.error('Equipa primero tu bata y gafas de seguridad.',3,true);if(b)L.casa(a);return;}
    var x=P.acc[k]||(b&&(P.acc[a+'>*']||P.acc['*>'+b]));
    if(!x){U.aviso(b?'Aquí no pasa nada: <b>'+A.nom+'</b> no se usa con <b>'+O[b].nom+'</b> en esta práctica.':'<b>'+A.nom+'</b>: tómalo y llévalo a otro objeto.','info');if(b)L.casa(a);return;}
    var fuera=null;
    if(x.p){var ps=[].concat(x.p),i=ps.map(idx);if(i.indexOf(pi)<0){if(Math.min.apply(null,i)>pi)fuera=G.dis?'Eso todavía no se puede hacer. ¿Qué falta antes?':'Todavía no. Primero: '+P.pasos[pi].t;else fuera=G.dis?'Eso ya está hecho.':'Ese paso ya está hecho. Sigue con: '+(P.pasos[pi]?P.pasos[pi].t:'tu informe.');}}
    if(x.desde&&idx(x.desde)>pi)fuera=G.dis?'Eso todavía no se puede hacer. ¿Qué falta antes?':'Todavía no. Primero: '+P.pasos[pi].t;
    var e=x.antes&&x.antes(s,L,a,b);if(e){L.error(typeof e==='string'?e:e.t,e.p,e.c);if(b)L.casa(a);return;}
    if(fuera){U.aviso(fuera,'info');if(b)L.casa(a);return;}
    e=x.si&&x.si(s,L,a,b);if(e){L.error(typeof e==='string'?e:e.t,e.p,e.c);if(b)L.casa(a);return;}
    U.callaAviso();ocupado=true;U.ocupado(true);try{await x.f(s,L,a,b);}catch(er){if(!muerto)console.error(er);}ocupado=false;U.ocupado(false);if(!muerto)avanza();}
  L.usar=usar;
  function toca(id){if(!id){escoge(null);return;}
    if(sel&&sel!==id){usar(sel,id);return;}if(sel===id){escoge(null);return;}
    var x=P.acc[id];if(/^EPP_/.test(id)||x&&(!x.cuando||x.cuando(s,L))||O[id].fijo){usar(id);return;}escoge(id);}
  L.toca=toca;
  /* puntero: tocar, arrastrar objetos o girar la cámara */
  var ray=new T.Raycaster(),pt=new T.Vector2(),dn=null,plano=new T.Plane(),corteP=new T.Vector3(),dedos={};
  function apunta(e,sin){var b=V.cv.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(pt,V.cam);
    var hs=[];for(var i in O)if(O[i].hit&&i!==sin&&O[i].g.visible)hs.push(O[i].hit);hs.forEach(function(h){h.material.visible=true;});var r=ray.intersectObjects(hs,false);hs.forEach(function(h){h.material.visible=false;});
    if(!r.length)return null;/* entre los que se superponen, gana el más pequeño */var d0=r[0].distance,m=r.filter(function(q){return q.distance<d0+2.2;}).map(function(q){var g=q.object.geometry.parameters;return {id:q.object.userData.id,a:g.width*g.height*Math.pow(O[q.object.userData.id].esc,2)*(1+(q.distance-d0)*.35)};}).sort(function(a,b){return a.a-b.a;});return m[0].id;}
  function baja(e){dedos[e.pointerId]=[e.clientX,e.clientY];if(Object.keys(dedos).length===2){var k=Object.values(dedos);dn={pinza:Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1]),d:V.C.d};return;}
    dn={x:e.clientX,y:e.clientY,id:apunta(e),m:false,az:V.C.az,el:V.C.el};try{V.cv.setPointerCapture(e.pointerId);}catch(x){}}
  function mueve(e){if(dedos[e.pointerId])dedos[e.pointerId]=[e.clientX,e.clientY];
    if(!dn){if(e.pointerType==='mouse'){var h=ocupado?null:apunta(e);V.cv.style.cursor=h?'pointer':'grab';U.sobre(h);}return;}
    if(dn.pinza){var k=Object.values(dedos);if(k.length===2){V.C.d=cl(dn.d*dn.pinza/Math.max(30,Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1])),2.2,14);U.volver(true);V.vivo();}return;}
    var dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(!dn.m&&Math.hypot(dx,dy)<8)return;
    if(!dn.m){dn.m=true;var o=dn.id&&O[dn.id];dn.arr=o&&!o.fijo&&!/^EPP_/.test(dn.id)&&!ocupado&&!(fin&&!P.libre);if(dn.arr){escoge(dn.id);dn.p=o.g.position.clone();var n=new T.Vector3();V.cam.getWorldDirection(n);plano.setFromNormalAndCoplanarPoint(n,new T.Vector3(dn.p.x,dn.p.y+o.boca*o.esc*.5,dn.p.z));}}
    if(dn.arr&&O[dn.id]){var q=O[dn.id],b=apunta(e,dn.id);if(ray.ray.intersectPlane(plano,corteP)){q.g.position.set(corteP.x,Math.max(.02,corteP.y-q.boca*q.esc*.5),corteP.z);}if(b!==dn.b){if(dn.b)marca(dn.b,0);dn.b=b;if(b)marca(b,2);U.sobre(b);}V.vivo();}
    else{V.C.az=cl(dn.az-dx*.006,-1.3,1.3);V.C.el=cl(dn.el+dy*.005,.04,1.25);U.volver(true);V.vivo();}}
  function sube(e){delete dedos[e.pointerId];if(!dn)return;var d=dn;dn=null;if(d.pinza)return;if(!d.m){if(!ocupado)toca(d.id);else U.aviso('Espera a que termine este paso.','info');return;}
    if(d.arr&&O[d.id]){if(d.b){marca(d.b,0);usar(d.id,d.b);}else{escoge(null);L.casa(d.id,.4);}}}
  function rueda(e){e.preventDefault();V.C.d=cl(V.C.d*(1+Math.sign(e.deltaY)*.08),2.2,14);U.volver(true);V.vivo();}
  V.cv.onpointerdown=baja;V.cv.onpointermove=mueve;V.cv.onpointerup=sube;V.cv.onpointercancel=function(e){delete dedos[e.pointerId];if(dn&&dn.arr&&O[dn.id])L.casa(dn.id,.3);dn=null;};V.cv.onwheel=rueda;
  /* nombres sobre los objetos */
  var v3=new T.Vector3();
  V.etiquetas(function(){if(!muerto)U.nombres(O,function(o){v3.set(o.g.position.x,o.g.position.y+(o.alto+.12)*o.esc*(o.ey||1),o.g.position.z).project(V.cam);return v3.z<1?[(v3.x+1)/2,(1-v3.y)/2]:null;});});

  /* escena */
  if(P.epp!==false){P.epp=true;var ex=P.eppPos||[-.6,2.55];L.pon('EPP_Bata','EPP_Bata',ex[0],ex[1],{n:'Bata',e:.9});L.pon('EPP_Gafas','EPP_Gafas',ex[0]+(P.eppDx||1.1),ex[1]+.1,{n:'Gafas',e:.9});}
  P.escena(L,s);if(P.ensayo)LAB3D.siembra(E.muestra*31+E.n),P.ensayo(s,L);else LAB3D.siembra(E.muestra*31+E.n);if(E.rest){var sr=E.rest;for(var kr in sr.s)s[kr]=sr.s[kr];['filas','calc','inc','pts','mal','ins','muestra','fecha','resOk'].forEach(function(k){if(sr[k]!=null)G[k]=sr[k];});G.rest=true;L.ver('EPP_Bata',false);L.ver('EPP_Gafas',false);U.epp('EPP_Bata');U.epp('EPP_Gafas');}
  V.casa(Object.assign({az:0,el:.44,d:9.4,t:[0,.7,.3]},P.camara||{}));V.vuelve(.01);
  U.paso(0);U.puntos(100);
  L.fin=function(){return fin;};L.termina=function(){muerto=true;if(LAB3D.calla)LAB3D.calla();V.sinTic();V.limpiaAnim();for(var c in controles)controles[c].quita();grupo.traverse(function(q){if(q.isMesh&&q.geometry.type==='LatheGeometry')q.geometry.dispose();});V.E.remove(grupo);U.lupa(null);U.campo(null);U.reloj(false);};
  L.hayAccion=function(){return Object.keys(O).filter(function(i){return O[i].g.visible&&!O[i].adorno;});};
  return L;
}

/* ── interfaz: guía, cuaderno, informe ── */
LAB3D.iniciar=function(caja,sitio){
  raizEl=caja;LAB3D.sitio=sitio.id;LAB3D.cfg=sitio;estilos();galeria();
  window.addEventListener('hashchange',function(){var p=porId();if(p)abre(p);else galeria();});
  var p=porId();if(p)abre(p);
};
function porId(){var h=location.hash.slice(1).split('?')[0];return PRA.filter(function(p){return p.id===h;})[0];}
var ses=null;
function galeria(){if(ses){ses.termina();ses=null;}raizEl.innerHTML='';var hechas=lee('hechas',{}),g=el('div','l3-gal');
  PRA.forEach(function(p){var h=hechas[p.id],a=el('a','l3-card');a.href='#'+p.id;a.innerHTML='<img loading="lazy" alt="" src="'+BASE+'lab/'+p.id+'.webp'+VER+'"><div class="l3-card-t"><small>'+p.tema+'</small><b>'+p.titulo+'</b><span>'+p.resumen+'</span>'+(p.ref&&p.ref[0]?'<i class="l3-rep">'+p.ref[0]+'</i>':'')+'<em>'+(h!=null?'✓ Hecha · '+h+' puntos':'⏱ '+p.min+' min')+'</em></div>';a.querySelector('img').onerror=function(){this.style.display='none';};g.appendChild(a);});
  raizEl.appendChild(g);}
function abre(P){
  if(ses){ses.termina();ses=null;}
  raizEl.innerHTML='';var S=el('div','l3');raizEl.appendChild(S);
  S.innerHTML='<div class="l3-top"><a class="l3-b" href="#">← Prácticas</a><h2>'+P.titulo+'</h2><button class="l3-b" data-a="otra">↻ Empezar de nuevo</button></div>'+
   '<div class="l3-cuerpo"><div class="l3-iz" data-pantalla="'+esc(sinHtml(P.titulo))+'"><p class="l3-sr" aria-live="polite"></p><div class="l3-paso" aria-live="polite" tabindex="-1"></div><div class="l3-escena"><button class="l3-eti" data-a="nombres"></button><div class="l3-hud"><span class="l3-pts" title="Puntaje de procedimiento"></span><span class="l3-epp"></span></div><div class="l3-nom" aria-hidden="true"></div><div class="l3-campo" role="img" hidden></div><canvas class="l3-lupa" role="img" width="260" height="320" hidden></canvas><div class="l3-reloj" hidden></div><button class="l3-volver l3-b" hidden>⤢ Ver todo</button><div class="l3-aviso" role="alert"></div><div class="l3-medir" hidden></div><div class="l3-carga">Preparando el laboratorio…</div></div>'+
   '<div class="l3-ctl"></div><div class="l3-bar"><button class="l3-b" data-a="ayuda">💡 ¿Cómo lo hago?</button><button class="l3-b" data-a="colores" aria-pressed="false">🎨 Decir colores</button><details class="l3-tec"><summary class="l3-b">⌨ Con botones</summary><div><label>Toma <select data-s="a"></select></label><label>y llévalo a <select data-s="b"></select></label><button class="l3-b l3-ok" data-a="hacer">Hacer</button></div></details></div></div>'+
   '<div class="l3-de"><div class="l3-tabs" role="tablist"><button role="tab" id="l3t-guia" aria-controls="l3p-guia" data-t="guia">📋 Guía</button><button role="tab" id="l3t-datos" aria-controls="l3p-datos" data-t="datos">📓 Datos</button><button role="tab" id="l3t-informe" aria-controls="l3p-informe" data-t="informe">📝 Informe</button><button role="tab" id="l3t-part" aria-controls="l3p-part" data-t="part">🔬 Partículas</button></div><div class="l3-p" role="tabpanel" id="l3p-guia" aria-labelledby="l3t-guia" data-p="guia"></div><div class="l3-p" role="tabpanel" id="l3p-datos" aria-labelledby="l3t-datos" data-p="datos"></div><div class="l3-p" role="tabpanel" id="l3p-informe" aria-labelledby="l3t-informe" data-p="informe"></div><div class="l3-p" role="tabpanel" id="l3p-part" aria-labelledby="l3t-part" data-p="part"></div></div></div>';
  function q(x){return S.querySelector(x);}
  var esce=q('.l3-escena'),av=q('.l3-aviso'),avT=0,srT=0,verNom=lee('nombres',true)!==0,verCol=lee('colores',false),L=null,encima=null;S.querySelector('[data-a=colores]').setAttribute('aria-pressed',verCol);
  function pintaNom(){var b=q('.l3-eti');b.textContent=verNom?'🏷 Quitar nombres':'🏷 Poner nombres';b.setAttribute('aria-pressed',verNom);}pintaNom();
  if(LAB3D.botonSonido)q('.l3-bar').insertBefore(LAB3D.botonSonido(),q('.l3-tec'));
  var EN=null,modo=lee('modo','guia');/* EN: muestra, número de ensayo y ensayos anteriores */
  function tab(n){S.querySelectorAll('[data-t]').forEach(function(b){var on=b.dataset.t===n;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});S.querySelectorAll('[data-p]').forEach(function(b){b.hidden=b.dataset.p!==n;});}
  S.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){tab(b.dataset.t);};b.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();var B=[].filter.call(S.querySelectorAll('[data-t]'),function(x){return !x.hidden;}),n=e.key==='Home'?0:e.key==='End'?B.length-1:(B.indexOf(b)+d+B.length)%B.length;B[n].focus();B[n].click();};});
  /* guía */
  q('[data-p=guia]').innerHTML='<p class="l3-preg"><b>Pregunta de investigación</b><br>'+P.pregunta+'</p><details open><summary>Objetivo</summary><p>'+P.objetivo+'</p></details><details open><summary>Lo que necesitas saber</summary>'+P.fundamento+'</details><details open><summary>Seguridad en el laboratorio real</summary><ul>'+P.seguridad.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></details><h3>Procedimiento</h3><div class="l3-modo" role="group" aria-label="Modo de trabajo"><button class="l3-b" data-a="modo-guia">🧭 Paso a paso</button><button class="l3-b" data-a="modo-dis">🧠 Diseña tú</button></div><p class="l3-nota l3-modot"></p><ol class="l3-pasos">'+P.pasos.map(function(x){return '<li>'+x.t+'</li>';}).join('')+'</ol>'+(P.nota?'<p class="l3-nota">'+P.nota+'</p>':'')+(P.ref?'<details><summary>Referentes curriculares</summary><p class="l3-nota">'+(P.ref[0]?'<b>'+P.ref[0]+'.</b> ':'')+'<b>DBA de Ciencias Naturales (MEN, 2016):</b> '+P.ref[1]+'.<br><b>Estándar (MEN, 2004), resumido:</b> '+P.ref[2]+'.<br><b>Aprendizaje priorizado (SED Bogotá, 2025) relacionado:</b> '+P.ref[3]+'.</p></details>':'')+'<p class="l3-nota">Repasa el tema: '+P.enlaces.map(function(e){return '<a href="'+e[0]+'">'+e[1]+'</a>';}).join(' · ')+'</p>';
  var U={
    aviso:function(t,k,p){clearTimeout(avT);av.className='l3-aviso ver '+k;av.innerHTML=(k==='critico'?'⛔ ':k==='error'?'⚠️ ':k==='bien'?'✅ ':'')+t+(p?' <small>−'+p+' puntos</small>':'');avT=setTimeout(function(){av.className='l3-aviso';},Math.max(4500,sinHtml(t).length*75));},
    callaAviso:function(){clearTimeout(avT);av.className='l3-aviso';},
    puntos:function(n){q('.l3-pts').textContent='⭐ '+n;},
    epp:function(i){q('.l3-epp').textContent+=i==='EPP_Bata'?'🥼':'🥽';},
    paso:function(i){var x=P.pasos[i];q('.l3-paso').innerHTML=x&&EN.dis&&i>0&&!/^STATE_(CALCULO|RESULTADOS)$/.test(x.id)?'<b>Diseña tú · avance '+i+' de '+P.pasos.length+'</b> '+P.pregunta+' <small>Debes obtener: '+(P.meta||P.tabla.map(function(c){return c[1];}).join(', '))+'.</small>':x?'<b>Paso '+(i+1)+' de '+P.pasos.length+'</b> '+x.t:'<b>¡Práctica terminada!</b> Completa tu informe.';S.querySelectorAll('.l3-pasos li').forEach(function(l,j){l.className=j<i?'hecho':j===i?'ahora':'';});opciones();if(x&&x.id==='STATE_RESULTADOS'){salePantalla();datos();tab('datos');if(movil()&&!LAB3D.mudo)q('.l3-de').scrollIntoView({behavior:'smooth'});}if(x&&x.id==='STATE_CALCULO'){salePantalla();informe();tab('informe');if(movil())q('.l3-de').scrollIntoView({behavior:'smooth'});}},
    ocupado:function(v){S.classList.toggle('l3-ocupado',v);if(!v)opciones();},
    mano:function(n){if(n)U.aviso('Tienes en la mano: <b>'+n+'</b>. Toca el objeto donde lo vas a usar.','info');},
    sobre:function(i){encima=i;if(V)V.vivo(50);},
    volver:function(v){q('.l3-volver').hidden=!v;},
    reloj:function(v){var r=q('.l3-reloj');r.hidden=!v;return r;},
    boton:function(t,f){var b=el('button','l3-b l3-ok',t);b.onclick=function(){f();};q('.l3-ctl').appendChild(b);return {quita:function(){b.remove();},b:b};},
    control:function(id,d){var c=el('div','l3-slider'),i='l3-c-'+id;c.innerHTML='<label for="'+i+'">'+d.rot+'</label><input type="range" id="'+i+'" min="'+d.min+'" max="'+d.max+'" step="'+(d.paso||1)+'" value="'+(d.val||0)+'"><output></output>';var r=c.querySelector('input'),o=c.querySelector('output');function f(){var v=+r.value;o.textContent=d.fmt?d.fmt(v):v;d.f(v);if(V)V.vivo();}r.addEventListener('input',f);if(d.suelta)r.addEventListener('change',function(){d.suelta(+r.value);});o.textContent=d.fmt?d.fmt(+r.value):r.value;q('.l3-ctl').appendChild(c);return {quita:function(){c.remove();},pon:function(v){r.value=v;f();}};},
    dice:function(t){clearTimeout(srT);srT=setTimeout(function(){q('.l3-sr').textContent=t;},700);},
    campo:function(h,t){var c=q('.l3-campo');c.hidden=!h;c.innerHTML=h||'';if(h){c.setAttribute('aria-label',t||'Campo del microscopio');U.dice(t||'');}},
    lupa:lupa,datos:datos,
    medir:medir,
    nombres:function(O,pos){var N=q('.l3-nom');N.style.display='';var W=N.clientWidth,H=N.clientHeight,usa=[],puestos=[];for(var i in O){var o=O[i];if(o.adorno)continue;var e=o.el||(o.el=N.appendChild(el('span','',o.nom))),p=(verNom||encima===i)&&o.g.visible&&pos(o);var nm=o.nom+(verCol?LAB3D.colorDe(o):'');if(e.innerHTML!==nm)e.innerHTML=nm;if(!p){e.style.display='none';continue;}e.style.display='';e.classList.toggle('on',encima===i);usa.push({e:e,x:p[0]*W,y:p[1]*H,on:encima===i});}
      N.querySelectorAll('span').forEach(function(e){if(!usa.some(function(u){return u.e===e;}))e.style.display='none';});
      usa.sort(function(a,b){return b.y-a.y;});usa.forEach(function(u){var w=u.e.offsetWidth,h=u.e.offsetHeight,x=cl(u.x-w/2,2,W-w-2),y=u.y-h;for(var k=0;k<7;k++){var c=puestos.filter(function(r){return x<r[0]+r[2]&&x+w>r[0]&&y<r[1]+r[3]&&y+h>r[1];})[0];if(!c)break;y=c[1]-h-1;}y=Math.max(2,y);puestos.push([x,y,w,h]);u.e.style.transform='translate('+x+'px,'+y+'px)';});},
    fin:function(){salePantalla();L.G.fin=1;informe();tab('informe');U.aviso('Terminaste el procedimiento. Tus datos quedaron en el cuaderno: completa el informe.','bien');var h=lee('hechas',{});h[P.id]=Math.max(h[P.id]||0,L.G.pts);guarda('hechas',h);datos();if(movil())q('.l3-de').scrollIntoView({behavior:'smooth'});}
  };
  /* la tabla y el informe no caben en la pantalla completa: se sale de ella para completarlos */
  function salePantalla(){var b=S.querySelector('.l3-iz.en-pantalla>.btn-pantalla');if(b)b.click();}
  function opciones(){if(!L)return;var a=q('[data-s=a]'),b=q('[data-s=b]'),va=a.value,vb=b.value,ids=L.hayAccion();a.innerHTML=ids.map(function(i){return '<option value="'+i+'">'+esc(sinHtml(L.O[i].nom)+(verCol?LAB3D.colorDe(L.O[i]):''))+'</option>';}).join('');b.innerHTML='<option value="">(solo tocarlo)</option>'+a.innerHTML;a.value=va;b.value=vb;if(!a.value&&ids[0])a.value=ids[0];if(!b.value)b.value='';}
  /* lupa: lectura del menisco o de la escala */
  function lupa(d){var c=q('.l3-lupa');c.hidden=!d;if(!d)return;(function(){var v=typeof d.v==='function'?d.v():d.v,p=d.paso||.1,a=Math.floor(v/p+1e-6),k=Math.max(0,-Math.floor(Math.log10(p)+1e-9)),r=v/p-a,f=function(n){return coma(+(n*p).toFixed(3),k);},t=(d.t||'Lupa')+', divisiones de '+f(1)+' '+(d.u||'')+': la lectura está '+(r<.1?'sobre la marca de '+f(a):r>.9?'sobre la marca de '+f(a+1):'entre '+f(a)+' y '+f(a+1)+(Math.abs(r-.5)<.12?', en la mitad':', más cerca de '+f(r<.5?a:a+1)))+'.';c.setAttribute('aria-label',t);if(c.dataset.t!==t){c.dataset.t=t;U.dice(t);}})();var x=c.getContext('2d'),W=260,H=320,v=typeof d.v==='function'?d.v():d.v,p=d.paso||.1,px=d.px||26,M=d.may||10,yy=H*.52,ab=d.abajo;
    x.clearRect(0,0,W,H);x.fillStyle='#f3f9fd';x.fillRect(0,0,W,H);x.fillStyle=d.col||'#bfdff2';x.globalAlpha=.85;
    if(d.tipo==='termo'){x.fillStyle='#fff';x.fillRect(150,0,40,H);x.fillStyle='#c0261c';x.globalAlpha=1;x.fillRect(161,yy,18,H);}
    else if(d.tipo==='regla'){x.fillStyle='#fdfaf0';x.fillRect(96,0,154,H);x.globalAlpha=1;x.fillStyle=d.col||'#4d7c0f';x.beginPath();x.ellipse(214,yy,26,12,0,0,7);x.fill();x.strokeStyle='#0b2233';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.moveTo(140,yy);x.lineTo(250,yy);x.stroke();x.setLineDash([]);}
    else{x.beginPath();x.moveTo(96,yy-9);x.quadraticCurveTo(170,yy+9,250,yy-9);x.lineTo(250,H);x.lineTo(96,H);x.closePath();x.fill();x.globalAlpha=1;x.strokeStyle='#23506e';x.lineWidth=3;x.beginPath();x.moveTo(96,yy-9);x.quadraticCurveTo(170,yy+9,250,yy-9);x.stroke();}
    x.globalAlpha=1;x.strokeStyle='#6b8799';x.lineWidth=4;x.beginPath();x.moveTo(94,0);x.lineTo(94,H);x.moveTo(252,0);x.lineTo(252,H);x.stroke();
    var n0=Math.round(v/p);x.fillStyle=x.strokeStyle='#0b2233';x.textAlign='right';x.textBaseline='middle';
    for(var i=n0-12;i<=n0+12;i++){var y=yy+((i*p-v)/p)*px*(ab?1:-1);if(y<6||y>H-6||i<0&&!d.neg)continue;var g=i%M===0,me=M%2===0&&i%(M/2)===0;x.lineWidth=g?4:2;x.beginPath();x.moveTo(94,y);x.lineTo(94+(g?46:me?34:22),y);x.stroke();if(g){x.font='800 24px Arial';x.fillText(coma(+(i*p).toFixed(2)),86,y);}}
    x.font='700 17px Arial';x.textAlign='left';x.fillStyle='#0d4a73';x.fillText(d.t||'Lupa',8,16);if(d.u)x.fillText(d.u,8,H-14);}
  /* formulario para registrar */
  function medir(d,malo){return new Promise(function(ok){var m=q('.l3-medir'),f=el('form'),n=0,ang,iz;ang=movil(),iz=q('.l3-iz');if(ang)esce.insertAdjacentElement('afterend',m);else esce.appendChild(m);m.hidden=false;m.innerHTML='';m.appendChild(f);f.innerHTML='<b>'+(d.t||'Registra lo que observas')+'</b>'+d.campos.map(function(c,i){return '<label>'+c.rot+(c.op?'<select data-i="'+i+'"><option value="">Elige…</option>'+c.op.map(function(o){return '<option>'+o+'</option>';}).join('')+'</select>':'<span><input data-i="'+i+'" inputmode="decimal" autocomplete="off">'+(c.u?' '+c.u:'')+'</span>')+'</label>';}).join('')+'<button class="l3-b l3-ok">Anotar en el cuaderno</button><p class="l3-mal" role="alert"></p>';
    f.onsubmit=function(e){e.preventDefault();var r={},vac=null,mal=[];d.campos.forEach(function(c,i){var t=f.querySelector('[data-i="'+i+'"]'),v=t.value,z;if(vac)return;
        if(c.op){if(!v){vac='Elige una opción en «'+sinHtml(c.rot)+'».';return;}r[c.c]=v;if(c.real!=null&&v!==c.real)mal.push({q:sinHtml(c.rot),a:v,r:c.real,m:c.mal||'Observa otra vez «'+sinHtml(c.rot)+'»: no coincide con lo que se ve.'});}
        else{z=num(v);if(isNaN(z)){vac='Escribe un número en «'+sinHtml(c.rot)+'».';return;}r[c.c]=z;if(c.real!=null&&Math.abs(z-c.real)>(c.tol||0)+1e-9)mal.push({q:sinHtml(c.rot),a:v+' '+(c.u||''),r:coma(c.real,c.dec)+' '+(c.u||''),m:c.mal||'Vuelve a leer «'+sinHtml(c.rot)+'»: mira la escala con calma.'});}});
      var av=f.querySelector('.l3-mal');if(vac){av.textContent=vac;return;}
      /* primera vez: se avisa. Si el estudiante insiste, el dato queda como lo anotó y afecta sus cálculos */
      if(mal.length&&!n){n=1;malo(mal[0].m,1);av.textContent=mal[0].m+' Corrige o, si estás seguro, anótalo así: tus cálculos usarán ese dato.';f.querySelector('.l3-ok').textContent='Anotar este dato';return;}
      if(mal.length)r._mal=mal.map(function(x){return {q:(d.t?sinHtml(d.t)+' · ':'')+x.q,a:x.a.trim(),r:x.r.trim()};});
      m.hidden=true;m.innerHTML='';medir.auto=null;if(!LAB3D.mudo)enfocaGuia();ok(r);};
    medir.auto=function(){d.campos.forEach(function(c,i){var t=f.querySelector('[data-i="'+i+'"]');t.value=c.op?(c.real!=null?c.real:c.op[0]):coma(c.real,c.dec==null?null:c.dec);});f.requestSubmit();};
    var p=f.querySelector('input,select'),cu=d.foco&&verCol&&L&&L.O[d.foco];if(cu)U.dice(sinHtml(cu.nom)+LAB3D.colorDe(cu));if(p&&(q('.l3-tec').open||matchMedia('(pointer:fine)').matches))p.focus({preventScroll:true});if(ang&&!LAB3D.mudo)m.scrollIntoView({block:'nearest',behavior:'smooth'});});}
  /* al cerrar el formulario, el teclado sigue donde estaba y no al comienzo de la página */
  function enfocaGuia(){var t=q('.l3-tec').open?q('[data-a=hacer]'):q('.l3-paso');if(t)t.focus({preventScroll:true});}
  /* datos */
  function edita(){return L.paso()==='STATE_RESULTADOS'&&!L.G.resOk;}
  function control(d,i,k,rot){var id='data-r="'+i+':'+k+'" aria-label="'+esc(sinHtml(rot))+'"'+(d.no?' class="no" aria-invalid="true"':'');return d.op?'<select '+id+'><option value="">Elige…</option>'+d.op.map(function(o){return '<option'+(d.v===o?' selected':'')+'>'+o+'</option>';}).join('')+'</select>':'<span class="l3-num"><input '+id+' inputmode="decimal" autocomplete="off" value="'+esc(d.v==null?'':d.v)+'">'+(d.u?' '+d.u:'')+'</span>';}
  function una_t(F,cs,ed){return F.map(function(f,i){return '<tr>'+cs.map(function(c){var v=f[c[0]],d=f._r&&f._r[c[0]];return '<td>'+(v==null&&d&&ed===1?control(d,i,c[0],c[1]+', fila '+(i+1)):v==null&&d&&ed===2?'<i class="l3-pend">lo decides al final</i>':v==null?'—':typeof v==='number'?coma(v,c[2]):v)+'</td>';}).join('')+'</tr>';}).join('');}
  /* resultados que no son una columna: van debajo de la tabla */
  function sueltos(ed){var h='';L.G.filas.forEach(function(f,i){for(var k in f._r||{}){if(P.tabla.some(function(c){return c[0]===k;}))continue;var d=f._r[k];if(ed===1)h+='<label class="l3-con">'+d.rot+' '+control(d,i,k,d.rot)+'</label>';else if(f[k]!=null)h+='<p class="l3-con">'+d.rot+' <b>'+(typeof f[k]==='number'?coma(f[k],d.dec):f[k])+'</b></p>';}});return h?'<h3>'+(ed===1?'Con tus datos, decide':'Resultados')+'</h3>'+h:'';}
  function tabla(imp){var G=L.G,cs=P.tabla,ed=imp?0:edita()?1:G.resOk?0:2,H=EN.prev.filter(function(p){return p.filas.length;});if(!G.filas.length&&!H.length)return '<p class="l3-nota">Todavía no hay datos. Lo que registres en la práctica aparece aquí.</p>';
    return '<div class="l3-tw"><table class="l3-t"><thead><tr>'+cs.map(function(c){return '<th>'+c[1]+'</th>';}).join('')+'</tr></thead><tbody>'+H.map(function(p){return '<tr class="l3-sep"><th colspan="'+cs.length+'">'+p.rot+'</th></tr>'+una_t(p.filas,cs);}).join('')+(H.length&&G.filas.length?'<tr class="l3-sep"><th colspan="'+cs.length+'">Ensayo '+G.ensayo+'</th></tr>':'')+una_t(G.filas,cs,ed)+'</tbody></table></div>'+sueltos(ed)+(ed===1?'<p class="l3-mal" role="alert">'+(G.resAv||'')+'</p><div class="l3-fin"><button class="l3-b l3-ok" data-a="res">Revisar mis resultados</button>'+(G.resN?'<button class="l3-b" data-a="resasi">Dejarlos así</button>':'')+'</div>':'');}
  /* revisa lo que el estudiante eligió. Puede corregir o, si insiste, dejarlo: queda en «Datos por revisar» */
  function cadaRes(f){L.G.filas.forEach(function(x,i){for(var k in x._r||{})f(x,k,x._r[k],i);});}
  function revisa(asi){var G=L.G,falta=0,mal=[];cadaRes(function(f,k,d){d.no=0;if(d.v==null||String(d.v).trim()===''||!d.op&&isNaN(num(d.v))){falta++;d.no=1;return;}
      if(d.op?d.v!==d.real:Math.abs(num(d.v)-d.real)>(d.tol||0)+1e-9){d.no=1;mal.push(d);}});
    if(falta){G.resAv='Te falta'+(falta>1?'n '+falta+' casillas':' 1 casilla')+' por completar.';datos();return;}
    if(mal.length&&!asi){G.resN=(G.resN||0)+1;var m=mal[0].mal||'Vuelve a mirar los datos de esa fila.';L.error('Hay '+mal.length+(mal.length>1?' resultados que no concuerdan':' resultado que no concuerda')+' con tus datos.',2);G.resAv='Revisa las casillas en rojo. '+m;datos();return;}
    cadaRes(function(f,k,d){if(d.no)G.mal.push({q:sinHtml(d.rot)+(f[P.tabla[0][0]]!=null?' ('+sinHtml(coma(f[P.tabla[0][0]]))+')':''),a:String(d.v).trim()+(d.u?' '+d.u:''),r:coma(d.real,d.dec)+(d.u?' '+d.u:'')});f[k]=d.op?d.v:num(d.v);});G.resOk=1;G.resAv='';L.avanza();datos();informe();conserva();}
  LAB3D._res=function(){cadaRes(function(f,k,d){d.v=d.op?d.real:coma(d.real,d.dec);});revisa();};
  var SIM='<p class="l3-nota">Datos simulados por el laboratorio virtual: no son mediciones reales.</p>';
  function datos(){q('[data-p=datos]').innerHTML='<h3>Tabla de resultados</h3>'+tabla()+(L.G.filas.length?SIM:'')+grafica()+(L.G.inc.length?'<h3>Incidentes</h3><ul class="l3-inc">'+L.G.inc.map(function(i){return '<li>'+esc(i.t)+' (−'+i.p+')</li>';}).join('')+'</ul>':'');q('[data-p=datos]').querySelectorAll('[data-r]').forEach(function(t){t.oninput=t.onchange=function(){var r=t.dataset.r.split(':');L.G.filas[+r[0]]._r[r[1]].v=t.value;t.classList.remove('no');conserva();};});if(L.G.filas.length&&!L.G.fin)informe();conserva();}
  function conserva(){var G=L&&L.G;if(!G||!(G.filas.length||EN.prev.length))return;var o={muestra:EN.muestra,n:EN.n,prev:EN.prev,dis:EN.dis,t:Date.now(),fin:!!(G.fin||/^STATE_(CALCULO|RESULTADOS)$/.test(L.paso())||!L.paso()),fecha:G.fecha,filas:G.filas,calc:G.calc,inc:G.inc,pts:G.pts,mal:G.mal,ins:G.ins,resOk:G.resOk,rep:EN.rep,incs:EN.incs};try{o.s=JSON.parse(JSON.stringify(L.s,function(k,v){return typeof v==='function'||v&&typeof v==='object'&&(v.nodeType||v.isObject3D||v.quita)?undefined:v;}));}catch(e){o.s={};}guarda('ses_'+P.id,o);}
  function grafica(){var g=[].concat(P.grafica||[]).map(una).join('');if(P.curva&&(L.G.fin||!L.paso()||L.paso()==='STATE_CALCULO'))g+=una(P.curva(L.s,L.G));return g;}
  function suave(A,sx,sy){var d='M'+sx(A[0].x)+' '+sy(A[0].y),n=A.length;for(var i=0;i<n-1;i++){var a=A[Math.max(0,i-1)],b=A[i],c=A[i+1],e=A[Math.min(n-1,i+2)];d+='C'+[sx(b.x+(c.x-a.x)/6),sy(b.y+(c.y-a.y)/6),sx(c.x-(e.x-b.x)/6),sy(c.y-(e.y-b.y)/6),sx(c.x),sy(c.y)].map(function(v){return v.toFixed(1);}).join(' ');}return d;}
  function una(g){if(!g)return '';var F=g.datos||L.G.filas.map(function(f){return {x:g.x(f),y:g.y(f),s:g.serie?g.serie(f):''};}).filter(function(p){return isFinite(p.x)&&isFinite(p.y);});if(F.length<2)return '';
    var W=460,H=280,l=58,b=46,t=14,r=14,X=F.map(function(p){return p.x;}),Y=F.map(function(p){return p.y;}),x0=g.x0!=null?g.x0:Math.min.apply(0,X),x1=Math.max.apply(0,X),y0=g.y0!=null?g.y0:Math.min.apply(0,Y),y1=Math.max.apply(0,Y);if(x1===x0)x1=x0+1;if(y1===y0)y1=y0+1;
    function paso(d){var e=Math.pow(10,Math.floor(Math.log10(d/5))),m=d/5/e;return e*(m<1.5?1:m<3.5?2:m<7.5?5:10);}var px=paso(x1-x0),py=paso(y1-y0);x0=Math.floor(x0/px+1e-9)*px;x1=Math.ceil(x1/px-1e-9)*px;y0=Math.floor(y0/py+1e-9)*py;y1=Math.ceil(y1/py-1e-9)*py;
    function sx(v){return l+(W-l-r)*(v-x0)/(x1-x0);}function sy(v){return H-b-(H-b-t)*(v-y0)/(y1-y0);}function dec(p){return Math.max(0,-Math.floor(Math.log10(p)+1e-9));}
    var o='<svg class="l3-g" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Gráfica de '+esc(g.ry)+' contra '+esc(g.rx)+'">',v;for(v=x0;v<=x1+px*.01;v+=px)o+='<line x1="'+sx(v)+'" x2="'+sx(v)+'" y1="'+t+'" y2="'+(H-b)+'" stroke="#dbe5ec"/><text x="'+sx(v)+'" y="'+(H-b+16)+'" text-anchor="middle">'+coma(v,dec(px))+'</text>';for(v=y0;v<=y1+py*.01;v+=py)o+='<line x1="'+l+'" x2="'+(W-r)+'" y1="'+sy(v)+'" y2="'+sy(v)+'" stroke="#dbe5ec"/><text x="'+(l-6)+'" y="'+(sy(v)+4)+'" text-anchor="end">'+coma(v,dec(py))+'</text>';
    o+='<path d="M'+l+' '+t+'V'+(H-b)+'H'+(W-r)+'" fill="none" stroke="#33566b" stroke-width="1.6"/><text x="'+(l+(W-l-r)/2)+'" y="'+(H-8)+'" text-anchor="middle" font-weight="700">'+g.rx+'</text><text transform="translate(13 '+(t+(H-b-t)/2)+') rotate(-90)" text-anchor="middle" font-weight="700">'+g.ry+'</text>';
    if(g.banda)o+='<rect x="'+l+'" width="'+(W-l-r)+'" y="'+sy(g.banda[1])+'" height="'+(sy(g.banda[0])-sy(g.banda[1]))+'" fill="'+g.banda[2]+'" opacity=".55"/><text x="'+(l+8)+'" y="'+(sy(g.banda[1])-5)+'" font-weight="700">'+g.banda[3]+'</text>';(g.vert||[]).forEach(function(v,i){o+='<line x1="'+sx(v[0])+'" x2="'+sx(v[0])+'" y1="'+t+'" y2="'+(H-b)+'" stroke="'+v[2]+'" stroke-width="1.6" stroke-dasharray="5 4"/><text x="'+(sx(v[0])+(i%2?5:-5))+'" y="'+(t+12)+'" text-anchor="'+(i%2?'start':'end')+'" font-weight="700" fill="'+v[2]+'">'+v[1]+'</text>';});
    var ser=[];F.forEach(function(p){if(ser.indexOf(p.s)<0)ser.push(p.s);});var CO=['#1d4ed8','#b91c1c','#4d7c0f','#7e22ce','#334155'];
    ser.forEach(function(n,i){var A=F.filter(function(p){return p.s===n;}),c=CO[i%5];if(g.recta&&A.length>1){var m=0,mx=0,my=0,q1=0,q2=0;A.forEach(function(p){mx+=p.x/A.length;my+=p.y/A.length;});A.forEach(function(p){q1+=(p.x-mx)*(p.y-my);q2+=(p.x-mx)*(p.x-mx);});m=q1/(q2||1);var xa=Math.min.apply(0,A.map(function(p){return p.x;})),xb=Math.max.apply(0,A.map(function(p){return p.x;}));o+='<line x1="'+sx(xa)+'" y1="'+sy(my+m*(xa-mx))+'" x2="'+sx(xb)+'" y2="'+sy(my+m*(xb-mx))+'" stroke="'+c+'" stroke-width="2"/>';}
      else if(g.suave){A.sort(function(a,b){return a.x-b.x;});o+='<path fill="none" stroke="'+c+'" stroke-width="2" d="'+suave(A,sx,sy)+'"/>';}else if(!g.puntos){A.sort(function(a,b){return a.x-b.x;});o+='<polyline fill="none" stroke="'+c+'" stroke-width="2" points="'+A.map(function(p){return sx(p.x)+','+sy(p.y);}).join(' ')+'"/>';}
      if(!g.linea)A.forEach(function(p){o+='<circle cx="'+sx(p.x)+'" cy="'+sy(p.y)+'" r="4.5" fill="'+c+'" stroke="#fff"/>';});if(ser.length>1)o+='<text x="'+(l+10)+'" y="'+(t+14+i*15)+'" fill="'+c+'" font-weight="700">● '+n+'</text>';});
    return '<h3>'+g.t+'</h3>'+o+'</svg>';}
  /* informe */
  var AL=lee('alumno',{}),EST=estudiante();
  if(EST){AL.nombre=EST.nom;AL.curso=EST.cur;AL.codigo=EST.cod;}else delete AL.codigo;
  function campo(k,rot,pista,f){var v=L.G.txt[k]||'';return '<label class="l3-in"><b>'+rot+'</b>'+(pista?'<small>'+pista+'</small>':'')+'<textarea data-k="'+k+'" rows="'+(f||3)+'">'+esc(v)+'</textarea></label>';}
  function informe(){var G=L.G,p=q('[data-p=informe]'),lis=G.fin,h='<h3>Informe de laboratorio</h3>'+
      (EST?'<p class="l3-est">🏫 <b>Modo Estudiante</b> · '+esc(EST.nom)+' · Curso '+esc(EST.cur)+' · Código '+esc(EST.cod)+' <button type="button" class="l3-b" data-a="otroal">No soy yo</button></p>'
         :'<div class="l3-al"><input data-n="nombre" placeholder="Nombre completo" aria-label="Nombre completo" value="'+esc(AL.nombre)+'"><input data-n="curso" placeholder="Curso" aria-label="Curso" value="'+esc(AL.curso)+'"></div>')+
      campo('hip','1. Mi hipótesis','Escríbela antes de empezar y explica por qué lo crees: '+P.hipotesis,2)+(EN.dis?'<div class="l3-in"><b>Mi diseño</b><small>Escríbelo antes de tocar el mesón.</small></div>'+campo('vi','Variable independiente','Lo que vas a cambiar a propósito. Si la práctica identifica o separa sustancias, escribe qué muestras vas a comparar.',1)+campo('vd','Variable dependiente','Lo que vas a medir u observar para saber si el cambio tuvo efecto. Incluye la unidad.',1)+campo('vc','Variables controladas','Lo que debe quedar igual en todos los ensayos para que la comparación sea justa.',2)+campo('ctl','Muestra control','La muestra sin el cambio, con la que vas a comparar. Si tu práctica no la necesita, explica por qué.',1)+campo('pro','Mi procedimiento','Los pasos en orden, con cantidades.',5):'');
    if(P.calculos){h+='<div class="l3-in"><b>2. Cálculos</b>'+(lis||L.paso()==='STATE_CALCULO'?P.calculos.map(function(c,i){var ok=G.calc[i]!=null;return '<div class="l3-calc'+(ok?' ok':'')+'"><p>'+c.q(L.s,G)+'</p><span><input data-c="'+i+'" inputmode="decimal" autocomplete="off" aria-label="Respuesta" value="'+(ok?coma(G.calc[i]):'')+'"> '+(c.u||'')+' <button class="l3-b" data-cb="'+i+'">Revisar</button></span><p class="l3-res" data-cr="'+i+'">'+(ok?'✅ Correcto. '+c.sol(L.s,G):'')+'</p></div>';}).join(''):'<p class="l3-nota">Los cálculos aparecen cuando termines de medir.</p>')+'</div>';}
    h+=LAB3D.masInforme(P,L,EN)+campo('obs',(P.calculos?'3':'2')+'. Observaciones','Describe lo que viste, sin explicarlo todavía: colores, burbujas, temperatura, cambios.')+'<div class="l3-in"><b>'+(P.calculos?'4':'3')+'. Análisis</b></div>'+P.analisis.map(function(a,i){return campo('an'+i,a);}).join('')+campo('err',(P.calculos?'5':'4')+'. Fuentes de error','¿Qué pudo alejar tus datos del valor esperado? ¿Cómo lo mejorarías? Usa la dispersión, la incertidumbre o el error porcentual si los calculaste.')+campo('con',(P.calculos?'6':'5')+'. Conclusión','Responde la pregunta de investigación usando tus datos como evidencia. ¿Se cumplió tu hipótesis?')+LAB3D.rubrica(G.txt,0,P)+
      '<div class="l3-fin"><button class="l3-b l3-ok" data-a="imp">🖨 Imprimir o guardar en PDF</button><button class="l3-b" data-a="doc">⬇ Descargar para Word</button><button class="l3-b" data-a="envia"'+(navigator.canShare?'':' hidden')+'>📤 Enviar al docente</button></div><p class="l3-nota l3-falta"></p>';
    p.innerHTML=h;
    p.querySelectorAll('[data-k]').forEach(function(t){t.oninput=function(){G.txt[t.dataset.k]=t.value;guarda('txt_'+P.id,G.txt);};});
    p.querySelectorAll('[data-n]').forEach(function(t){t.oninput=function(){AL[t.dataset.n]=t.value;guarda('alumno',AL);};});
    var ot=p.querySelector('[data-a=otroal]');if(ot)ot.onclick=function(){sinEstudiante();EST=null;delete AL.codigo;AL.nombre='';AL.curso='';guarda('alumno',AL);informe();};
    p.querySelectorAll('[data-cb]').forEach(function(b){b.onclick=function(){var i=+b.dataset.cb,c=P.calculos[i],v=num(p.querySelector('[data-c="'+i+'"]').value),o=p.querySelector('[data-cr="'+i+'"]'),R=c.r(L.s,G);if(isNaN(v)){o.textContent='Escribe un número.';return;}
        var cs=c.cs===undefined?3:c.cs,nn=[].concat(cs||3),nf=Math.max(nn[0],Math.min(nn[nn.length-1],cifras(p.querySelector('[data-c="'+i+'"]').value)[0])),ok=Math.abs(v-R)<=Math.max(Math.abs(R)*(c.tol||.02)+(c.abs||0),cs?.5001*Math.pow(10,Math.floor(Math.log10(Math.abs(R)))-nf+1):0);
        if(ok&&cs){var kf=cifras(p.querySelector('[data-c="'+i+'"]').value),lo=[].concat(cs)[0],hi=[].concat(cs).pop();if(kf[1]<lo||kf[0]>hi){o.textContent='📏 El valor está bien. Ahora escríbelo con '+(lo===hi?lo:lo+' o '+hi)+' cifras significativas: el resultado no puede ser más preciso que tus datos.';return;}}
        if(ok){G.calc[i]=v;b.closest('.l3-calc').classList.add('ok');o.innerHTML='✅ Correcto. '+c.sol(L.s,G);L.avanza();conserva();}
        else{c.van=(c.van||0)+1;o.innerHTML='🔎 '+c.pista+(c.van>1&&c.pista2?' '+c.pista2:'');if(!c.vio){L.error('El cálculo no coincide con tus datos.',2);}if(c.mal)c.mal(L);}};});
    p.querySelector('[data-a=imp]').onclick=imprime;p.querySelector('[data-a=doc]').onclick=function(){word();};p.querySelector('[data-a=envia]').onclick=function(){word(true);};LAB3D.masInformeListo(p,P,L,EN,function(){conserva();informe();},function(){EN.prev.push({rot:'Ensayo '+EN.n,n:EN.n,filas:L.G.filas,val:P.rep?L.G.calc[P.rep.i]:null});EN.n++;EN.rep=null;arranca(true);tab('guia');},conserva);}
  function faltan(){var G=L.G,f=[];if(!AL.nombre)f.push('tu nombre');['hip','obs','con'].forEach(function(k){if(!(G.txt[k]||'').trim())f.push({hip:'la hipótesis',obs:'las observaciones',con:'la conclusión'}[k]);});P.analisis.forEach(function(a,i){if(!(G.txt['an'+i]||'').trim())f.push('la pregunta de análisis '+(i+1));});if(!(G.txt.err||'').trim())f.push('las fuentes de error');if(EN.dis)[['vi','la variable independiente'],['vd','la variable dependiente'],['vc','las variables controladas'],['ctl','la muestra control'],['pro','tu procedimiento']].forEach(function(k){if(!(G.txt[k[0]]||'').trim())f.push(k[1]);});if(!G.fin)f.push('terminar el procedimiento');return f;}
  function hoja(){var G=L.G;function t(k){return '<p>'+(esc(G.txt[k]||'').replace(/\n/g,'<br>')||'______________________________________________')+'</p>';}
    return '<div class="l3-hoja"><div class="l3-cab"><div><b>'+LAB3D.cfg.nombre+'</b> · Laboratorio virtual</div><div>'+G.fecha+' · Muestra n.º '+G.muestra+(EN.n>1?' · '+EN.n+' ensayos':'')+'</div></div><h1>Informe: '+P.titulo+'</h1><p><b>Estudiante:</b> '+esc(AL.nombre||'____________________')+' &nbsp; <b>Curso:</b> '+esc(AL.curso||'______')+(AL.codigo?' &nbsp; <b>Código:</b> '+esc(AL.codigo):'')+' &nbsp; <b>Procedimiento:</b> '+G.pts+' de 100 puntos</p><h2>Pregunta de investigación</h2><p>'+P.pregunta+'</p><h2>Objetivo</h2><p>'+P.objetivo+'</p><h2>Hipótesis</h2>'+t('hip')+'<h2>Materiales y reactivos</h2><p>'+P.materiales+'</p><h2>Seguridad y residuos</h2><ul>'+P.seguridad.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>'+(EN.dis?'<h2>Diseño del experimento</h2><p><b>Variable independiente</b></p>'+t('vi')+'<p><b>Variable dependiente</b></p>'+t('vd')+'<p><b>Variables controladas</b></p>'+t('vc')+'<p><b>Muestra control</b></p>'+t('ctl')+'<h2>Procedimiento diseñado por el estudiante</h2>'+t('pro')+(G.fin?'<h2>Procedimiento de referencia</h2>':''):'<h2>Procedimiento</h2>')+(EN.dis&&!G.fin?'':'<ol>'+P.pasos.filter(function(x){return !x.oculto;}).map(function(x){return '<li>'+x.t+'</li>';}).join('')+'</ol>')+'<h2>Resultados</h2>'+tabla(1)+SIM+grafica()+(P.nota?'<p><small>'+P.nota+'</small></p>':'')+
      (P.calculos?'<h2>Cálculos</h2>'+(!G.fin&&L.paso()&&L.paso()!=='STATE_CALCULO'?'<p>Los cálculos se hacen al terminar de medir.</p>':P.calculos.map(function(c,i){return '<p>'+c.q(L.s,G)+'<br><b>Respuesta:</b> '+(G.calc[i]!=null?coma(G.calc[i])+' '+(c.u||''):'sin resolver')+'</p>';}).join('')):'')+
      LAB3D.masHoja(P,L,EN)+'<h2>Observaciones</h2>'+t('obs')+'<h2>Análisis</h2>'+P.analisis.map(function(a,i){return '<p><b>'+(i+1)+'. '+a+'</b></p>'+t('an'+i);}).join('')+'<h2>Fuentes de error</h2>'+t('err')+(G.inc.length?'<p><small>Incidentes durante la práctica: '+G.inc.map(function(i){return esc(i.t);}).join(' · ')+'</small></p>':'')+'<h2>Conclusión</h2>'+t('con')+LAB3D.rubrica(G.txt,1,P)+'</div>';}
  function avisaFalta(){var f=faltan();q('.l3-falta').textContent=f.length?'Todavía te falta: '+f.join(', ')+'.':'';}
  function imprime(){avisaFalta();var h=document.getElementById('l3-impreso')||document.body.appendChild(el('div'));h.id='l3-impreso';h.innerHTML=hoja();document.body.classList.add('l3-imprime');var f=function(){document.body.classList.remove('l3-imprime');window.removeEventListener('afterprint',f);};window.addEventListener('afterprint',f);window.print();setTimeout(f,60000);}
  /* Word no dibuja SVG: cada gráfica se pasa a imagen */
  function aPng(x){return new Promise(function(ok){var v=(x.getAttribute('viewBox')||'0 0 600 360').split(/[ ,]+/),w=+v[2],h=+v[3],k=x.cloneNode(true);k.setAttribute('xmlns','http://www.w3.org/2000/svg');k.setAttribute('width',w*2);k.setAttribute('height',h*2);var i=new Image();
    i.onload=function(){var c=document.createElement('canvas');c.width=w*2;c.height=h*2;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);x.outerHTML='<p><img width="'+Math.min(w,560)+'" src="'+c.toDataURL('image/png')+'"></p>';ok();};
    i.onerror=function(){x.outerHTML='<p>[Haz aquí la gráfica a partir de la tabla.]</p>';ok();};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(k));});}
  async function word(envia){avisaFalta();var g=hoja(),d=el('div','',g);await Promise.all([].map.call(d.querySelectorAll('svg'),aPng));
    var b=new Blob(['\ufeff<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Arial;font-size:11pt}h1{font-size:16pt}h2{font-size:12.5pt;color:#0d4a73}table{border-collapse:collapse}td,th{border:1px solid #888;padding:4px 7px}</style></head><body>'+d.innerHTML+'</body></html>'],{type:'application/msword'});
    if(envia){try{var fi=new File([b],'informe-'+P.id+'-'+(AL.nombre||'estudiante').trim().replace(/[^\wáéíóúñ]+/gi,'-')+'.doc',{type:'application/msword'});if(navigator.canShare({files:[fi]})){await navigator.share({files:[fi],title:'Informe: '+sinHtml(P.titulo)});return;}}catch(x){if(x&&x.name==='AbortError')return;}q('.l3-falta').textContent='Este navegador no puede enviar archivos: se descargó el informe para que lo adjuntes.';}
    var a=el('a');a.href=URL.createObjectURL(b);a.download='informe-'+P.id+'.doc';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},5000);}
  LAB3D._hoja=hoja;
  /* botones */
  S.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||!L)return;var a=b.dataset.a;
    if(a==='otra'){if(L.G.filas.length&&!confirm('Vas a empezar con otra muestra. Se borran las mediciones de esta práctica, no los textos de tu informe.'))return;guarda('ses_'+P.id,null);EN=nuevo();arranca();}
    else if(a==='modo-guia'||a==='modo-dis'){modo=a==='modo-dis'?'dis':'guia';guarda('modo',modo);if(L.G.filas.length){pintaModo();U.aviso('El cambio de modo se aplica al empezar de nuevo.','info');return;}EN.dis=modo==='dis';arranca(true);}
    else if(a==='sigue'){var g0=EN.guardada;q('.l3-recu').remove();EN={muestra:g0.muestra,n:g0.n,prev:g0.prev||[],dis:g0.dis,rep:g0.rep,incs:g0.incs};if(g0.fin)EN.rest=g0;else EN.prev.push({rot:'Ensayo interrumpido (se recargó la página)',filas:g0.filas});arranca(true);EN.rest=null;if(!g0.fin){L.G.pts=g0.pts==null?100:g0.pts;L.G.inc=g0.inc||[];U.puntos(L.G.pts);datos();}}
    else if(a==='olvida'){guarda('ses_'+P.id,null);q('.l3-recu').remove();}
    else if(a==='nombres'){verNom=!verNom;guarda('nombres',verNom?1:0);pintaNom();V.vivo();}
    else if(a==='colores'){verCol=!verCol;guarda('colores',verCol);opciones();b.setAttribute('aria-pressed',verCol);if(verCol&&!verNom)S.querySelector('[data-a=nombres]').click();V.vivo();}
    else if(a==='res'||a==='resasi')revisa(a==='resasi');
    else if(a==='ayuda'){if(L.G.dis&&L.paso())L.error('Pediste una pista del procedimiento.',2);var x=P.pasos.filter(function(y){return y.id===L.paso();})[0];U.aviso(x?(x.ay||x.t):'Ya terminaste: completa el informe.','info');(x&&Array.isArray(x.haz)?x.haz:[]).slice(0,1).forEach(function(h){if(typeof h==='string')h.split('>').forEach(function(i){var o=L.O[i];if(!o)return;var g=o.g,e0=o.esc;V.anim(1.4,function(k){g.scale.setScalar(e0*(1+.12*Math.abs(Math.sin(k*Math.PI*3))));},true).then(function(){g.scale.setScalar(e0);});});});}
    else if(a==='hacer'){var o=q('[data-s=a]').value,d=q('[data-s=b]').value;if(o===d)d='';if(L.O[o]&&!d&&!P.acc[o]&&!/^EPP_/.test(o)&&!L.O[o].fijo){U.aviso('Elige también a dónde llevas <b>'+L.O[o].nom+'</b>.','info');return;}if(movil()&&!LAB3D.mudo)esce.scrollIntoView({block:'nearest',behavior:'smooth'});L.usar(o,d||undefined);}});
  q('.l3-volver').onclick=function(){L.vista();};
  function nuevo(){var h=/muestra=(\d+)/.exec(location.hash);return {muestra:h?+h[1]:Math.floor(1000+Math.random()*9000),n:1,prev:[],dis:modo==='dis'};}
  function pintaModo(){var d=EN.dis;q('[data-a=modo-guia]').setAttribute('aria-pressed',!d);q('[data-a=modo-dis]').setAttribute('aria-pressed',d);q('.l3-pasos').hidden=d;q('.l3-modot').textContent=d?'No verás los pasos. Escribe tu hipótesis, tus variables y tu procedimiento en la pestaña Informe, y luego haz la práctica. El simulador sigue un orden fijo: si tu orden es distinto, compáralos y explica la diferencia en el informe. Pedir una pista resta 2 puntos.':'Sigue los pasos en orden. Si quieres planear tú el experimento, elige «Diseña tú».';}
  function recupera(){var g=lee('ses_'+P.id,null);if(!g||!g.filas||!(g.filas.length||(g.prev||[]).length)||Date.now()-g.t>12096e5)return;EN.guardada=g;var d=el('div','l3-recu','<span>📌 Tienes datos guardados de esta práctica ('+g.fecha+', muestra n.º '+g.muestra+').'+(g.fin?'':' No habías terminado: tus datos y tu puntaje se conservan, y repites el procedimiento con la misma muestra.')+'</span> <button class="l3-b l3-ok" data-a="sigue">'+(g.fin?'Seguir con ellos':'Conservarlos y repetir')+'</button> <button class="l3-b" data-a="olvida">Empezar de cero</button>');S.insertBefore(d,S.children[1]);}
  EN=nuevo();
  function arranca(sigue){if(ses)ses.termina();q('.l3-ctl').innerHTML='';q('.l3-nom').innerHTML='';q('.l3-medir').hidden=true;q('.l3-epp').textContent='';av.className='l3-aviso';q('.l3-volver').hidden=true;L=null;
    ses=L=Sesion(P,U,EN);LAB3D.s=L;pintaModo();if(EN.rest){L.G.fin=EN.rest.fin&&!P.calculos;L.avanza();}datos();informe();opciones();}
  tab('guia');
  cargar().then(function(){if(!S.isConnected)return;q('.l3-carga').remove();V=Vista(esce);V.tam();arranca();if(!LAB3D.mudo)recupera();LAB3D.montaParticulas(S,P,function(){return L;},tab);if(window.PANTALLA_MONTAR)window.PANTALLA_MONTAR();window.scrollTo({top:Math.max(0,(acuesta()?q('.l3-cuerpo').getBoundingClientRect().top-4:S.getBoundingClientRect().top-60)+window.scrollY)});},function(){q('.l3-carga').innerHTML='No se pudo cargar el laboratorio. Revisa tu conexión y vuelve a abrir la página.';}).catch(function(e){console.error(e);var c=q('.l3-carga')||esce.appendChild(el('div','l3-carga'));c.innerHTML='Este dispositivo no puede mostrar gráficos 3D (WebGL). Prueba con otro navegador o activa la aceleración gráfica.';});
  LAB3D._medir=function(){return medir.auto;};
}
/* prueba automática: hace cada paso con su solución (la usa herramientas/probar-laboratorio.js) */
LAB3D.auto=async function(alPaso){var L=LAB3D.s,P=porId(),t0=performance.now(),lim=LAB3D.limite||60000;function dor(ms){return new Promise(function(r){setTimeout(r,ms);});}
  async function libre(){for(;;){if(performance.now()-t0>lim)throw new Error('se detuvo en '+L.paso());var m=LAB3D._medir();if(m){m();await dor(10);continue;}if(!raizEl.querySelector('.l3-ocupado'))return;await dor(15);}}
  while(!L.fin()){var id=L.paso(),x=P.pasos.filter(function(y){return y.id===id;})[0];if(alPaso)await alPaso(id);var H=typeof x.haz==='function'?x.haz(L.s):x.haz;if(!H)throw new Error('sin haz: '+id);
    for(var i=0;i<H.length;i++){var h=H[i];if(typeof h==='string'){var q=h.split('>');if(!L.O[q[0]]||(q[1]&&!L.O[q[1]]))throw new Error('no existe '+h);L.toca(q[0]);if(q[1])L.toca(q[1]);await dor(5);await libre();}
      else if(h.res){LAB3D._res();await dor(5);}
      else if(h.calc){LAB3D.cal=1;P.calculos.forEach(function(c,j){var n=raizEl.querySelector('[data-c="'+j+'"]');if(!n)return;var cf=c.cs===undefined?3:c.cs;n.value=coma(cf?Number(c.r(L.s,L.G)).toPrecision([].concat(cf).pop()):+c.r(L.s,L.G).toPrecision(5));if(/e/.test(n.value))n.value=coma(+n.value.replace(',','.'));raizEl.querySelector('[data-cb="'+j+'"]').click();});await dor(5);}
      else{h.f(L.s,L);while(h.hasta&&!h.hasta(L.s)){if(performance.now()-t0>lim)throw new Error('control detenido en '+id);var md=LAB3D._medir();if(md)md();await dor(10);}if(h.luego)h.luego(L.s,L);await dor(5);await libre();}}
    if(L.paso()===id&&!L.fin()){await dor(60);await libre();if(L.paso()===id&&!L.fin())throw new Error('el paso no avanza: '+id);}}
  return {pts:L.G.pts,filas:L.G.filas,inc:L.G.inc,calc:L.G.calc};};

LAB3D.estilos=estilos;LAB3D.lee=lee;LAB3D.guarda=guarda;LAB3D.el=el;LAB3D.esc=esc;LAB3D.num=num;LAB3D.sinHtml=sinHtml;
function estilos(){if(document.getElementById('l3-css'))return;var c=el('style');c.id='l3-css';c.textContent=
'.l3 [hidden]{display:none!important}body:has(.l3) #tts-float-btn,body:has(.l3) .menu-float-btn,body:has(.l3) #text-zoom-widget{display:none!important}.l3-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}.l3-card{display:flex;flex-direction:column;background:var(--surf,#fff);color:var(--tx,#0d2d42);border:1.5px solid var(--brd,#d0e0ea);border-radius:14px;overflow:hidden;text-decoration:none}.l3-card:hover,.l3-card:focus-visible{border-color:#0d4a73;outline:none;box-shadow:0 4px 14px rgba(13,74,115,.16)}.l3-card img{width:100%;aspect-ratio:16/10;object-fit:cover;background:#dfeaf2}.l3-card-t{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px;flex:1}.l3-card small{color:var(--tx2,#476274);font-size:.78rem}.l3-card b{font-size:1.02rem;line-height:1.25}.l3-card span{font-size:.88rem;line-height:1.45;flex:1}.l3-card em{font-style:normal;font-size:.8rem;font-weight:700;color:var(--tx2,#476274)}'+
'.l3-top{display:flex;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap}.l3-top h2{flex:1;font-size:1.25rem;line-height:1.25;margin:0;min-width:200px}.l3-b{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:8px 14px;border-radius:10px;border:1.5px solid var(--brd,#b9ccd8);background:var(--surf,#fff);color:var(--tx,#0d2d42);font-family:inherit;font-weight:600;font-size:.88rem;line-height:1.1;cursor:pointer;text-decoration:none}.l3-b:hover{border-color:#0d4a73}.l3-b:focus-visible,.l3 select:focus-visible,.l3 input:focus-visible,.l3 textarea:focus-visible{outline:3px solid #60a5fa;outline-offset:1px}.l3-ok{background:#0d4a73;color:#fff;border-color:#0d4a73}.l3-b[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px #0d4a73;border-color:#0d4a73}.l3-sr{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.l3-paso:focus{outline:none}.l3-paso:focus-visible{outline:3px solid #60a5fa;outline-offset:1px}.l3-iz{position:relative}'+
'.l3-cuerpo{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr);gap:16px;align-items:start}.l3-iz{min-width:0;background:var(--surf,#fff);border:1.5px solid var(--brd,#d0e0ea);border-radius:14px;padding:10px}.l3-paso{font-size:.98rem;line-height:1.45;padding:4px 6px 10px;color:var(--tx,#0d2d42);min-height:3.4em}.l3-paso>b:first-child{display:block;font-size:.8rem;color:#0d4a73}'+
'.l3-escena{position:relative;border-radius:10px;overflow:hidden;background:#dfeaf2;min-height:260px;user-select:none;-webkit-user-select:none}.l3-cv{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab}.l3-ocupado .l3-cv{cursor:progress}.l3-carga{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;color:#0d2d42}'+
'.l3-hud{position:absolute;top:8px;right:8px;display:flex;gap:6px;pointer-events:none;z-index:3}.l3-hud span:not(:empty){background:rgba(255,255,255,.92);color:#0d2d42;border-radius:8px;padding:4px 9px;font-weight:700;font-size:.9rem}.l3-nom{position:absolute;inset:0;pointer-events:none;overflow:hidden}.l3-nom span{position:absolute;left:0;top:0;background:rgba(255,255,255,.88);color:#0d2d42;font-size:.74rem;font-weight:600;line-height:1.2;padding:2px 7px;border-radius:6px;white-space:nowrap}.l3-nom span.on{background:#0d4a73;color:#fff;z-index:2}'+
'.l3-campo{position:absolute;left:8px;top:8px;bottom:52px;aspect-ratio:1;max-width:min(64%,560px);z-index:3;display:flex;align-items:center}.l3-campo svg{width:100%;aspect-ratio:1;display:block;border-radius:50%;border:5px solid #1c252c;background:#f6f1e6}@media(max-width:900px){.l3-campo{max-width:calc(100% - 16px);right:8px;margin:auto}}@media (orientation:landscape) and (max-height:500px){.l3-campo{max-width:44%;right:auto;margin:0}}'+
'.l3-lupa{position:absolute;left:8px;top:8px;width:min(34%,190px);height:auto;border:3px solid #0d4a73;border-radius:12px;background:#fff;z-index:3}.l3-reloj{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#0b1f2c;color:#7ff0b2;font:700 1.15rem/1 "JetBrains Mono",monospace;padding:9px 14px;border-radius:9px;z-index:3;white-space:nowrap}.l3-volver{position:absolute;right:8px;bottom:8px;z-index:3}'+
'.l3-aviso{position:absolute;left:10px;right:10px;bottom:10px;padding:11px 14px;border-radius:10px;font-size:.93rem;line-height:1.4;background:#0d2d42;color:#fff;opacity:0;transform:translateY(8px);transition:opacity .2s,transform .2s;pointer-events:none;z-index:5}.l3-aviso.ver{opacity:1;transform:none}.l3-aviso.error{background:#9a3412}.l3-aviso.critico{background:#b91c1c}.l3-aviso.bien{background:#166534}.l3-aviso small{opacity:.9;font-weight:700}'+
'.l3-medir{position:absolute;right:10px;top:50px;width:min(290px,62%);max-height:calc(100% - 60px);overflow:auto;background:#fff;color:#0d2d42;border-radius:12px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.28);z-index:6}.l3-medir form{display:flex;flex-direction:column;gap:9px;font-size:.88rem;line-height:1.35}.l3-medir label{display:flex;flex-direction:column;gap:3px;font-weight:600}.l3-medir input,.l3-medir select,.l3 .l3-calc input,.l3-al input,.l3-tec select{font:inherit;font-size:1rem;padding:7px 9px;border:1.5px solid #64748b;border-radius:8px;background:#fff;color:#0d2d42;max-width:100%}.l3-medir input{width:110px;margin-right:6px}.l3-mal{color:#b91c1c;font-weight:600;margin:0}.l3-mal:empty{display:none}'+
'.l3-ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.l3-ctl:not(:empty){padding:12px 4px 2px}.l3-slider{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;flex:1 1 320px;font-size:.92rem;font-weight:600}.l3-slider input{width:100%;height:30px;accent-color:#0d4a73}.l3-slider output{min-width:5.5em;text-align:right;font-family:"JetBrains Mono",monospace}.l3-bar{display:flex;flex-wrap:wrap;gap:8px;padding-top:10px}.l3-tec summary{list-style:none}.l3-tec summary::-webkit-details-marker{display:none}.l3-tec[open]{flex-basis:100%}.l3-tec>div{display:flex;flex-wrap:wrap;gap:10px;align-items:end;padding:10px 0 2px}.l3-tec label{display:flex;flex-direction:column;font-size:.82rem;font-weight:600;gap:3px}'+
'.l3-de{background:var(--surf,#fff);border:1.5px solid var(--brd,#d0e0ea);border-radius:14px;color:var(--tx,#0d2d42);min-width:0;max-height:calc(100vh - 90px);overflow:auto;position:sticky;top:60px}.l3-tabs{display:flex;position:sticky;top:0;background:var(--surf,#fff);border-bottom:1.5px solid var(--brd,#d0e0ea);z-index:1}.l3-tabs button{flex:1;min-height:46px;border:0;background:none;font:700 .92rem/1 inherit;font-family:inherit;color:var(--tx2,#476274);cursor:pointer;border-bottom:3px solid transparent}.l3-tabs .on{color:#0d4a73;color:var(--tx,#0d4a73);border-color:#0d4a73}.l3-p{padding:14px 16px 18px;font-size:.93rem;line-height:1.55}.l3-p h3{font-size:1.02rem;margin:14px 0 6px}.l3-p h3:first-child{margin-top:0}.l3-p details{border-top:1px solid var(--brd,#d0e0ea);padding:8px 0}.l3-p summary{font-weight:700;cursor:pointer}.l3-tec>summary{cursor:pointer}.l3-p ul,.l3-p ol{padding-left:1.25em;margin:6px 0}.l3-p li{margin:4px 0}.l3-p p{margin:6px 0}.l3-preg{background:#eaf3f9;color:#0d2d42;border-radius:10px;padding:10px 12px}'+
'.l3-pasos .hecho{color:var(--tx2,#5c7687)}.l3-pasos .hecho::marker{content:"✓  ";color:#166534;font-weight:800}.l3-pasos .ahora{font-weight:700}.l3-nota{font-size:.84rem;color:var(--tx2,#476274)}.l3-tw{overflow-x:auto}.l3-t{border-collapse:collapse;width:100%;font-size:.86rem}.l3-t th,.l3-t td{border:1px solid var(--brd,#b9ccd8);padding:5px 7px;text-align:left}.l3-t th{background:#eaf3f9;color:#0d2d42}.l3-g{width:100%;max-width:520px;background:#fff;border-radius:8px}.l3-g text{font:11.5px Outfit,Arial,sans-serif;fill:#26475c}.l3-inc{font-size:.86rem}'+
'.l3-figs{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.l3-figs figure{margin:0;flex:1 1 150px;background:#fff;border:1px solid #c9d8e2;border-radius:10px;padding:6px 6px 8px;text-align:center}.l3-figs svg{max-width:100%;height:auto;font:700 13px "JetBrains Mono",monospace}.l3-figs svg text{text-anchor:middle;dominant-baseline:middle}.l3-figs svg line{stroke-width:1.6;stroke-linecap:round}.l3-figs figcaption{font-size:.8rem;color:#26475c;line-height:1.3}'+
'.l3-est{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--ok-b,#dbf1eb);border:1.5px solid var(--ok,#009E73);border-radius:12px;padding:8px 12px;margin-bottom:8px;font-size:.92rem}.l3-est .l3-b{min-height:32px;padding:4px 10px;font-size:.82rem;margin-left:auto}'+
'.l3-al{display:grid;grid-template-columns:2fr 1fr;gap:8px;margin-bottom:8px}.l3-al input{min-width:0;width:100%}.l3-in{display:block;margin:12px 0}.l3-in small{display:block;color:var(--tx2,#476274);font-size:.82rem;line-height:1.4;margin:2px 0 4px}.l3-in textarea{width:100%;font:inherit;font-size:.95rem;padding:8px 10px;border:1.5px solid #64748b;border-radius:8px;background:#fff;color:#0d2d42;resize:vertical}.l3-calc{border:1px solid var(--brd,#b9ccd8);border-radius:10px;padding:8px 11px;margin:8px 0}.l3-calc.ok{border-color:#166534}.l3-calc input{width:120px}.l3-res{font-size:.88rem}.l3-res:empty{display:none}.l3-fin{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}'+
'.l3-eti{position:absolute;left:8px;bottom:8px;z-index:4;min-height:34px;border:0;border-radius:8px;padding:4px 10px;background:rgba(13,74,115,.92);color:#fff;font:700 .8rem/1 inherit;font-family:inherit;cursor:pointer}.l3-eti:focus-visible{outline:3px solid #60a5fa}.l3-pend{color:var(--tx2,#5c7687);font-size:.8rem}.l3-t td select,.l3-t td input,.l3-con select,.l3-con input{font:inherit;font-size:.92rem;min-height:38px;padding:5px 7px;border:1.5px solid #64748b;border-radius:8px;background:#fff;color:#0d2d42;max-width:100%}.l3-t td select{min-width:112px}.l3-t td input,.l3-con input{width:84px}.l3-num{white-space:nowrap}@media(max-width:560px){.l3-t td:last-child:has([data-r]){position:sticky;right:0;background:var(--surf,#fff);box-shadow:-3px 0 6px rgba(13,45,66,.14)}}.l3 .no{border-color:#b91c1c!important;background:#fef2f2!important}.l3-con{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:8px 0;font-weight:600}p.l3-con{font-weight:400}'+
'.l3-iz.en-pantalla{padding:10px 14px!important}.l3-iz.en-pantalla .l3-escena{flex:1;min-height:0;height:auto!important}.l3-iz.en-pantalla .l3-paso{min-height:0}'+
'@media(max-width:900px){.l3-cuerpo{grid-template-columns:minmax(0,1fr)}.l3-de{position:static;max-height:none}.l3-nom span{font-size:.66rem;padding:1px 5px}.l3-top h2{order:3;flex-basis:100%}.l3-medir{position:static;width:auto;max-height:none;margin-top:8px;border:1.5px solid #0d4a73;box-shadow:none;scroll-margin:70px 0 12px}.l3-escena{scroll-margin-top:64px}}'+
'@media (orientation:landscape) and (max-height:500px){body:has(.l3) .site-nav,body:has(.l3) .cn-nav,body:has(.l3) header{position:static!important}body:has(.l3) .bot-nav{display:none!important}.l3-iz>.btn-pantalla{position:absolute;right:8px;top:6px;z-index:4;margin:0;font-size:.72rem;min-height:30px;padding:4px 10px}.l3-iz:not(.en-pantalla) .l3-paso{padding-right:150px}.l3-nom span{font-size:.64rem;padding:1px 5px}.l3-tabs button{min-height:38px;font-size:.78rem;padding:2px}.l3-cuerpo{grid-template-columns:minmax(0,1.55fr) minmax(250px,1fr);gap:10px}.l3-iz{padding:6px 8px}.l3-paso{font-size:.86rem;line-height:1.3;min-height:0;padding:2px 4px 6px}.l3-top{margin-bottom:6px;gap:8px;flex-wrap:nowrap}.l3-top h2{order:0;flex:1;font-size:1rem;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l3-top .l3-b{min-height:36px;padding:6px 10px;font-size:.8rem}.l3-de{position:sticky;top:4px;max-height:calc(100vh - 8px);max-height:calc(100dvh - 8px)}.l3-medir{position:absolute;right:6px;top:6px;margin:0;width:min(270px,58%);max-height:calc(100% - 12px);border:0;box-shadow:0 6px 24px rgba(0,0,0,.28);padding:9px 11px}.l3-medir form{gap:6px;font-size:.82rem}.l3-aviso{font-size:.82rem;padding:7px 10px;bottom:6px}.l3-bar{padding-top:6px;gap:6px}.l3-bar .l3-b{min-height:36px;padding:6px 10px;font-size:.8rem}.l3-iz.en-pantalla{padding:4px 8px!important}.l3-iz.en-pantalla .l3-bar{flex-wrap:nowrap;overflow-x:auto}.l3-iz.en-pantalla .l3-escena{min-height:150px}}'+
'#l3-impreso{display:none}.l3-hoja{font-family:Outfit,Arial,sans-serif;color:#000;font-size:10.5pt;line-height:1.45}.l3-hoja h1{font-size:17pt;margin:8px 0}.l3-hoja h2{font-size:12pt;margin:12px 0 3px;color:#0d4a73;break-after:avoid}.l3-hoja h3{font-size:11pt;margin:8px 0 3px}.l3-hoja p{margin:3px 0}.l3-hoja .l3-tw{overflow:visible}.l3-hoja table{width:99.5%}.l3-hoja ul{padding-left:18px;margin:3px 0}.l3-hoja ol{padding-left:18px;margin:3px 0}.l3-hoja table,.l3-hoja svg{break-inside:avoid}.l3-hoja .l3-g{max-width:420px}.l3-cab{display:flex;justify-content:space-between;border-bottom:2px solid #0d4a73;padding-bottom:4px}'+
'.l3-modo{display:flex;gap:8px;flex-wrap:wrap}.l3-modo .l3-b[aria-pressed=true]{background:#0d4a73;color:#fff;border-color:#0d4a73;opacity:1}.l3-sep th{background:#eef4f8;text-align:left}.l3-recu{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 14px;margin-bottom:10px;border-radius:12px;background:#f0f6fb;border:1.5px solid #9db4c7;color:#0d2d42}.l3-rub{width:100%;border-collapse:collapse;font-size:.84rem}.l3-rub td,.l3-rub th{border:1px solid #b9ccd8;padding:5px 7px;text-align:left;vertical-align:top}.l3-part canvas{width:100%;display:block;border-radius:10px;border:1.5px solid #b9ccd8;background:#f7fbfd}.l3-part.en-pantalla{overflow:auto}.l3-ley{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:.84rem;margin:8px 0}.l3-ley i{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:5px;border:1.5px solid}.l3-ens{margin:8px 0}'+
'.l3-rep{align-self:flex-start;font-style:normal;font-size:.72rem;font-weight:700;color:#475569;background:#eef2f6;border-radius:99px;padding:2px 9px;margin-top:6px}'+
'@media print{body.l3-imprime>*{display:none!important}body.l3-imprime #l3-impreso{display:block!important}body.l3-imprime{background:#fff!important}body.l3-imprime::before,body.l3-imprime::after{display:none!important}@page{margin:14mm}}';
  document.head.appendChild(c);}
})();
