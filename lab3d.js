/* BioNom · Experimentos de laboratorio en 3D (three.js r149 + piezas modeladas en Blender).
   Las piezas salen de herramientas/blender/laboratorio.py → lab3d/<escena>.js. Este archivo tiene:
     1) el motor común: vidrio, luces, giro con el dedo, rótulos con posición, partículas, botón Pausar;
     2) ESC.<escena>(C): arma cada experimento y devuelve {vista, poner(estado), marco(dt,t)}.
   Se usa por medio de lab3d-carga.js:  LAB3D_CARGA(elemento,'pasteur',{estado,etiqueta,alListo}).
   El estado (días, azúcar, luz…) lo calcula siempre la página; aquí solo se dibuja. */
(function(){
var T=window.THREE;if(!T){window.LAB3D=null;return;}
var ESC={};
function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function lim(x,a,b){return Math.max(a,Math.min(b,x));}
function mez(a,b,t){return a+(b-a)*t;}
function col(h){return new T.Color(h).convertSRGBToLinear();}
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
/* azar repetible: la escena se ve igual cada vez */
function azar(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}

function geo(d){
  var idx=new T.BufferAttribute(new Uint16Array(b64(d.i)),1),F=d.p.map(function(p){var q=new Int16Array(b64(p)),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/d.e;
    var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(idx);g.computeVertexNormals();return g;});
  var g=F[0];
  if(F.length>1){['position','normal'].forEach(function(a){var b=g.getAttribute(a).array;g.morphAttributes[a]=F.slice(1).map(function(x){var y=x.getAttribute(a).array,o=new Float32Array(y.length);for(var i=0;i<y.length;i++)o[i]=y[i]-b[i];return new T.BufferAttribute(o,3);});});g.morphTargetsRelative=true;}
  return g;
}
/* pone una pieza con n formas en el punto u (0 a n−1) entre ellas */
function forma(m,u){var I=m.morphTargetInfluences,k;for(k=0;k<I.length;k++)I[k]=Math.max(0,1-Math.abs(u-(k+1)));}

function montar(cont,nombre,op){
  op=op||{};var D=(window.LAB3D_DATOS||{})[nombre];if(!D||!ESC[nombre])return null;
  estilos();cont.classList.add('l3');cont.hidden=false;
  var cv=document.createElement('canvas');cv.className='l3-cv';cv.tabIndex=0;cv.setAttribute('role','application');
  cv.setAttribute('aria-label',(op.etiqueta||'Experimento en 3D')+'. Arrastra o usa las flechas para girarlo; más o menos para acercar o alejar.');cont.appendChild(cv);
  var capa=document.createElement('div');capa.className='l3-capa';capa.setAttribute('aria-hidden','true');cont.appendChild(capa);
  var barra=document.createElement('div');barra.className='l3-barra';cont.appendChild(barra);
  var chico=cont.clientWidth<520||cont.clientHeight<300;
  function boton(tx,fn,et){var b=document.createElement('button');b.type='button';b.textContent=tx;if(et)b.setAttribute('aria-label',et);b.onclick=fn;barra.appendChild(b);return b;}

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0,0);
  rend.outputEncoding=T.sRGBEncoding;rend.toneMapping=T.ACESFilmicToneMapping;rend.toneMappingExposure=1;
  rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60);
  /* reflejos: un cuarto oscuro con tres ventanas de luz */
  (function(){var s=new T.Scene();s.background=new T.Color(.05,.09,.08);[[0,6,0,8,.4,8,2.2],[-6,2,2,.4,5,4,4],[6,2,-2,.4,5,2,2.5],[0,2,7,3,3,.4,1.4]].forEach(function(p){var m=new T.Mesh(new T.BoxGeometry(p[3],p[4],p[5]),new T.MeshBasicMaterial({color:new T.Color(p[6],p[6],p[6])}));m.position.set(p[0],p[1],p[2]);s.add(m);});
    var pm=new T.PMREMGenerator(rend);scene.environment=pm.fromScene(s,.03).texture;pm.dispose();})();
  scene.add(new T.HemisphereLight(0xffffff,0x27453a,.34));
  var sol=new T.DirectionalLight(0xffffff,1.05);sol.position.set(-3,6,4.5);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=4;sol.shadow.bias=-.0006;sol.shadow.normalBias=.02;
  var sc=sol.shadow.camera;sc.left=sc.bottom=-3.6;sc.right=sc.top=4;sc.near=.5;sc.far=16;scene.add(sol);

  /* ── ayudas para armar escenas ── */
  var C={D:D,T:T,scene:scene,sol:sol,rend:rend,op:op,chips:[],azar:azar(7),
    mate:function(c,r,o){return new T.MeshStandardMaterial(Object.assign({color:col(c),roughness:r===undefined?.6:r,metalness:0,envMapIntensity:.45},o));},
    metal:function(c,r){return new T.MeshStandardMaterial({color:col(c),roughness:r===undefined?.32:r,metalness:.85});},
    brillo:function(c,o){return new T.MeshBasicMaterial(Object.assign({color:col(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false},o));},
    liq:function(c,o){return new T.MeshStandardMaterial({color:col(c),roughness:.12,transparent:true,opacity:o||.8,envMapIntensity:.7});},
    /* vidrio: casi invisible de frente y brillante en los bordes, como el real */
    vidrio:function(c,a,b){var m=new T.MeshStandardMaterial({color:col(c||'#d7f0ff'),roughness:.06,metalness:.1,transparent:true,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.5});
      m.onBeforeCompile=function(s){s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>','float bor=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.7);diffuseColor.a=mix('+(a||.09).toFixed(3)+','+(b||.78).toFixed(3)+',bor);\n#include <output_fragment>');};
      m.customProgramCacheKey=function(){return 'v'+(a||'')+(b||'');};return m;},
    malla:function(n,mat,padre,o){var g=C.geos[n]||(C.geos[n]=geo(D[n])),m=new T.Mesh(g,mat);o=o||{};var cl=mat.transparent;m.castShadow=o.sombra===undefined?!cl:o.sombra;m.receiveShadow=!cl;if(o.orden)m.renderOrder=o.orden;if(g.morphAttributes.position){m.morphTargetInfluences=g.morphAttributes.position.map(function(){return 0;});m.frustumCulled=false;}
      if(o.pos)m.position.set(o.pos[0],o.pos[1],o.pos[2]);(padre||scene).add(m);return m;},
    grupo:function(x,y,z,padre){var g=new T.Group();g.position.set(x||0,y||0,z||0);(padre||scene).add(g);return g;},
    geos:{},
    /* piezas repetidas con posición, giro, tamaño y color propios: set(i,[x,y,z],giro,[sx,sy,sz],color) */
    pieza:function(n){return C.geos[n]||(C.geos[n]=geo(D[n]));},
    varios:function(n,g,mat){var m=new T.InstancedMesh(g,mat,n),M=new T.Matrix4(),P=new T.Vector3(),E=new T.Vector3(),Q0=new T.Quaternion(),b=new T.Color(1,1,1);m.frustumCulled=false;m.castShadow=true;for(var i=0;i<n;i++)m.setColorAt(i,b);scene.add(m);
      return {m:m,set:function(i,p,q,s,c){if(i>=n)return;m.setMatrixAt(i,M.compose(P.set(p[0],p[1],p[2]),q||Q0,E.set(s[0],s[1],s[2])));if(c)m.setColorAt(i,c);},fin:function(k){m.count=Math.min(n,k);m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;}};},
    /* barritas entre dos puntos: set(i,a,b,grosor,color) */
    barras:function(n,r){var v=C.varios(n,new T.CylinderGeometry(r,r,1,10,1),C.mate('#ffffff',.45)),Y=new T.Vector3(0,1,0),d=new T.Vector3(),q=new T.Quaternion();
      return {set:function(i,a,b,k,c){d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var l=d.length()||.0001;q.setFromUnitVectors(Y,d.multiplyScalar(1/l));v.set(i,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],q,[k,l,k],c);},fin:v.fin};},
    /* textos cortos que siempre miran a la cámara: ini(); pon(texto,x,y,z,adelanto,tamaño)…; fin() */
    letras:function(L,n,al){var O={},M=new T.Matrix4(),P=new T.Vector3(),E=new T.Vector3(),dc=new T.Vector3();L.forEach(function(tx){if(O[tx])return;var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');x.font='800 '+(tx.length>2?42:tx.length>1?58:104)+'px Outfit,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=tx.length>1?8:12;x.lineJoin='round';x.strokeStyle='rgba(10,20,30,.85)';x.strokeText(tx,64,70);x.fillStyle='#fff';x.fillText(tx,64,70);
        var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;var m=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}),n);m.frustumCulled=false;m.renderOrder=4;scene.add(m);O[tx]={m:m,k:0};});
      return {ini:function(){for(var k in O)O[k].k=0;},pon:function(tx,x,y,z,ad,e){var o=O[tx];if(!o||o.k>=n)return;dc.copy(cam.position).sub(P.set(x,y,z)).normalize();P.addScaledVector(dc,ad);o.m.setMatrixAt(o.k++,M.compose(P,cam.quaternion,E.setScalar(al*e*(tx.length>1?1.35:1))));},fin:function(){for(var k in O){O[k].m.count=O[k].k;O[k].m.instanceMatrix.needsUpdate=true;}}};},
    asp:function(){return W&&H?W/H:1.6;},
    /* nube de esferitas: at(i,x,y,z,tamaño) */
    nube:function(n,c,r,o){o=o||{};var m=new T.InstancedMesh(o.geo||new T.SphereGeometry(1,12,8),o.mat||new T.MeshStandardMaterial({color:col(c),roughness:.35,emissive:col(c),emissiveIntensity:o.luz===undefined?.35:o.luz,transparent:!!o.op,opacity:o.op||1,depthWrite:!o.op}),n);
      var M=new T.Matrix4(),P=new T.Vector3(),Q=new T.Quaternion(),E=new T.Vector3(),eu=new T.Euler();m.frustumCulled=false;m.renderOrder=o.orden||0;(o.padre||scene).add(m);
      return {m:m,n:n,at:function(i,x,y,z,k,rx,ry,rz){k=(k===undefined?1:k)*r;P.set(x,y,z);E.set(k,k,k);if(rx!==undefined)Q.setFromEuler(eu.set(rx,ry||0,rz||0));else Q.set(0,0,0,1);m.setMatrixAt(i,M.compose(P,Q,E));},listo:function(){m.instanceMatrix.needsUpdate=true;}};},
    llama:function(pos,padre,k){var g=C.grupo(pos[0],pos[1],pos[2],padre);k=k||1;g.scale.setScalar(k);var a=C.malla('llama',C.brillo('#ff8a1e',{opacity:.75}),g,{orden:6}),b=C.malla('llama',C.brillo('#5db7ff',{opacity:.7}),g,{orden:7});b.scale.set(.55,.42,.55);
      var L=new T.PointLight(0xffa24d,1.1,3.2,2);L.position.y=.35;g.add(L);var f=1;
      return {g:g,pon:function(v){f=v;},marco:function(t){g.visible=f>.03;var n=.5+.3*Math.sin(t*11)+.2*Math.sin(t*23+1);a.morphTargetInfluences[0]=n;a.scale.set(f,f*(1+.06*n),f);b.scale.set(.55*f,.42*f,.55*f);L.intensity=1.1*f*(.85+.2*n);}};},
    chip:function(tx,donde,cl){var e=document.createElement('span');e.className='l3-chip '+(cl||'');capa.appendChild(e);var c={e:e,donde:donde,tx:tx,pinta:function(){var q=c.tx.split('|');e.innerHTML=chico&&q[1]?q[1]:q[0];c.w=0;},texto:function(t){if(t!==c.tx){c.tx=t;c.pinta();}}};c.pinta();C.chips.push(c);return c;}
  };
  C.chico=function(){return chico;};C.corto=function(){return cont.clientHeight<300;};
  var S=ESC[nombre](C),V=S.vista,vista={th:V.th,ph:V.ph,z:1},auto=!V.fija,pausa=false,cambio=false,visible=true,tt=0,ult=0;
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;C.quieto=quieto;
  var l=null;if(S.leyenda){l=document.createElement('div');l.className='l3-ley';l.innerHTML=S.leyenda;cont.appendChild(l);}
  if(!quieto&&!V.fija){var bp=boton('⏸ Pausar',function(){pausa=!pausa;cambio=false;bp.textContent=pausa?'▶ Seguir':'⏸ Pausar';});}
  if(!quieto&&S.repetir)boton('Repetir',function(){S.repetir();if(pausa)bp.onclick();},'Repetir la animación de este paso');
  boton('+',function(){acerca(.85);},'Acercar');boton('−',function(){acerca(1/.85);},'Alejar');
  boton('↺ Vista',function(){vista.th=V.th;vista.ph=V.ph;vista.z=1;auto=!V.fija;},'Volver a la vista inicial');
  function acerca(k){vista.z=lim(vista.z*k,.35,1.5);}

  /* ── giro, y perillas que se pueden mover en el modelo ── */
  var arr=null,ray=new T.Raycaster(),pt=new T.Vector2();
  function toca(e){if(!S.tocables)return null;var r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pt,cam);var h=ray.intersectObjects(S.tocables,true)[0];if(!h)return null;var o=h.object;while(o&&!o.userData.toca)o=o.parent;return o&&o.userData.toca;}
  cv.addEventListener('pointerdown',function(e){var k=toca(e);auto=false;arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph,k:k,mov:0,tac:e.pointerType==='touch'};if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',function(e){
    if(!arr){if(S.tocables&&e.pointerType!=='touch')cv.style.cursor=toca(e)?'pointer':'';return;}
    var dx=e.clientX-arr.x,dy=e.clientY-arr.y;arr.mov=Math.max(arr.mov,Math.abs(dx)+Math.abs(dy));
    if(arr.k&&S.gira&&S.gira(arr.k,dx-(arr.ux||0)-(dy-(arr.uy||0)))){arr.ux=dx;arr.uy=dy;return;}
    vista.th=arr.th-dx*.009;if(!arr.tac)vista.ph=lim(arr.ph-dy*.008,.25,1.62);});
  cv.addEventListener('pointerup',function(){if(arr&&arr.k&&arr.mov<6&&S.toque)S.toque(arr.k);arr=null;});cv.addEventListener('pointercancel',function(){arr=null;});
  cv.addEventListener('wheel',function(e){if(e.ctrlKey||e.shiftKey){e.preventDefault();acerca((e.deltaY||e.deltaX)>0?1.08:.93);}},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft')vista.th-=.15;else if(k==='ArrowRight')vista.th+=.15;else if(k==='ArrowUp')vista.ph=Math.max(.25,vista.ph-.1);else if(k==='ArrowDown')vista.ph=Math.min(1.62,vista.ph+.1);else if(k==='+'||k==='=')acerca(.9);else if(k==='-')acerca(1.1);else return;e.preventDefault();auto=false;});

  var W=0,H=0,techo=26,barraW=170;
  function piso(c){return H-c.h/2-(c.x+c.w/2>W-barraW?56:6);}
  C.ley=function(ver,t){if(!l)return;if(t)l.children[0].lastChild.textContent=t;l.style.display=ver.length?'':'none';for(var i=0;i<l.children.length;i++)l.children[i].style.display=ver.indexOf(i)<0?'none':'';techo=l.offsetHeight+11;};
  function tamano(){var w=cont.clientWidth,h=cont.clientHeight;if(!w||!h)return false;if(w!==W||h!==H){W=w;H=h;rend.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rend.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();chico=w<520||h<300;barraW=barra.offsetWidth+14;C.chips.forEach(function(c){c.pinta();});if(l)techo=l.offsetHeight+11;}return true;}
  function camara(t){var f=Math.tan(cam.fov*Math.PI/360),R=Math.max(V.alto/2/f,V.ancho/2/f/cam.aspect)*vista.z+.6,th=vista.th+(auto&&!quieto&&!pausa?.16*Math.sin(tt*.35):0),s=Math.sin(vista.ph);
    var y=V.y;cam.position.set((V.x||0)+R*s*Math.sin(th),y+R*Math.cos(vista.ph),R*s*Math.cos(th));cam.lookAt(V.x||0,y,0);cam.updateMatrixWorld();}
  var p3=new T.Vector3();
  function rotulos(){var L=[];
    C.chips.forEach(function(c){var p=c.donde();if(!p){if(c.v!==0){c.e.style.display='none';c.v=0;}return;}
      if(c.v!==1){c.e.style.display='block';c.v=1;}if(!c.w){c.w=c.e.offsetWidth;c.h=c.e.offsetHeight;}
      p3.set(p[0],p[1],p[2]).project(cam);c.x=lim((p3.x*.5+.5)*W,c.w/2+4,W-c.w/2-4);c.y=lim((.5-p3.y*.5)*H,c.h/2+(S.leyenda?techo:4),piso(c));L.push(c);});
    L.sort(function(a,b){return a.y-b.y;});
    for(var v=0;v<3;v++)for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){var a=L[i],b=L[j],sx=(a.w+b.w)/2+3-Math.abs(a.x-b.x),sy=(a.h+b.h)/2+3-(b.y-a.y);if(sx>0&&sy>0&&b.y>=a.y){var top=a.y-sy/2<a.h/2+4,ab=b.y+sy/2>piso(b);if(ab&&!top)a.y-=sy;else{if(!top)a.y-=sy/2;b.y+=top?sy:sy/2;}}}
    L.forEach(function(c){c.y=Math.min(c.y,piso(c));c.e.style.transform='translate('+(c.x-c.w/2).toFixed(1)+'px,'+(c.y-c.h/2).toFixed(1)+'px)';});}
  var vivo=true;
  function marco(ts){
    if(!vivo)return;requestAnimationFrame(marco);
    if(!visible||document.hidden||!cont.isConnected||!tamano())return;
    var dt=Math.min(.05,(ts-ult)/1000||.016);ult=ts;if(pausa)dt=0;tt+=quieto?0:dt;
    S.marco(quieto?.05:dt,tt,quieto||(pausa&&cambio));camara(tt);rotulos();rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(x){visible=x[x.length-1].isIntersecting;}).observe(cont);
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();});
  if(op.estado)S.poner(op.estado);
  requestAnimationFrame(marco);
  return {poner:function(e){if(e.pausa!==undefined&&V.fija)pausa=e.pausa;S.poner(e);cambio=pausa;},el:cont,escena:S,visible:function(){return visible&&cont.isConnected&&cont.clientWidth>0;},
    /* cierra el modelo y libera la memoria: los celulares solo admiten unos 8 a la vez */
    cerrar:function(){vivo=false;rend.dispose();if(rend.forceContextLoss)rend.forceContextLoss();cont.innerHTML='';}};
}

/* ═════════════ 1. MICROSCOPIO ═════════════
   estado {ob, z, luz, d, lam, rota, aceite, m, t, gMacro, gMicro}. Se pueden mover las perillas en el modelo. */
ESC.microscopio=function(C){
  var bl=C.mate('#eef2f4',.32),osc=C.mate('#1f2a33',.45),cr=C.metal('#c9d3da',.22),ej=.3,AL=.3,U=.00425,Y0=1.66;
  C.malla('base',bl);C.malla('brazo',bl);C.malla('cabezal',bl);C.malla('tubo',cr);C.malla('ocular',osc);
  C.malla('lampara',osc,null,{pos:[ej,0,0]});var mL=C.mate('#fff6cf',.3,{emissive:col('#ffe9a0'),emissiveIntensity:0});C.malla('lente',mL,null,{pos:[ej,0,0]});
  var haz=C.malla('haz',C.brillo('#ffe9a0',{opacity:.2,side:C.T.DoubleSide}),null,{pos:[ej,.47,0],orden:5});
  var rev=C.grupo(.127,2.8,0);rev.rotation.z=-AL;var gir=C.grupo(0,0,0,rev);C.malla('revolver',cr,gir);
  var OB=[4,10,40,100],AR={4:'#e02b2b',10:'#f5c518',40:'#4aa8e8',100:'#ffffff'},tocables=[];
  OB.forEach(function(o,i){var g=C.grupo(0,0,0,gir),a=i*Math.PI/2,h=C.grupo(.2,-.06,0,g);g.rotation.y=-a;h.rotation.z=AL;C.malla('obj'+o,cr,h);C.malla('aro'+o,C.mate(AR[o],.4),h);h.userData.toca='ob'+o;tocables.push(h);});
  var pl=C.grupo(ej,Y0,0);C.malla('platina',osc,pl);C.malla('soporte',bl,pl);C.malla('pinzas',cr,pl);C.malla('condensador',osc,pl);var pal=C.malla('palanca',cr,pl);
  var lg=C.grupo(0,.046,0,pl),vid=C.vidrio('#d8f3ff',.3,.95),mM=C.mate('#e0a83a',.5,{transparent:true,opacity:.8});C.malla('lamina',vid,lg,{orden:3});var lm=C.malla('laminilla',vid,lg,{pos:[0,.016,0],orden:4}),mu=C.malla('muestra',mM,lg);
  var rt=C.malla('rota',C.vidrio('#d8f3ff',.38,1),pl,{pos:[0,.046,0],orden:3});
  var gota=new C.T.Mesh(new C.T.SphereGeometry(.035,14,10),C.liq('#f5d36b',.85));gota.scale.y=.5;gota.position.y=.065;pl.add(gota);
  var KX=-.76,KY=.78,ma=[],mi=[];
  [1,-1].forEach(function(s){var l=C.grupo(KX,KY,s*.22);if(s<0)l.rotation.y=Math.PI;var a=C.grupo(0,0,0,l),b=C.grupo(0,0,.16,l);C.malla('macro',osc,a);C.malla('micro',cr,b);C.malla('marca',C.mate('#ffffff',.5),a,{pos:[0,.2,.16]});C.malla('marca',C.mate('#e02b2b',.5),b,{pos:[0,.08,.13]});
    a.userData.toca='macro';b.userData.toca='micro';a.userData.s=b.userData.s=s;ma.push(a);mi.push(b);tocables.push(a,b);});
  tocables.push(function(){var g=C.grupo(ej,.42,0),m=new C.T.Mesh(new C.T.SphereGeometry(.27,10,8),new C.T.MeshBasicMaterial({visible:false}));g.add(m);g.userData.toca='luz';return g;}());
  var e={ob:4,z:430,luz:false,d:70,lam:false},y=Y0+(430-500)*U,g=0,b=0;
  C.chip('Tornillo macrométrico<br><small>grande: mueve mucho</small>',function(){return [KX-.1,KY+.42,.5];},'l3-n');
  C.chip('Tornillo micrométrico<br><small>pequeño: mueve poquito</small>',function(){return [KX-.05,KY-.42,.6];},'l3-n');
  C.chip('Ocular 10×',function(){return [-.75,4.12,0];});var co=C.chip('Objetivo 4×',function(){return [ej+.55,2.3,.1];},'l3-a');
  C.chip('Platina',function(){return [ej+.95,y+.02,.35];});var cl=C.chip('Lámpara apagada',function(){return [ej+1.05,.95,.4];});
  var cr2=C.chip('¡Lámina rota!',function(){return e.rota?[ej,y+.3,.4]:null;},'l3-r');
  var TI={ninguna:'#d9e4d2',lugol:'#d99a2b',azul:'#3b62c9'},MU={elodea:'#4ca64f',sangre:'#cf4a55'};
  return {vista:{th:.62,ph:1.28,y:2.1,x:-.05,alto:4.45,ancho:3.5,fija:true},tocables:tocables,
    gira:function(k,d){if(k!=='macro'&&k!=='micro')return false;if(C.op.alGirar)C.op.alGirar(k,d*.02);return true;},
    toque:function(k){if(C.op.alTocar)C.op.alTocar(k);},
    poner:function(n){Object.assign(e,n);co.texto('Objetivo '+e.ob+'×');cl.texto(e.luz?'Lámpara encendida':'Lámpara apagada');mM.color.copy(col(MU[e.m]||TI[e.t]||'#d9e4d2'));},
    marco:function(dt){var k=1-Math.pow(.0005,dt);
      y=mez(y,Y0+(e.z-500)*U,1-Math.pow(.00001,dt));pl.position.y=y;
      var q=OB.indexOf(e.ob)*Math.PI/2,df=q-g;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;g+=df*k;gir.rotation.y=g;
      ma.forEach(function(m){m.rotation.z=-(e.gMacro||0)*m.userData.s;});mi.forEach(function(m){m.rotation.z=-(e.gMicro||0)*m.userData.s;});
      b=mez(b,e.luz?.35+.65*e.d/100:0,k);mL.emissiveIntensity=b*2.4;haz.material.opacity=b*.24;haz.visible=b>.02;haz.scale.set(.5+.5*e.d/100,Math.max(.05,y-.5),.5+.5*e.d/100);
      pal.rotation.y=-.9+1.6*e.d/100;lg.visible=e.lam&&!e.rota;rt.visible=!!e.rota;gota.visible=!!(e.lam&&!e.rota&&e.aceite);}};
};

/* ═════════════ 2. PASTEUR ═════════════  estado {k:0..3}: dobla · hierve · espera · rompe (con un frasco intacto de comparación) */
ESC.pasteur=function(C){
  var R=C.azar,yc=C.D.cuello_y,vid=C.vidrio(),mt=C.metal('#8b979e',.4);C.malla('mesa',C.mate('#7d5a3b',.7));
  function frasco(x){var f={g:C.grupo(x,1,0)};f.mc=C.liq('#e9b949',.9);C.malla('caldo',f.mc,f.g,{orden:1});C.malla('matraz',vid,f.g,{orden:4});f.cg=C.grupo(0,yc,0,f.g);f.cu=C.malla('cuello',vid,f.cg,{orden:4});C.malla('tripode',mt,null,{pos:[x,0,0]});return f;}
  var A=frasco(0),B=frasco(0);B.g.visible=false;var tB=C.scene.children[C.scene.children.length-1];
  var mg=C.grupo(0,0,0);C.malla('mec_base',mt,mg);C.malla('mec_tubo',mt,mg);var ll=C.llama([0,.7,0],mg,.62),l2=C.llama([.3,2.9,.25],null,.5);
  var rojo=C.malla('cuello',C.brillo('#ff5a1e',{opacity:0}),A.cg,{orden:5});
  var NB=60,bur=C.nube(NB,'#fffdf0',.028,{op:.7,orden:2,padre:A.g}),vap=C.nube(36,'#ffffff',.06,{op:.22,orden:6,padre:A.g,luz:.8});
  var NP=26,pol=C.nube(NP,'#c9b08a',.02),PO=[];for(var i=0;i<NP;i++)PO.push({f:R(),v:.6+R()*.6,a:R()*6.28,q:.40+R()*.12,r:R()});
  var NM=240,cap=new C.T.CapsuleGeometry(.45,1.2,3,7),mic=C.nube(NM,'#5a3d1a',.026,{geo:cap,padre:A.g,orden:2}),MI=[];
  for(i=0;i<NM;i++){var u=R()*2-1,a=R()*6.283,r=.7*Math.cbrt(R()),h=.8+u*r;MI.push({x:Math.cos(a)*Math.sqrt(1-u*u)*r,y:Math.min(h,.78),z:Math.sin(a)*Math.sqrt(1-u*u)*r,a:R()*6.3});}
  var CU=C.D.curva,k=-1,u=0,cal=0,t0=0,sep=0,tur=0,cae=0,lis='#e9b949',c1=col('#e9b949'),c2=col('#8f7a3a');
  function curva(s){s=lim(s,0,1)*(CU.length-1);var i=Math.min(CU.length-2,Math.floor(s)),f=s-i;return [mez(CU[i][0],CU[i+1][0],f),mez(CU[i][1],CU[i+1][1],f)];}
  var px=function(){return A.g.position.x;};
  C.chip('Caldo nutritivo',function(){return k<2?[px()+.2,1.15,.95]:null;});
  C.chip('Cuello de cisne',function(){return k>0&&k<3||(k===0&&u>.8)?[px()+1.0,3.75,0]:k===3?[B.g.position.x+.6,3.8,0]:null;},'l3-a');
  C.chip('El polvo y los microbios se quedan aquí',function(){var q=curva(.76);return k===2?[px()+q[0]+.25,1+yc+q[1]-.32,.1]:null;},'l3-n');
  C.chip('El aire sí entra',function(){var q=curva(1);return k===2?[px()+q[0]+.85,1+yc+q[1]+.32,0]:null;});
  C.chip('Hierve: mueren los microbios',function(){return k===1?[px()-1.25,1.75,.5]:null;},'l3-n');
  C.chip('Limpio',function(){return k===2&&t0>1?[px()-1.15,1.6,.5]:k===3?[B.g.position.x-.1,1.75,.85]:null;},'l3-v');
  C.chip('Contaminado',function(){return k===3&&tur>.45?[px()+.1,1.6,.9]:null;},'l3-r');
  C.chip('Cuello roto: entra el polvo',function(){return k===3?[px()+.45,3.3,.2]:null;},'l3-n');
  return {vista:{th:.12,ph:1.4,y:2.0,x:.35,alto:4.5,ancho:4.3},leyenda:'<span><i style="background:#c9b08a"></i>polvo con microbios</span><span><i style="background:#7a5426"></i>microbios en el caldo (muy agrandados)</span>',
    poner:function(e){if(e.k===k)return;var n=e.k;if(k<0&&n>0)u=1;if(n<3){tur=0;cae=0;}if(n===3){cae=0;tur=0;}k=n;t0=0;},
    marco:function(dt,t,quieto){t0+=dt;if(quieto)t0=20;var i,p,q;
      u=mez(u,k===0?sm((t0-.8)/3.2):1,quieto?1:1-Math.pow(.02,dt));forma(A.cu,u*4);forma(rojo,u*4);forma(B.cu,4);
      sep=mez(sep,k===3?1:0,quieto?1:1-Math.pow(.02,dt));var X=mez(0,1.35,sep);A.g.position.x=X;B.g.position.x=-1.25;B.g.visible=sep>.25;
      C.scene.children.forEach(function(o){if(o.geometry===C.geos.tripode)o.position.x=o===tB?-1.25:X;});tB.visible=sep>.25;
      cal=mez(cal,k===1?1:0,quieto?1:1-Math.pow(.05,dt));mg.visible=k<2;mg.position.x=0;ll.pon(cal);ll.marco(t);
      var do_=k===0&&u<.97?1:0;l2.g.position.x=.35+u*.35;l2.pon(do_*.9);l2.marco(t+3);rojo.material.opacity=mez(rojo.material.opacity,do_*.4,.1);rojo.visible=rojo.material.opacity>.02;
      for(i=0;i<NB;i++){p=((i*.618+t*(.5+.4*(i%5)/5))%1);q=i*2.4;var rr=.45*Math.sqrt((i%13)/13);bur.at(i,Math.cos(q)*rr,.2+p*.58,Math.sin(q)*rr,cal*(.4+p)*(p<.97?1:0));}bur.listo();
      for(i=0;i<36;i++){p=(i/36+t*.16)%1;q=p<.75?curva(p/.75):[curva(1)[0]+(p-.75)*1.4,curva(1)[1]+(p-.75)*1.6];vap.at(i,q[0]+.03*Math.sin(i*3+t),yc+q[1],.03*Math.cos(i*5+t),cal*(p<.75?.55:1.1*(1-(p-.75)*3.4)));}vap.listo();
      /* polvo: entra con el aire por la punta y se queda en la curva baja; si se rompe el cuello, cae al caldo */
      for(i=0;i<NP;i++){var o=PO[i];
        if(k===2){var s=Math.min(1,t0/6*o.v+o.f*.35),f=curva(1),g=0;if(s<.6){p=s/.6;pol.at(i,X+mez(f[0]+.9+o.r*.5,f[0],p),1+yc+mez(f[1]+.9*o.f,f[1],p)+.05*Math.sin(t*2+o.a),.2*(1-p)*Math.sin(o.a),1);}else{p=sm((s-.6)/.4);q=curva(1-p*(1-(.72+o.r*.08)));pol.at(i,X+mez(q[0],q[0],p),1+yc+q[1]-.035*p,.02*Math.sin(o.a),1);}}
        else if(k===3){cae=t0;p=(t0*.35*o.v+o.f)%1;var yy=1+yc+1.5-p*(yc+1.3);var dentro=yy<1+yc+.1;pol.at(i,X+(dentro?.09:.35)*Math.sin(o.a+t*.3),yy,(dentro?.09:.35)*Math.cos(o.a*1.7),1);}
        else pol.at(i,0,-9,0,0);}pol.listo();
      if(k===3){tur=sm((t0-2.2)/6);q=sm(t0/1.1);A.cg.position.set(mez(0,.75,q),mez(yc,-.86,q*q)+.5*Math.sin(q*Math.PI),mez(0,.75,q));A.cg.rotation.z=-1.57*q;A.cg.rotation.y=-.3*q;}
      else{A.cg.position.set(0,yc,0);A.cg.rotation.set(0,0,0);}
      A.mc.color.copy(c1).lerp(c2,tur);A.mc.opacity=mez(.9,.98,tur);
      var viv=k===0?26:k===1?26*(1-sm(t0/4)):k===3?tur*NM:0;
      for(i=0;i<NM;i++){p=MI[i];var on=lim(viv-i,0,1);mic.at(i,p.x+.03*Math.sin(t*1.3+p.a),p.y+.02*Math.cos(t+p.a),p.z+.03*Math.cos(t*1.1+p.a),on,p.a+t*.4,p.a*2,t*.3+p.a);}mic.listo();}};
};

/* ═════════════ 3. PRIESTLEY ═════════════  estado {planta,raton,vela,luz,velaViva,ratonBien,O2,CO2} */
ESC.priestley=function(C){
  var R=C.azar;C.malla('mesa',C.mate('#7d5a3b',.7));C.malla('plato',C.mate('#d9c9ad',.55));
  var gp=C.grupo(-.62,.09,-.1);C.malla('maceta',C.mate('#b8623a',.75),gp);C.malla('tierra',C.mate('#4b3424',.95),gp);var pa=C.grupo(0,.48,0,gp);C.malla('tallo',C.mate('#5d8f3a',.6),pa);C.malla('hojas',C.mate('#3f9a45',.5,{side:C.T.DoubleSide}),pa);
  var gr=C.grupo(.12,.09,.72);gr.rotation.y=.35;gr.scale.setScalar(1.05);var mr=C.mate('#b9b2ab',.85);var cu=C.grupo(0,0,0,gr);C.malla('raton',mr,cu);C.malla('orejas',C.mate('#e3b3ab',.8),cu);C.malla('cola',C.mate('#d9a79f',.8),cu);var oj=C.malla('ojos',C.mate('#0b0b0b',.15),cu);C.malla('nariz',C.mate('#d98880',.6),cu);
  var gv=C.grupo(.72,.09,-.2);C.malla('vela',C.mate('#f6efdc',.5,{emissive:col('#ffb35c'),emissiveIntensity:.06}),gv);C.malla('pabilo',C.mate('#2b2320',.9),gv);var ll=C.llama([.015,.7,0],gv,.55);
  C.malla('campana',C.vidrio(),null,{pos:[0,.09,0],orden:8});
  var hu=C.nube(14,'#cfd6d6',.05,{op:.3,orden:3}),N=56,o2=C.nube(N,'#4db8ff',.03),NC=44,co=C.nube(NC,'#c3c9ce',.034),P=[];
  for(var i=0;i<N+NC;i++)P.push([R()*6.28,Math.sqrt(R())*1.2,.35+R()*1.75,R()*6.28,.2+R()*.5]);
  var e={planta:true,luz:true,O2:21,CO2:.04},n2=21,nc=.04,l=1,fl=0,apg=9;
  C.chip('Planta',function(){return e.planta?[-.75,1.75,.3]:null;},'l3-v');C.chip('Ratón',function(){return e.raton?[.12,.62,1.0]:null;});
  var cv=C.chip('Vela',function(){return e.vela?[.95,1.25,0]:null;},'l3-a'),cg=C.chip('',function(){return [0,2.95,0];},'l3-n');
  return {vista:{th:.1,ph:1.32,y:1.3,alto:3.5,ancho:3.5},leyenda:'<span><i style="background:#4db8ff"></i>oxígeno (O₂)</span><span><i style="background:#c3c9ce"></i>dióxido de carbono (CO₂)</span>',
    poner:function(x){if(e.velaViva&&x.vela&&!x.velaViva)apg=0;Object.assign(e,x);cv.texto(e.velaViva?'Vela encendida':'Vela apagada');cg.texto('O₂ '+e.O2.toFixed(1).replace('.',',')+' % · CO₂ '+e.CO2.toFixed(e.CO2<1?2:1).replace('.',',')+' %');},
    marco:function(dt,t,qt){var k=qt?1:1-Math.pow(.02,dt),i,p;n2=mez(n2,e.O2,k);nc=mez(nc,e.CO2,k);l=mez(l,e.luz?1:0,k);
      gp.visible=!!e.planta;gr.visible=!!e.raton;gv.visible=!!e.vela;C.sol.intensity=.1+.95*l;C.scene.children[0].intensity=.12+.22*l;C.rend.toneMappingExposure=.8+.2*l;
      fl=mez(fl,e.vela&&e.velaViva?lim((n2-12)/9,.45,1):0,k);ll.pon(fl);ll.marco(t);apg+=dt;
      for(i=0;i<14;i++){p=(i/14+t*.3)%1;hu.at(i,.735+.08*Math.sin(p*7+i),.85+p*.8,-.2+.05*Math.cos(p*6),e.vela&&!e.velaViva&&apg<4?(.3+p)*(1-p)*2:0);}hu.listo();
      mr.color.copy(col(e.ratonBien?'#b9b2ab':'#8d8a88'));cu.scale.y=(e.ratonBien?1:.86)*(1+.025*Math.sin(t*(e.ratonBien?7:2)));cu.rotation.y=e.ratonBien?.25*Math.sin(t*.6):0;oj.visible=!!e.ratonBien;
      pa.rotation.z=.02*Math.sin(t*.8);
      for(i=0;i<N;i++){p=P[i];mov(o2,i,p,lim(n2/30*N-i,0,1),t);}o2.listo();for(i=0;i<NC;i++){p=P[N+i];mov(co,i,p,lim(nc/10*NC+.6-i,0,1),t);}co.listo();}};
  function mov(m,i,p,s,t){var a=p[0]+t*.12*(p[4]),y=.35+((p[2]-.35+.12*Math.sin(t*p[4]+p[3])+1.75)%1.75),r=Math.min(p[1],y>1.4?Math.sqrt(Math.max(0,1-Math.pow((y-1.35)/.95,2)))*1.2:1.22);m.at(i,Math.cos(a)*r,y,Math.sin(a)*r,s);}
};

/* ═════════════ 4. MILLER Y UREY ═════════════  estado {d:0..7} */
ESC.miller=function(C){
  var R=C.azar,vid=C.vidrio(),mt=C.metal('#8b979e',.4);C.malla('mesa',C.mate('#4b5a55',.7));C.malla('soporte',mt);C.malla('tripode',mt);C.malla('bocas',vid,null,{orden:4});C.malla('electrodos',C.metal('#d8a24a',.3));C.malla('tapones',C.mate('#7a4b34',.8));
  var agua=C.liq('#9fd0ef',.8),trm=C.liq('#9fd0ef',.88);C.malla('agua',agua,null,{orden:1});C.malla('trampa',trm,null,{orden:1});
  C.malla('hervidor',vid,null,{orden:4});C.malla('esfera',vid,null,{orden:4});C.malla('tubos',vid,null,{orden:3});var cam=C.malla('camisa',C.vidrio('#7cc4ff',.3,.85),null,{orden:5});
  var gm=C.grupo(-1.35,0,0);C.malla('mec_base',mt,gm);C.malla('mec_tubo',mt,gm);gm.scale.setScalar(.95);var ll=C.llama([0,.7,0],gm,.62);
  var AG=['#9fd0ef','#f3b7cf','#ee8fb4','#d08a6a','#b06a3e','#97552d','#823f22','#6e2f1b'],RU=C.D.ruta,SX=1.15,SY=3.3;
  function ruta(s){s=((s%1)+1)%1*(RU.length-1);var i=Math.floor(s),f=s-i;return [mez(RU[i][0],RU[i+1][0],f),mez(RU[i][1],RU[i+1][1],f)];}
  var NV=46,vap=C.nube(NV,'#8fd0ff',.026),NG=48,gas=C.nube(NG,'#b57bff',.034),G=[],am=C.nube(26,'#39d06b',.034),bur=C.nube(18,'#ffffff',.026,{op:.7,orden:2});
  for(var i=0;i<NG;i++){var u=R()*2-1,a=R()*6.28,r=.54*Math.cbrt(R());G.push([Math.cos(a)*Math.sqrt(1-u*u)*r,u*r,Math.sin(a)*Math.sqrt(1-u*u)*r,R()*6.28]);}
  var ra=C.grupo(SX,SY+.05,0),seg=[],mr=C.brillo('#fff6b0',{opacity:1});for(i=0;i<7;i++){var m=new C.T.Mesh(new C.T.CylinderGeometry(.011,.011,1,6),mr);m.renderOrder=6;ra.add(m);seg.push(m);}
  var lz=new C.T.PointLight(0xe9d8ff,0,4,2);lz.position.set(SX,SY,.2);C.scene.add(lz);var arriba=new C.T.Vector3(0,1,0),v=new C.T.Vector3(),cA=col(AG[0]),e={d:0},cs=0;
  C.chip('Gases de la atmósfera primitiva + chispas (rayos)',function(){return [-.55,SY+.62,0];},'l3-n');C.chip('Agua que hierve (el mar)',function(){return [-1.75,2.2,.5];},'l3-a');
  C.chip('Condensador: agua fría',function(){return [SX+.85,1.98,0];});C.chip('Trampa: recoge las moléculas',function(){return [-.35,.3,.5];},'l3-v');
  return {vista:{th:.08,ph:1.42,y:2.15,x:-.02,alto:4.9,ancho:4.6},leyenda:'<span><i style="background:#8fd0ff"></i>vapor y agua</span><span><i style="background:#b57bff"></i>metano, amoníaco, hidrógeno</span><span><i style="background:#39d06b"></i>aminoácidos</span>',
    poner:function(x){e.d=x.d;},
    marco:function(dt,t,qt){var i,p,d=e.d;ll.marco(t);cA.lerp(col(AG[d]),qt?1:1-Math.pow(.08,dt));agua.color.copy(cA);trm.color.copy(cA);
      for(i=0;i<NV;i++){p=ruta(i/NV+t*.045);vap.at(i,p[0],p[1],.02*Math.sin(i*4),.8);}vap.listo();
      for(i=0;i<NG;i++){p=G[i];gas.at(i,SX+p[0]+.05*Math.sin(t*1.7+p[3]),SY+p[1]+.05*Math.cos(t*1.4+p[3]),p[2]+.05*Math.sin(t*1.2+p[3]*2),1);}gas.listo();
      for(i=0;i<18;i++){p=(i*.618+t*.7)%1;bur.at(i,-1.35+.3*Math.cos(i*2.4)*Math.sqrt(i/18),1.2+p*.4,.3*Math.sin(i*2.4)*Math.sqrt(i/18),.4+p);}bur.listo();
      var na=d<2?0:Math.min(26,(d-1)*4+2);for(i=0;i<26;i++){var an=Math.PI+(i%13+.5)/13*Math.PI;am.at(i,SX-.3+.3*Math.cos(an)+.02*Math.sin(t+i),.56+.27*Math.sin(an)+.03*(i>12?1:-1),.02*Math.cos(t*1.3+i),i<na?1:0);}am.listo();
      cs-=dt;var on=d>0&&(qt||(t*2.3)%1<.55);ra.visible=on;lz.intensity=on?2.2:0;
      if(on&&(qt?!ra.userData.h:cs<=0)){ra.userData.h=1;cs=.06;var x0=-.09,y0=0,z0=0;for(i=0;i<7;i++){var x1=-.09+.18*(i+1)/7,y1=i<6?(Math.random()-.5)*.11:0,z1=i<6?(Math.random()-.5)*.11:0;v.set(x1-x0,y1-y0,z1-z0);var L=v.length();seg[i].position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);seg[i].scale.y=L;seg[i].quaternion.setFromUnitVectors(arriba,v.normalize());x0=x1;y0=y1;z0=z1;}}}};
};

/* ═════════════ 5. LEVADURA ═════════════  estado {v: mL de CO₂ en el globo, az: g, t: °C, act: 0..1 (fermentando ahora)} · todo a escala (1 cm = 0,13) */
ESC.levadura=function(C){
  var R=C.azar;C.malla('mesa',C.mate('#8a6545',.7));var g=C.grupo(.1,0,0),ml=C.liq('#e6cf94',.9);C.malla('liquido',ml,g,{orden:1});var es=C.malla('espuma',C.mate('#f7ecd2',.9),g);C.malla('botella',C.vidrio(),g,{orden:4});
  var gl=C.malla('globo',new C.T.MeshStandardMaterial({color:col('#ef3d5b'),roughness:.28,transparent:true,opacity:.93,side:C.T.DoubleSide}),g,{pos:[0,2.5,0],orden:3,sombra:true});
  var tg=C.grupo(1.25,0,0);C.malla('termo',C.vidrio('#eaf6ff',.12,.8),tg,{orden:4,pos:[0,.03,0]});var mr=C.mate('#e0322f',.4,{emissive:col('#e0322f'),emissiveIntensity:.35});C.malla('bulbo',mr,tg,{pos:[0,.03,0]});var co=C.malla('columna',mr,tg,{pos:[0,.18,0]});C.malla('rayas',C.mate('#e9eef0',.6),tg);C.malla('base_termo',C.mate('#3b4a52',.5),tg);
  var cb=[];for(var i=0;i<4;i++)cb.push(C.malla('cubo',C.mate('#ffffff',.8,{emissive:col('#ffffff'),emissiveIntensity:.12}),null,{pos:[-1.35+.25*(i%2)+.04*(i>1?1:0),.1+.2*(i>1?1:0),.35]}));
  var N=70,b=C.nube(N,'#ffffff',.022,{op:.75,orden:2}),B=[];for(i=0;i<N;i++)B.push([R()*6.28,Math.sqrt(R())*.36,R(),.5+R()*.7]);
  var e={v:0,az:10,t:35,act:0},v=0,te=35,ac=0;
  var c1=C.chip('',function(){return [.1+.62,2.5+Math.min(1,.25+2*rad(v)),.2];},'l3-a'),c2=C.chip('',function(){return [1.35,2.35,0];},'l3-n'),c3=C.chip('',function(){return [-1.2,.78,.3];});
  C.chip('Agua, azúcar y 1 sobre de levadura',function(){return [.1,.4,.6];});
  function rad(x){return .13*Math.cbrt(3*x/(4*Math.PI));}
  return {vista:{th:.1,ph:1.36,y:1.75,x:0,alto:4.0,ancho:3.7},leyenda:'<span>Botella y globo están a escala: la botella mide unos 20 cm</span>',
    poner:function(x){Object.assign(e,x);c2.texto(e.t+' °C');c3.texto(e.az?e.az+' g de azúcar':'Sin azúcar');},
    marco:function(dt,t,qt){var k=qt?1:1-Math.pow(.01,dt),i,p;v=mez(v,e.v,qt?1:1-Math.pow(.0001,dt));te=mez(te,e.t,k);ac=mez(ac,e.act||0,k);c1.texto('CO₂: '+Math.round(v)+' mL');
      var r=rad(v);forma(gl,r<.27?r/.27:r<.38?1+(r-.27)/.11:2+(r-.38)/.12);gl.rotation.y=.4+.05*Math.sin(t*.7);
      co.scale.y=.02+te/70*1.61;cb.forEach(function(c,i){c.visible=i<e.az/5;});es.visible=ac>.05||v>25;es.scale.y=1;
      for(i=0;i<N;i++){p=B[i];var y=(p[2]+t*.35*p[3])%1;b.at(i,.1+Math.cos(p[0])*p[1],.08+y*.68,Math.sin(p[0])*p[1],lim(ac*N-i,0,1)*(.5+y));}b.listo();}};
};

/* ═════════════ 6. FOTOTROPISMO ═════════════  estado {l:-1|0|1} */
ESC.fototropismo=function(C){
  var R=C.azar,Y=1.03;C.malla('mesa',C.mate('#7d5a3b',.7));
  C.malla('tierra',C.mate('#553b28',.95,{transparent:true,opacity:.62,depthWrite:false}),null,{orden:1});C.malla('raiz',C.mate('#f1e3c4',.7),null,{pos:[0,Y,0]});C.malla('vaso',C.vidrio(),null,{orden:4});
  var pg=C.grupo(0,Y,0),mt=C.mate('#7dbb4c',.5,{transparent:true,opacity:.72,depthWrite:false}),ta=C.malla('tallo',mt,pg,{orden:2,sombra:true}),hj=C.malla('hojas',C.mate('#3f9a45',.5,{side:C.T.DoubleSide}),pg);
  var lg=C.grupo(0,3.6,0);C.malla('lampara',C.mate('#39505e',.35,{side:C.T.DoubleSide}),lg);C.malla('bombillo',C.mate('#fff3c4',.3,{emissive:col('#ffe08a'),emissiveIntensity:2.6}),lg);
  var hz=new C.T.Mesh(new C.T.ConeGeometry(.72,1.7,36,1,true),C.brillo('#ffe08a',{opacity:.12,side:C.T.DoubleSide}));hz.position.y=-.95;hz.renderOrder=5;lg.add(hz);
  var pl=new C.T.PointLight(0xffe2a0,2.2,6,1.6);lg.add(pl);C.sol.intensity=.75;
  var N=54,ax=C.nube(N,'#d946ef',.017,{luz:.8,padre:pg,orden:3}),A=[];for(var i=0;i<N;i++)A.push([R(),R(),R()]);
  var LI=C.D.linea,PU=C.D.punta,e={l:-1},s=0,lx=-1,vd=new C.T.Vector3(),ab=new C.T.Vector3(0,-1,0);
  function en(u,q){var a=u<.5?0:1,f=(u-a*.5)*2,n=LI[0].length-1,i=Math.min(n-1,Math.floor(q*n)),g=q*n-i,P=function(k){return [mez(LI[k][i][0],LI[k][i+1][0],g),mez(LI[k][i][1],LI[k][i+1][1],g)];},x=P(a),y=P(a+1);var T1=[mez(LI[a][i][0],LI[a+1][i][0],f),mez(LI[a][i][1],LI[a+1][i][1],f)],T2=[mez(LI[a][i+1][0],LI[a+1][i+1][0],f),mez(LI[a][i+1][1],LI[a+1][i+1][1],f)];return [mez(x[0],y[0],f),mez(x[1],y[1],f),Math.atan2(T2[0]-T1[0],T2[1]-T1[1])];}
  C.chip('Luz',function(){return [lg.position.x+(e.l?0:.75),lg.position.y+(e.l?.6:0),0];},'l3-a');
  C.chip('Lado con sombra: más auxina, las células se alargan más',function(){return e.l&&Math.abs(s)>.5?[-e.l*1.25,Y+1.0,.2]:null;},'l3-n');
  C.chip('La auxina se reparte por igual',function(){return e.l?null:[1.1,Y+.9,.2];},'l3-n');
  C.chip('La raíz crece hacia abajo',function(){return [.95,.5,.5];});
  return {vista:{th:.12,ph:1.3,y:1.95,alto:4.3,ancho:4.1},leyenda:'<span><i style="background:#d946ef"></i>auxina</span><span>La curvatura real tarda varias horas</span>',
    poner:function(x){e.l=x.l;},
    marco:function(dt,t,qt){var i,p,k=qt?1:1-Math.pow(.05,dt);lx=mez(lx,e.l,k);s=mez(s,e.l,qt?1:1-Math.pow(.32,dt));var u=Math.abs(s),d=s<0?-1:1;
      lg.position.set(lx*1.75,mez(3.75,2.55,Math.abs(lx)),0);vd.set(-lg.position.x,(Y+1.25)-lg.position.y,0).normalize();lg.quaternion.setFromUnitVectors(ab,vd);
      pg.scale.x=d;pg.scale.z=d;forma(ta,u*2);var a=u<.5?0:1,f=(u-a*.5)*2;hj.position.set(mez(PU[a][0],PU[a+1][0],f),mez(PU[a][1],PU[a+1][1],f),0);hj.rotation.z=-mez(PU[a][2],PU[a+1][2],f);
      /* baja desde la punta; con luz de lado, cerca de dos de cada tres van por el lado de la sombra */
      var som=.5+.18*Math.min(1,Math.abs(lx));
      for(i=0;i<N;i++){p=A[i];var q=1-((p[0]+t*.07)%1)*.72,c=en(u,q),la=p[1]<som?-1:1,ds=la*(.012+.026*p[2])*(q>.93?(1-q)/.07:1)*(Math.abs(lx)>.05?Math.sign(lx)*d:1);ax.at(i,c[0]+Math.cos(c[2])*ds,c[1]-Math.sin(c[2])*ds,.034*Math.sin(p[0]*40),1);}ax.listo();}};
};

/* ═════════════ 7. REACTIVOS ═════════════  estado {al:'Arepa', act:0..3, tubos:[{n:'Lugol',col:'#…'|null,pos:bool,capa:bool}]} */
ESC.reactivos=function(C){
  C.malla('mesa',C.mate('#c8d2d0',.5));C.malla('gradilla',C.mate('#d99c57',.65));C.malla('bandeja',C.mate('#d99c57',.65),null,{pos:[0,1.35,0]});
  var vid=C.vidrio(),T4=[],gris='#efe3c4';
  for(var i=0;i<4;i++){var x=-1.2+.8*i,g=C.grupo(x,.1,0),ml=C.liq(gris,.96),mc=C.liq('#e0582a',.95);C.malla('liquido',ml,g,{orden:1});var ca=C.malla('capa',mc,g,{orden:2,pos:[0,.001,0]});C.malla('tubo',vid,g,{orden:4});T4.push({x:x,ml:ml,ca:ca,c:col(gris),n:0});}
  var go=C.grupo(-1.2,2.75,0),mrx=C.liq('#e0b04a',.95);C.malla('reactivo',mrx,go,{orden:1});C.malla('gotero',vid,go,{orden:4});C.malla('pera',C.mate('#d6452f',.5),go);var gt=C.malla('gota',mrx,null,{orden:2});
  var vap=C.nube(14,'#ffffff',.05,{op:.25,orden:6,luz:.8}),e={act:0,tubos:[]},x=-1.2,t0=0,cg=C.chip('',function(){return [x+.55,3.55,0];},'l3-n');
  var ch=T4.map(function(o,i){return C.chip('',function(){return e.tubos[i]?[o.x,.42,.6]:null;});}),RG=['#e0b04a','#7fb2e6','#f08a78','#4a86d0'];
  return {vista:{th:.18,ph:1.36,y:1.85,alto:4.9,ancho:4.1},leyenda:'<span>Cada tubo tiene la misma muestra; el reactivo es lo que cambia</span>',
    poner:function(n){if(n.act!==e.act||n.al!==e.al)t0=0;if(n.al!==e.al)T4.forEach(function(o){o.c=col(gris);});e=n;cg.texto(n.tubos[n.act].n);n.tubos.forEach(function(q,i){ch[i].texto(q.n.split(' ')[0]+(q.col?(q.pos?' <b>+</b>':' <b>−</b>'):''));ch[i].e.classList.toggle('l3-a',i===n.act);});mrx.color.copy(col(RG[n.act]));},
    marco:function(dt,t,qt){t0+=dt;if(qt)t0=9;var k=qt?1:1-Math.pow(.004,dt),i;x=mez(x,-1.2+.8*e.act,k);go.position.x=x;go.position.y=2.75;
      var c=(t0-.7)/.55,n=Math.floor(c),f=c-n,cae=c>0&&n<4;gt.visible=cae;gt.position.set(x,2.7-1.35*f*f,0);
      T4.forEach(function(o,i){var q=e.tubos[i]||{},listo=q.col&&(i!==e.act||t0>1.4);o.ml.color.lerp(col(listo?(q.capa?'#f6d9cd':q.col):gris),qt?1:1-Math.pow(i===e.act?.12:.0001,dt));o.ca.visible=!!(listo&&q.capa);});
      var h=e.act===3&&t0>1?1:0;for(i=0;i<14;i++){var p=(i/14+t*.25)%1;vap.at(i,x+.07*Math.sin(p*8+i),2.25+p*.7,.05*Math.cos(p*7),h*(.4+p)*(1-p)*1.6);}vap.listo();}};
};

/* ═════════════ 8. PAPA ═════════════  estado {conc:[…], med:{conc:%}} */
ESC.papa=function(C){
  var R=C.azar;C.malla('mesa',C.mate('#7d5a3b',.7));var vid=C.vidrio(),V=[],e={conc:[0,.2,.4,.6,.8,1],med:{}},NA=16,ag=C.nube(6*NA,'#4db8ff',.026,{orden:3}),NZ=20,az=C.nube(6*NZ,'#ffffff',.017,{orden:3}),Z=[];
  for(var i=0;i<6;i++){var x=-2.25+.9*i,g=C.grupo(x,0,0);var p=C.malla('papa',C.mate('#e3bd5e',.75),g,{pos:[0,.05,0]});C.malla('liquido',C.liq('#bfe3f5',.38),g,{orden:2});C.malla('vaso',vid,g,{orden:4});V.push({x:x,p:p,k:1});
    (function(i,x){C.chip(e.conc[i].toFixed(1).replace('.',',')+' M',function(){return [x,-.02,.72];});var c=C.chip('',function(){return e.med[e.conc[i]]===undefined?null:[x,1.3,0];},'l3-n');V[i].c=c;})(i,x);}
  for(i=0;i<6*NZ;i++)Z.push([R()*6.28,.17+R()*.14,.1+R()*.68,R()*6.28]);
  return {vista:{th:.04,ph:1.2,y:.55,alto:2.4,ancho:5.7},leyenda:'<span><i style="background:#4db8ff"></i>agua que entra o sale</span><span><i style="background:#fff"></i>azúcar</span><span>El cambio de tamaño está exagerado 3 veces</span>',
    poner:function(n){e=n;V.forEach(function(v,i){var m=e.med[e.conc[i]];if(m!==undefined)v.c.texto((m>0?'+':'')+m.toFixed(1).replace('.',',')+' %');});},
    marco:function(dt,t,qt){V.forEach(function(v,i){var m=e.med[e.conc[i]],h=m!==undefined;v.k=mez(v.k,h?1+m/100:1,qt?1:1-Math.pow(.2,dt));v.p.scale.set(v.k,v.k,v.k);
        for(var j=0;j<NA;j++){var a=j*2.4+i,p=(j/NA+t*.25)%1,en=h&&m>0;if(!en)p=1-p;var r=mez(.31,.1,p);ag.at(i*NA+j,v.x+Math.cos(a)*r,.12+(j%8)/8*.5,Math.sin(a)*r,h&&j<Math.min(NA,Math.abs(m)*.9)?1:0);}
        for(j=0;j<NZ;j++){var q=Z[i*NZ+j];az.at(i*NZ+j,v.x+Math.cos(q[0]+t*.1)*q[1],q[2]+.02*Math.sin(t+q[3]),Math.sin(q[0]+t*.1)*q[1],j<e.conc[i]*NZ?1:0);}});ag.listo();az.listo();}};
};

/* ═════════════ 9. ARTERIA ═════════════  estado {r:.5..1.2} · velocidad media ∝ r² y glóbulos por tramo ∝ r²: el caudal queda ∝ r⁴ */
ESC.arteria=function(C){
  var R=C.azar,g=C.grupo(0,0,0),ds={side:C.T.DoubleSide};C.malla('adventicia',C.mate('#e3b7a6',.8,ds),g);C.malla('media',C.mate('#c9564f',.65,ds),g);C.malla('intima',C.mate('#f2b8ae',.45,ds),g);var pl=C.malla('placa',C.mate('#f0cf6a',.6,ds),g);
  var N=120,gb=C.nube(N,'#d3212c',1,{geo:geo(C.D.globulo),mat:C.mate('#d3212c',.38,{side:C.T.DoubleSide,emissive:col('#7a0c14'),emissiveIntensity:.35})}),B=[];
  for(var i=0;i<N;i++)B.push({x:-2.7+5.4*((i*.618)%1),q:Math.sqrt(R()),a:R()*6.28,s:R()*6.28,w:.4+R()});
  var e={r:1},r=1;C.chip('Pared de la arteria',function(){return [-1.75,1.5,.2];});C.chip('Placa de grasa',function(){return e.r<1?[1.3,.75*r+.3,.75]:null;},'l3-n');
  var c=C.chip('',function(){return [0,-1.55,.6];},'l3-a');
  return {vista:{th:.3,ph:1.05,y:0,alto:3.7,ancho:5.4},leyenda:'<span><i style="background:#d3212c"></i>glóbulos rojos (muy agrandados)</span><span><i style="background:#f0cf6a"></i>placa</span>',
    poner:function(x){e.r=x.r;c.texto('Radio '+Math.round(x.r*100)+' % · caudal '+Math.round(Math.pow(x.r,4)*100)+' %');},
    marco:function(dt,t,qt){r=mez(r,e.r,qt?1:1-Math.pow(.02,dt));var w=Math.max(1,r);g.scale.set(1,w,w);pl.morphTargetInfluences[0]=lim((1-r)/.5,0,1);pl.visible=r<.995;
      var n=Math.min(N,84*r*r),mx=Math.max(.1,r-.2);
      for(var i=0;i<N;i++){var b=B[i];b.x+=(qt?0:dt)*1.15*r*r*(1-.75*b.q*b.q);if(b.x>2.75)b.x-=5.5;var q=b.q*mx;gb.at(i,b.x,q*Math.sin(b.a),q*Math.cos(b.a),lim(n-i,0,1),b.s+t*b.w*.5,b.s*2,b.s*3+t*b.w*.3);}gb.listo();}};
};

/* ═════════════ 10. NEURONA ═════════════  estado {k:0..5}: reposo · umbral · entra Na⁺ · sale K⁺ · terminales · mielina
   Arriba la neurona completa; abajo, un trozo de la membrana del axón muy ampliado. En «mielina», dos neuronas compiten. */
ESC.neurona=function(C){
  var ch=innerWidth<560;   /* celular: rótulos cortos y corridos para no tapar las piezas */
  var R=C.azar,mS=C.mate('#e9a27c',.55),mx=C.mate('#f0b896',.5),mm=C.mate('#e8edf5',.38);
  function neu(y,mie){var g=C.grupo(0,y,0);C.malla('soma',mS,g);C.malla('axon',mx,g);C.malla('terminales',mS,g);if(mie)for(var i=0;i<5;i++)C.malla('mielina',mm,g,{pos:[-1.15+.6*i,0,0]});
    var L=C.nube(6,'#ffe45c',.17,{padre:g,orden:6,mat:C.brillo('#ffd84a',{opacity:.55})}),F=C.nube(4,'#ffe45c',.17,{padre:g,orden:6,mat:C.brillo('#ffd84a',{opacity:.55})});return {g:g,L:L,F:F};}
  var A=neu(1.35,true),B=neu(-1.2,false),mp=C.grupo(0,-1.15,0),CX=[-1.5,0,1.5],TY=[[2.56,.42,.1],[2.56,.15,-.18],[2.56,-.14,.2],[2.56,-.42,-.05]];
  /* bicapa de lípidos: cabezas y colas, con huecos donde van las proteínas */
  var P=[],i,j;for(i=0;i<33;i++)for(j=0;j<5;j++){var x=-2.4+.15*i,z=-.52+.16*j;if(CX.every(function(c,n){return Math.hypot(x-c,z)>(n?.27:.34);}))P.push([x,z]);}
  var cab=C.nube(P.length*2,'#e7b84f',.07,{padre:mp,luz:.08}),col_=C.nube(P.length*2,'#f3e3b0',1,{padre:mp,luz:.05,geo:new C.T.CylinderGeometry(.014,.014,.17,5)});
  P.forEach(function(p,n){[1,-1].forEach(function(s,k){cab.at(n*2+k,p[0],.215*s,p[1],1);col_.at(n*2+k,p[0],.095*s,p[1],1);});});cab.listo();col_.listo();
  C.malla('bomba',C.mate('#4fb286',.5),mp,{pos:[CX[0],0,0]});
  var cN=C.malla('canal',C.mate('#e8743b',.5),mp,{pos:[CX[1],0,0]}),cK=C.malla('canal',C.mate('#8b6fd6',.5),mp,{pos:[CX[2],0,0]}),gN=C.malla('compuerta',C.mate('#8f3412',.5),mp),gK=C.malla('compuerta',C.mate('#47308a',.5),mp);
  var tin=new C.T.Mesh(new C.T.BoxGeometry(4.95,.75,.8),new C.T.MeshBasicMaterial({color:col('#3f7fe0'),transparent:true,opacity:.2,depthWrite:false}));tin.position.set(0,-.64,-.2);tin.renderOrder=1;mp.add(tin);
  var NA=C.nube(67,'#ff9d3c',.05,{padre:mp}),KA=C.nube(62,'#b79bff',.058,{padre:mp}),NT=C.nube(28,'#c04bd6',.045,{luz:.55}),D=[];for(i=0;i<126;i++)D.push([R(),R(),R(),R()*6.28]);
  /* líneas de la lupa */
  var lu=new C.T.LineSegments(new C.T.BufferGeometry().setAttribute('position',new C.T.BufferAttribute(new Float32Array([-.25,1.27,0,-2.45,-.12,.1,-.25,1.27,0,2.45,-.12,.1]),3)),new C.T.LineBasicMaterial({color:col('#ffe9a0'),transparent:true,opacity:.55}));C.scene.add(lu);
  var k=0,VV=['−70 mV','−55 mV (umbral)','+30 mV',ch?'baja a −80 mV':'baja a −80 mV y vuelve a −70 mV'],aN=0,aK=0,cr=col('#ff5a4d'),ca=col('#3f7fe0');
  var m=function(){return k<4;};
  C.chip('Dendritas: reciben',function(){return k<5?[-2.75,2.62,0]:null;});C.chip('Cuerpo celular',function(){return k<4?[-2.75,.35,.4]:k===4?[-2.6,-.85,.4]:null;});C.chip('Axón',function(){return k<4?[.35,1.85,0]:null;});
  C.chip('Nodo de Ranvier',function(){return k===5?(ch?[-.25,.68,0]:[-.25,2.0,0]):null;},'l3-a');C.chip('Vaina de mielina',function(){return k===5?(ch?[1.45,.72,.2]:[1.05,.75,.2]):null;},'l3-n');
  C.chip(ch?'Terminales: liberan neurotransmisores':'Terminales: liberan neurotransmisores (mira la sinapsis abajo)',function(){return k===4?[1.9,1.45,0]:null;},'l3-n');
  C.chip(ch?'Con mielina: salta y llega primero':'Con mielina: el impulso salta y llega primero',function(){return k===5?(ch?[1.0,2.05,0]:[-1.0,2.95,0]):null;},'l3-v');C.chip('Sin mielina: avanza sin saltos y más lento',function(){return k===5?[.4,-.6,0]:null;},'l3-r');
  C.chip('Afuera: mucho Na⁺',function(){return m()?[-2.1,-.32,.2]:null;},'l3-a');var cv=C.chip('',function(){return m()?(ch?[-2.25,-2.05,.2]:[-1.9,-2.3,.2]):null;},'l3-n');
  C.chip('Bomba de Na⁺ y K⁺',function(){return k===0||k===3&&!ch?(ch?[0,-1.62,.4]:[CX[0]+.95,-1.55,.4]):null;},'l3-v');C.chip('Canal de Na⁺ abierto',function(){return k===1||k===2?[CX[1]+.72,-1.62,.4]:null;},'l3-a');C.chip('Canal de K⁺ abierto',function(){return k===3?[CX[2]-.05,-1.75,.4]:null;},'l3-n');
  function poro(p,c,o){var y=mez(.85,-.85,p),a=Math.max(0,Math.abs(y)-.3);return [c+Math.cos(o)*a*1.1,y,.04+Math.sin(o)*a*.45];}
  return {vista:{th:.1,ph:1.36,y:.2,x:-.1,alto:5.9,ancho:5.9},leyenda:'<span><i style="background:#ff9d3c"></i>sodio (Na⁺)</span><span><i style="background:#b79bff"></i>potasio (K⁺)</span><span><i style="background:#ffd84a"></i>impulso</span><span><i style="background:#c04bd6"></i>neurotransmisor</span><span>Todo está muy lento y no está a escala</span>',
    poner:function(e){k=e.k;cv.texto('Adentro: '+(VV[k]||''));},
    marco:function(dt,t,qt){var q=qt?1:1-Math.pow(.02,dt),i,p,x,d,T=qt?.45:t;
      mp.visible=lu.visible=k<4;B.g.visible=k===5;A.g.position.y=mez(A.g.position.y,k===4?.35:1.35,q);
      /* impulso con mielina: salta de nodo en nodo; sin mielina: avanza seguido y tarda unas 4 veces más */
      var f=(T*.55)%1*(k===5?4.6:k===4?2.6:1.5),on=k>0;if(qt&&k===4)f=1.2;
      for(i=0;i<6;i++){d=f-i*.16;A.L.at(i,-1.45+.6*i,0,0,on&&d>0?Math.max(0,1-d*2.2):0);}A.L.listo();
      for(i=0;i<4;i++){d=f-1.0;p=TY[i];A.F.at(i,p[0],p[1],p[2],on&&d>0?Math.max(0,1-d*1.6)*(k===4?1.25:1):0);}A.F.listo();
      for(i=0;i<28;i++){p=TY[i%4];d=k===4?lim((f-1.05-D[i][0]*.35)/1.1,0,1):0;NT.at(i,p[0]+.1+d*(.25+.3*D[i][1]),p[1]+(D[i][2]-.5)*(.1+.3*d),p[2]+(D[i][3]/6.28-.5)*.25,d>0?1-d*.9:0);}NT.listo();
      if(k===5){for(i=0;i<6;i++){x=-1.5+(f-i*.07)*.86;B.L.at(i,x,0,0,x>-1.5&&x<1.85?1-i*.15:0);}B.L.listo();for(i=0;i<4;i++){d=f-3.95;p=TY[i];B.F.at(i,p[0],p[1],p[2],d>0?Math.max(0,1-d*1.6):0);}B.F.listo();}
      if(k>3)return;
      aN=mez(aN,k===1?.55:k===2?1:0,q);aK=mez(aK,k===3?1:0,q);gN.position.set(CX[1]+.13*aN,-.31-.1*aN,.03);gN.rotation.z=-1.2*aN;gK.position.set(CX[2]+.13*aK,-.31-.1*aK,.03);gK.rotation.z=-1.2*aK;
      tin.material.color.lerp(k===2?cr:k===1?col('#8a72c8'):ca,q);
      /* iones de fondo: 42 Na⁺ afuera y 8 adentro; 8 K⁺ afuera y 40 adentro */
      function fondo(n,i,o,af){var y=(af?.38:-.98)+o[1]*.58;n.at(i,-2.35+4.7*o[0]+.05*Math.sin(t*1.3+o[3]),y+.035*Math.cos(t*1.7+o[3]),-.5+.75*o[2],1);}
      for(i=0;i<50;i++)fondo(NA,i,D[i],i<42);for(i=0;i<48;i++)fondo(KA,i,D[60+i],i<8);
      var na=k===1?3:k===2?14:0;for(i=0;i<14;i++){p=(i/14*(k===1?3.5:1)+T*(k===2?.75:.4))%1;x=poro(p,CX[1],i*2.4);NA.at(50+i,x[0],x[1],x[2],i<na?1:0);}
      /* bomba: por cada ATP saca 3 Na⁺ y mete 2 K⁺ */
      var u=(T*.28)%1;for(i=0;i<3;i++){p=sm(u/.45);NA.at(64+i,CX[0]+(i-1)*.16,mez(-.8,.8,p),.3,u<.5?1:0);}
      for(i=0;i<2;i++){p=sm((u-.5)/.45);KA.at(60+i,CX[0]+(i-.5)*.2,mez(.8,-.8,p),.3,u>.5?1:0);}
      for(i=0;i<12;i++){if(k===3){p=1-(i/12+T*.55)%1;x=poro(p,CX[2],i*2.4);KA.at(48+i,x[0],x[1],x[2],1);}else KA.at(48+i,0,-9,0,0);}
      NA.listo();KA.listo();}};
};

/* ═════════════ 11. SINAPSIS ═════════════  estado {k:0..3, modo:'normal'|'receptor'|'recaptacion'} */
ESC.sinapsis=function(C){
  var R=C.azar,k=0,modo='normal',i,ds={side:C.T.DoubleSide};
  C.malla('boton',C.mate('#e9a27c',.55,ds));C.malla('post',C.mate('#7fb0d8',.55,ds));var mi=C.grupo(-.55,1.12,-.35);mi.rotation.z=.5;C.malla('mito',C.mate('#d9603f',.5,{transparent:true,opacity:.6}),mi);C.malla('cresta',C.mate('#f6c39a',.5),mi);
  var XR=[-.76,-.38,0,.38,.76],RE=XR.map(function(x){var g=C.grupo(x,-.23,.02);C.malla('receptor',C.mate('#3b6fb5',.45),g);var c=C.malla('compuerta',C.mate('#173a68',.5),g),b=C.malla('bloqueo',C.mate('#5b626b',.6),g,{pos:[0,.19,.02]});return {g:g,c:c,b:b,a:0};});
  var XT=[-1.0,1.0],TR=XT.map(function(x){var g=C.grupo(x,.395,.02);g.scale.setScalar(.95);C.malla('receptor',C.mate('#49a86d',.45),g);return {g:g,b:C.malla('bloqueo',C.mate('#5b626b',.6),g,{pos:[0,-.2,.02]})};});
  var CA=[-1.17,1.17].map(function(x,j){var g=C.grupo(x,.74,.02);g.rotation.z=Math.PI/2;g.scale.setScalar(.8);C.malla('receptor',C.mate('#c9a227',.45),g);return g;});
  var VE=[[-.62,.56,.05],[0,.56,.12],[.62,.56,.05],[-.3,.85,-.1],[.36,.88,.0],[.02,1.12,-.1],[.68,.92,-.15],[-.82,.84,-.15],[.3,1.25,.05]],mv=C.liq('#f7d9a8',.42);mv.depthWrite=false;
  var ve=VE.map(function(p){return C.malla('vesicula',mv,null,{pos:p,orden:3});}),NT=C.nube(9*7,'#c04bd6',.034,{luz:.55}),O=[];for(i=0;i<63;i++){var u=R()*2-1,a=R()*6.28,r=.085*Math.cbrt(R());O.push([Math.cos(a)*Math.sqrt(1-u*u)*r,u*r,Math.sin(a)*Math.sqrt(1-u*u)*r,R()*6.28,R(),R()]);}
  var ca=C.nube(16,'#7fe07a',.04),na=C.nube(24,'#ff9d3c',.042),im=C.nube(5,'#ffd84a',.17,{orden:6,mat:C.brillo('#ffd84a',{opacity:.35})}),t0=0,tr=0;
  function lib(){return k===0?0:k===1?sm((t0-.5)/1.2):1;}
  C.chip('Neurona que envía',function(){return [-1.5,2.0,.1];},'l3-a');C.chip('Neurona que recibe',function(){return modo!=='receptor'?[-1.75,-.75,.5]:null;});C.chip('Célula que recibe (aquí, un músculo)',function(){return modo==='receptor'?[-1.75,-.75,.5]:null;});
  C.chip('Vesícula con neurotransmisores',function(){return k<2?[1.35,1.45,.2]:null;},'l3-n');C.chip('Entra calcio (Ca²⁺)',function(){return k===0?[1.75,.72,.2]:null;},'l3-v');
  C.chip('Espacio sináptico',function(){return k===1?[-1.85,.12,.2]:null;});C.chip('Receptor',function(){return k===2&&modo!=='receptor'?[1.75,-.3,.4]:null;});C.chip('Entra Na⁺: nace otra señal',function(){return k===2&&modo!=='receptor'?[-.1,-1.3,.5]:null;},'l3-v');
  C.chip('Receptor bloqueado: el mensaje no pasa',function(){return modo==='receptor'&&k>0?[.3,-.85,.5]:null;},'l3-r');
  C.chip('Una enzima destruye el neurotransmisor',function(){return k===3&&modo==='receptor'?[1.75,.12,.2]:null;},'l3-v');C.chip('Recaptación: vuelven a la neurona',function(){return k===3&&modo==='normal'?[1.6,.95,.2]:null;},'l3-v');C.chip('Recaptación bloqueada: siguen actuando',function(){return k===3&&modo==='recaptacion'?[1.5,1.0,.2]:null;},'l3-r');
  return {vista:{th:.05,ph:1.35,y:.55,alto:4.5,ancho:4.1},leyenda:'<span><i style="background:#c04bd6"></i>neurotransmisor</span><span><i style="background:#7fe07a"></i>calcio (Ca²⁺)</span><span><i style="background:#ff9d3c"></i>sodio (Na⁺)</span>',
    poner:function(e){if(e.k!==undefined&&e.k!==k||e.modo&&e.modo!==modo)tr=0;k=e.k===undefined?k:e.k;modo=e.modo||modo;RE.forEach(function(r){r.b.visible=modo==='receptor';});TR.forEach(function(r){r.b.visible=modo==='recaptacion';r.g.visible=modo!=='receptor';});},
    marco:function(dt,t,qt){if(!qt)tr+=dt;t0=qt?3:tr;var i,p,o,l=lib(),n=0,T=qt?.4:t,q=qt?1:1-Math.pow(.03,dt);
      for(i=0;i<5;i++){p=(T*.45)%1;im.at(i,0,2.6-p*1.7-i*.02,0,k===0&&i<2?(.7+.3*Math.sin(p*3)):0);}im.listo();
      for(i=0;i<16;i++){var s=i%2?1:-1;p=(i/16+T*.35)%1;ca.at(i,s*mez(1.95,.75,p),.74+Math.sin(i*2.4)*.22*Math.abs(p-.5)*2-(p>.6?(p-.6)*.4:0),.05+Math.cos(i*2.4)*.15*Math.abs(p-.5)*2,k<2?1:0);}ca.listo();
      /* tres vesículas se funden con la membrana y vacían su contenido */
      ve.forEach(function(m,i){var d=i<3,b=.015*Math.sin(t*1.4+i);m.position.set(VE[i][0]+b,VE[i][1]-(d?l*.12:0)+b,VE[i][2]);var e=d?1-l:1;m.visible=e>.03;m.scale.set(1+(d?l*.6:0),Math.max(.02,e),1+(d?l*.3:0));});
      var fuera=0;
      for(i=0;i<63;i++){o=O[i];var v=Math.floor(i/7),x=VE[v][0]+o[0],y=VE[v][1]+o[1],z=VE[v][2]+o[2],g=1;
        if(v<3&&l>0){fuera++;var w=sm((l-.35)/.65),j=i%5,dif=k===1?sm((t0-1.1-o[4]*1.2)/1.6):1,rx=XR[j]+o[0]*.5,ry=modo==='receptor'?.09+o[4]*.12:-.03+o[1]*.3;
          var mx=mez(x,VE[v][0]*1.05+(o[4]-.5)*.5,w),my=mez(y,.25-o[5]*.15,w);x=mez(mx,rx+(modo==='receptor'?(o[5]-.5)*.3:0),dif);y=mez(my,ry,dif)+.02*Math.sin(t*2.3+o[3])*w;z=mez(z,.05+o[2],dif);
          if(k===3&&modo==='receptor')g=1-sm((t0-o[4]*2)/1.2)*(qt?.75:1);
          if(k===3&&modo==='normal'){var h=sm((t0-o[4]*2.2)/1.8),ti=XT[rx<0?0:1];x=h<.6?mez(x,ti,h/.6):ti;y=h<.6?mez(y,.18,h/.6):mez(.18,.72,(h-.6)/.4);z=mez(z,.05,h);if(h>.98){x=ti*.8+o[0]*2;y=.75+o[1]*2;}}}
        NT.at(i,x,y,z,g);}NT.listo();
      var ab=(k===2||(k===3&&(modo==='recaptacion'||t0<1.4)))&&modo!=='receptor'?1:0;
      RE.forEach(function(r){r.a=mez(r.a,ab,q);r.c.position.set(.08*r.a,-.14-.05*r.a,.02);r.c.rotation.z=-1.2*r.a;});var ra=RE[0].a;
      for(i=0;i<24;i++){p=(i/24*3+T*.55+i*.37)%1;y=mez(.12,-.95,p);var e2=Math.max(0,Math.abs(y+.23)-.12);na.at(i,XR[i%5]+Math.cos(i*2.4)*e2*.45,y,.06+Math.sin(i*2.4)*e2*.25,ra>.4?ra:0);}na.listo();}};
};

/* ═════════════ 12. NEFRONA ═════════════  estado {k:0..2, agua:0|1|2 (poca, normal, mucha)} */
ESC.nefrona=function(C){
  var ch=innerWidth<560;
  var R=C.azar,D=C.D,k=0,agua=1,i,RU=D.ruta,SA=D.sangre,OV=D.ovillo;
  C.malla('glomerulo',C.mate('#d8343c',.4));C.malla('aferente',C.mate('#c9242d',.45));C.malla('capilar1',C.mate('#c4414f',.5));C.malla('capilar2',C.mate('#5b6fc4',.5));
  var tb=['proximal','asa','distal'].map(function(n,i){return C.malla(n,C.vidrio(['#ffd9a0','#ffe9a8','#ffc7a0'][i],.2,.85),null,{orden:4});});C.malla('capsula',C.vidrio('#ffe2b0',.14,.85),null,{orden:5});var mc=C.vidrio('#ffd9a0',.22,.85);C.malla('colector',mc,null,{orden:4});
  /* corteza y médula del riñón, como fondo */
  [['#c9695c',.17,1.62,2.0],['#a63a45',.2,-.95,3.1]].forEach(function(f){var m=new C.T.Mesh(new C.T.PlaneGeometry(6.2,f[3]),new C.T.MeshBasicMaterial({color:col(f[0]),transparent:true,opacity:f[1]*2,depthWrite:false}));m.position.set(-.2,f[2],-.95);m.renderOrder=0;C.scene.add(m);});
  function en(L,s){s=lim(s,0,1)*(L.length-1);var i=Math.min(L.length-2,Math.floor(s)),f=s-i,a=L[i],b=L[i+1];return [mez(a[0],b[0],f),mez(a[1],b[1],f),mez(a[2],b[2],f)];}
  var CER=RU.map(function(p){var m=9,j=0;SA.forEach(function(q,i){var d=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);if(d<m){m=d;j=i;}});return j/(SA.length-1);});
  /* s = punto del túbulo donde la partícula vuelve a la sangre (2 = no vuelve). La glucosa vuelve toda en el túbulo proximal */
  var G={agua:[84,'#4db8ff',.042],glu:[22,'#ffe04a',.046],sal:[34,'#ffffff',.034],ure:[26,'#5fd35f',.046]},M=D.marcas;
  Object.keys(G).forEach(function(n){var g=G[n];g.n=C.nube(g[0],g[1],g[2],{luz:.5,orden:3});g.p=[];for(var i=0;i<g[0];i++){var u=R();g.p.push({f:i/g[0],o:R()*6.28,q:Math.sqrt(R())*.06,u:u,v:R()});}});
  function sale(n,p,i){if(n==='glu')return .04+p.u*(M[0]-.06);if(n==='ure')return i%2?2:.05+p.u*M[0];if(n==='sal')return i%9===0?2:p.u<.66?.05+p.u*(M[0]-.05)/.66:mez((M[0]+M[1])/2,M[2],(p.u-.66)/.34);
    var fin=[2,5,8][agua];if(i%28<1||i<fin)return 2;return p.u<.67?.04+p.u/.67*(M[0]-.05):p.u<.84?mez(M[0],(M[0]+M[1])/2,(p.u-.67)/.17):agua<2?mez(M[2],.97,(p.u-.84)/.16):p.v<.3?mez(M[2],.97,p.v/.3):2;}
  var gb=C.nube(26,'#d3212c',.52,{geo:geo(D.globulo),mat:C.mate('#ff6a6a',.4,{side:C.T.DoubleSide,emissive:col('#c21f2a'),emissiveIntensity:.7})}),pr=C.nube(9,'#b57bff',.075,{luz:.5}),ol=C.nube(12,'#ffd23c',.05,{luz:.4}),cq=[col('#e08a1c'),col('#ffd23c'),col('#fff2a6')],L=['unos 0,6 L al día, de color amarillo oscuro','unos 1,5 L al día, amarilla','unos 3 L al día, casi transparente'];
  C.chip('Arteriola: llega la sangre',function(){return k===0&&!ch?[-2.55,2.6,0]:null;},'l3-r');C.chip(ch?'Glomérulo':'Glomérulo: filtra la sangre',function(){return k===0?(ch?[-2.75,1.35,.2]:[-1.75,2.25,.2]):null;},'l3-a');C.chip('Cápsula: recoge lo filtrado',function(){return k===0?(ch?[-1.6,.35,.3]:[-1.35,.72,.3]):null;});C.chip('Pasan agua, sales, glucosa y urea',function(){return k===0?(ch?[-1.75,-.75,.4]:[-.35,1.1,.4]):null;},'l3-v');
  C.chip(ch?'Aquí vuelve toda la glucosa':'Primer tramo del túbulo: vuelve toda la glucosa',function(){return k===1?(ch?[-1.0,.5,.2]:[-.75,2.55,.2]):null;},'l3-a');C.chip('Asa: vuelven agua y sales',function(){return k===1?[-.55,-1.1,.2]:null;});C.chip('Capilares: recogen lo útil',function(){return k===1?(ch?[-1.9,-.35,.2]:[-1.7,.35,.2]):null;},'l3-r');
  C.chip('Tubo colector',function(){return k>0?[2.3,.3,.2]:null;},'l3-n');var co=C.chip('',function(){return k===2?[-1.5,-2.0,.3]:null;},'l3-n');C.chip('La sangre limpia sigue su camino',function(){return k===2?[1.6,2.75,0]:null;},'l3-r');
  C.chip('Corteza del riñón',function(){return k===2?[-2.6,1.0,0]:null;});C.chip('Médula del riñón',function(){return k===2?[-2.6,-.9,0]:null;});
  return {vista:{th:.06,ph:1.4,y:-.15,x:-.15,alto:5.9,ancho:5.4},leyenda:'<span><i style="background:#4db8ff"></i>agua</span><span><i style="background:#ffe04a"></i>glucosa</span><span><i style="background:#fff"></i>sales</span><span><i style="background:#5fd35f"></i>urea</span><span><i style="background:#b57bff"></i>proteínas</span><span><i style="background:#ff6a6a"></i>glóbulos rojos</span><span>No está a escala</span>',
    poner:function(e){if(e.k!==undefined)k=e.k;if(e.agua!==undefined)agua=e.agua;co.texto('Orina: '+L[agua]);},
    marco:function(dt,t,qt){var i,q=qt?1:1-Math.pow(.05,dt);mc.color.lerp(cq[agua],q);
      Object.keys(G).forEach(function(n){var g=G[n];g.p.forEach(function(p,i){
        var s=((p.f+(qt?0:t)*.035)%1)*1.25,sa=sale(n,p,i),x,r=p.q,a=p.o+t*.3,ta=1;
        if(s<.06){x=en(OV,.45+.4*p.v);var y=RU[0],w=s/.06;x=[mez(x[0],y[0],w),mez(x[1],y[1],w),mez(x[2],y[2],w)];}
        else{var u=(s-.06)/.94;if(u<sa){if(u>1){ta=0;x=[0,-9,0];}else x=en(RU,u);if(n==='agua'&&agua<2&&u>M[2])r*=1;}
          else{var j=en2(sa),v=(u-sa);if(v<.05){var A=en(RU,sa),B=en(SA,j);w=sm(v/.05);x=[mez(A[0],B[0],w),mez(A[1],B[1],w),mez(A[2],B[2],w)];}else{x=en(SA,Math.min(1,j+(v-.05)*1.1));if(j+(v-.05)*1.1>=1)ta=0;r*=.6;}}}
        /* se resalta la parte que se está estudiando */
        g.n.at(i,x[0]+Math.cos(a)*r,x[1]+Math.sin(a)*r,x[2]+Math.sin(a*1.3)*r,ta*(k===0&&s>.4?.55:1));});g.n.listo();});
      for(i=0;i<26;i++){var s=((i/26+(qt?0:t)*.05)%1),p=s<.45?en(OV,s/.45):en(SA,(s-.45)/.55);gb.at(i,p[0],p[1],p[2]+.03,1,i+t,i*2,t*.5);}gb.listo();
      for(i=0;i<9;i++){var s2=((i/9+.03+(qt?0:t)*.05)%1),p2=s2<.45?en(OV,s2/.45):en(SA,(s2-.45)/.55);pr.at(i,p2[0],p2[1],p2[2]+.04,1);}pr.listo();
      ol.m.material.color.copy(mc.color);ol.m.material.emissive.copy(mc.color);var ng=[2,4,9][agua];for(i=0;i<12;i++){var g2=(i/ng+(qt?.3:t)*.45)%1;ol.at(i,1.62+.05*Math.sin(i*2),-2.1-g2*g2*.55,.0,k===2&&i<ng?1:0);}ol.listo();}};
  function en2(s){return CER[Math.round(lim(s,0,1)*(CER.length-1))];}
};

/* recorrido por puntos [t,x,y,z]: posición en el momento u */
function ruta(P,u){var i=0;if(u<=P[0][0])return P[0].slice(1);while(i<P.length-1&&u>P[i+1][0])i++;if(i===P.length-1)return P[i].slice(1);var a=P[i],b=P[i+1],f=sm((u-a[0])/(b[0]-a[0]));return [mez(a[1],b[1],f),mez(a[2],b[2],f),mez(a[3],b[3],f)];}

/* arma una flor con las piezas de Blender. Le falta el pétalo del frente, para que se vea el pistilo cortado */
function armarFlor(C,padre,color){
  var DS={side:C.T.DoubleSide},f={g:C.grupo(0,0,0,padre),pet:[],est:[],ov:[],mat:{}},i,a,g;
  function M(k,c,r,o){return f.mat[k]=C.mate(c,r,Object.assign({emissive:col('#ffb020'),emissiveIntensity:0},o));}
  function parte(k,ang){var g=C.grupo(0,0,0,f.g);g.rotation.y=ang||0;g.userData.toca=k;return g;}
  M('pedunculo','#6fae45',.6);M('sepalos','#7fbf4d',.6,DS);M('petalos',color||'#f08db8',.5,DS);M('nectar','#ffd23c',.25);M('ovario','#a6d982',.5,DS);M('ovulos','#fffbe8',.5);M('estilo','#b9e39a',.5,DS);M('estigma','#5fa83e',.35);M('filamento','#f3e6b8',.6);M('antera','#f2a81e',.6);
  C.malla('pedunculo',f.mat.pedunculo,parte('pedunculo'));
  for(i=0;i<5;i++){a=-Math.PI/2+i*Math.PI*.4;g=parte('sepalos',a+Math.PI*.2);C.malla('sepalo',f.mat.sepalos,g);if(i){g=parte('petalos',a);g.userData.a=a;C.malla('petalo',f.mat.petalos,g);f.pet.push(g);}
    g=parte('filamento',a+Math.PI*.2);C.malla('filamento',f.mat.filamento,g);f.est.push(g);g=parte('antera',a+Math.PI*.2);C.malla('antera',f.mat.antera,g);f.est.push(g);}
  [-2.45,-.7,.75,2.4].forEach(function(x){g=parte('nectar');C.malla('nectario',f.mat.nectar,g,{pos:[Math.sin(x)*.43,.1,Math.cos(x)*.43]});});
  f.gO=parte('ovario');C.malla('ovario',f.mat.ovario,f.gO);f.gS=C.grupo(0,0,0,f.g);g=C.grupo(0,0,0,f.gS);g.userData.toca='estilo';C.malla('estilo',f.mat.estilo,g);g=C.grupo(0,0,0,f.gS);g.userData.toca='estigma';C.malla('estigma',f.mat.estigma,g);
  f.PO=[[-.12,.58,.1],[.12,.5,.1],[-.12,.3,.1],[.12,.24,.1]];f.PO.forEach(function(p){g=parte('ovulos');var m=C.malla('ovulo',f.mat.ovulos,g,{pos:p});f.ov.push(m);});
  /* el hueco del frente mira hacia +z */
  return f;
}

/* ═════════════ 13. FLOR ═════════════  estado {sel:'petalos'…}: se tocan sus partes */
ESC.flor=function(C){
  var f=armarFlor(C),sel='',N={petalos:['Pétalos',[1.75,1.35,0]],sepalos:['Sépalos',[1.05,-.55,.5]],antera:['Antera',[-1.15,1.95,.4]],filamento:['Filamento',[-1.0,.95,.6]],estigma:['Estigma',[.1,2.6,0]],estilo:['Estilo',[.55,1.65,.2]],ovario:['Ovario',[.95,.5,.6]],ovulos:['Óvulos',[-.85,.35,.7]],nectar:['Nectarios',[-.95,-.05,.7]],pedunculo:['Pedúnculo',[.75,-1.0,0]]};
  C.chip('Toca una parte',function(){return sel?null:[-1.7,2.45,0];},'l3-n');C.chip('Se quitó un pétalo y se abrió el pistilo para ver adentro',function(){return sel?null:[1.6,-1.0,0];});
  Object.keys(N).forEach(function(k){C.chip(N[k][0],function(){return sel===k?N[k][1]:null;},'l3-a');});
  return {vista:{th:.12,ph:1.18,y:.55,alto:4.5,ancho:4.3},tocables:[f.g],toque:function(k){if(C.op.alTocar)C.op.alTocar(k);},
    poner:function(e){if(e.sel!==undefined)sel=e.sel;},
    marco:function(dt,t,qt){var p=qt?.8:.6+.4*Math.sin(t*3.2);Object.keys(f.mat).forEach(function(k){f.mat[k].emissiveIntensity=k===sel?.9*p:0;});f.pet.forEach(function(g,i){g.rotation.z=.025*Math.sin(t*1.1+i);});}};
};

/* ═════════════ 14. POLINIZACIÓN ═════════════  estado {k:0..4, modo:'abeja'|'colibri'|'nadie'} */
ESC.polinizacion=function(C){
  var R=C.azar,k=0,modo='abeja',tr=0,DS={side:C.T.DoubleSide},E=.8,XA=-1.35,XB=1.75,Y=-.75,i,pf=0,seca=0,fr=0;
  var A=armarFlor(C),B=armarFlor(C);A.g.position.set(XA,Y,0);B.g.position.set(XB,Y,0);A.g.scale.setScalar(E);B.g.scale.setScalar(E);
  var cR=col('#f08db8'),cC=col('#e8452f'),cS=col('#a07a4a'),cV=col('#a6d982'),cM=col('#d8433a'),cO=col('#fffbe8'),cSe=col('#7a4a22');
  /* abeja */
  var ab=C.grupo(),ag=C.grupo(0,0,0,ab);C.malla('ab_cuerpo',C.mate('#f0a81c',.7),ag);C.malla('ab_oscuro',C.mate('#2b1c12',.55),ag);var va=C.vidrio('#e8f6ff',.3,.8),AL=[1,-1].map(function(s){var h=C.grupo(-.02,.16,s*.08,ag),m=C.malla('ab_ala',va,h,{orden:5});m.scale.z=s;return h;});ab.scale.setScalar(.8);
  /* colibrí */
  var co=C.grupo(),cg=C.grupo(0,0,0,co);C.malla('co_cuerpo',C.mate('#1f9d63',.35,{metalness:.35}),cg);C.malla('co_pico',C.mate('#20242a',.4),cg);C.malla('co_gola',C.mate('#8a3fd1',.25,{metalness:.5}),cg);C.malla('co_cola',C.mate('#12543a',.45),cg);
  [1,-1].forEach(function(s){C.malla('ojo',C.mate('#0c0f12',.15),cg,{pos:[.17,.15,s*.125]});});var CL=[1,-1].map(function(s){var h=C.grupo(-.2,.03,s*.13,cg),m=C.malla('co_ala',C.mate('#2f6b57',.6,DS),h);m.scale.z=s;return h;});
  var gp=C.nube(26,'#ffe04a',.042,{luz:.5}),gs=C.nube(9,'#ffe04a',.05,{luz:.5}),PG=[];for(i=0;i<26;i++)PG.push([R()*6.28,R(),R(),R()]);
  /* tubos polínicos: uno por óvulo; bajan por el estilo */
  var TB=B.PO.map(function(o,i){var x=(i-1.5)*.016;return [[(i-1.5)*.07,2.22,.06],[x,2.1,.02],[x,1.5,.0],[x,.95,.01],[o[0]*.35,.78,.06],[o[0]*.75,o[1]+.12,.12],[o[0],o[1]+.07,.14]];}),NP=90,tu=C.nube(4*NP,'#ffef9a',.0165,{luz:.6,padre:B.g}),gm=C.nube(8,'#3f7fe0',.026,{luz:.7,padre:B.g,orden:4}),oo=C.nube(4,'#e0508a',.03,{luz:.6,padre:B.g});
  function enT(P,s){s=lim(s,0,1)*(P.length-1);var a=Math.min(P.length-2,Math.floor(s)),f=s-a;return [0,1,2].map(function(j){return mez(P[a][j],P[a+1][j],f);});}
  var V={th:.08,ph:1.28,y:.2,x:.1,alto:4.5,ancho:6.7},sin=function(){return modo==='nadie';};
  C.chip('Los colores y el néctar atraen',function(){return k===0&&!sin()?[XA+.2,1.95,0]:null;},'l3-a');C.chip('Se le pega el polen',function(){return k===0&&!sin()&&tr>3.2?[XA-.9,-.35,.6]:null;},'l3-n');
  C.chip('Flor de otra planta de la misma especie',function(){return k<2?[XB,1.95,0]:null;});C.chip('El polen queda en el estigma',function(){return k===1&&!sin()&&tr>3.4?[XB+.4,-.2,.8]:null;},'l3-v');
  C.chip('Nadie lleva el polen',function(){return k<2&&sin()?[.2,.9,0]:null;},'l3-r');
  C.chip('Grano de polen',function(){return k===2&&!sin()?[XB+.75,1.25,0]:null;},'l3-n');C.chip('Tubo polínico: baja por el estilo',function(){return k===2&&!sin()?[XB+.85,.55,.1]:null;},'l3-a');C.chip('Óvulo',function(){return (k===2||k===3)&&!sin()?[XB-.85,-.35,.4]:null;});
  C.chip('Gameto masculino + gameto femenino',function(){return k===3&&!sin()?[XB+.95,-.1,.4]:null;},'l3-v');
  C.chip('El otro gameto ayuda a formar la reserva de alimento',function(){return k===3&&!sin()&&tr>2.6?[XB-1.0,.45,.3]:null;});C.chip('Sin polen no hay fecundación',function(){return (k===2||k===3)&&sin()?[XB+.7,.6,.1]:null;},'l3-r');
  C.chip('El ovario se vuelve fruto',function(){return k===4&&!sin()?[XB+1.0,.65,.3]:null;},'l3-v');C.chip('Los óvulos se vuelven semillas',function(){return k===4&&!sin()?[XB-1.0,-.45,.5]:null;},'l3-n');C.chip('La flor se marchita y no da fruto',function(){return k===4&&sin()?[XB,1.0,.3]:null;},'l3-r');
  function pinta(f,q,rol){var tub=modo==='colibri'?1:0;f.pet.forEach(function(g,i){var m=g.children[0];m.morphTargetInfluences[0]=mez(m.morphTargetInfluences[0],tub,q);
      if(rol){var c=sm(pf*1.6-i*.15);g.position.y=-c*1.1;g.rotation.y=g.userData.a;g.rotation.z=seca*-.5;g.scale.setScalar(Math.max(.001,1-c));}});
    f.mat.petalos.color.lerp(rol&&seca>.4?cS:tub?cC:cR,q);}
  return {vista:V,leyenda:'<span><i style="background:#ffe04a"></i>polen</span><span><i style="background:#3f7fe0"></i>gametos masculinos</span><span><i style="background:#e0508a"></i>gameto femenino</span><span>No está a escala</span>',
    repetir:function(){tr=0;},
    poner:function(e){if(e.k!==undefined)k=e.k;if(e.modo)modo=e.modo;tr=0;},
    marco:function(dt,t,qt){tr+=dt;var u=qt?5.4:tr,q=qt?1:1-Math.pow(.04,dt),i,j,p,w,n,no=sin();
      var z=k===4?[XB,-.05,4.3,3.9]:k>1?[XB,.02,3.5,3.4]:[.1,.2,4.5,6.7],qz=qt?1:1-Math.pow(.12,dt);V.x=mez(V.x,z[0],qz);V.y=mez(V.y,z[1],qz);V.alto=mez(V.alto,z[2],qz);V.ancho=mez(V.ancho,z[3],qz);
      A.g.visible=V.x<1.35;
      /* final: caen pétalos y estambres, y crece el ovario (o todo se marchita) */
      var fin=k===4?sm((u-.4)/2.6):0;pf=fin;seca=k===4&&no?sm(u/2):0;fr=k===4&&!no?sm((u-1.6)/2.8):0;
      pinta(A,q,false);pinta(B,q,true);
      B.est.forEach(function(g){g.position.y=-fin*.9;g.scale.setScalar(Math.max(.001,1-fin));});B.gS.scale.set(1-.55*fin,1-(fr*.62),1-.55*fin);B.gS.position.y=fr*1.02-.285*seca;
      var gO=1+fr*.95;B.gO.scale.setScalar(gO*(1-.3*seca));B.mat.ovario.color.copy(cV).lerp(no?cS:cM,no?seca:fr);B.mat.sepalos.color.copy(col('#7fbf4d')).lerp(cS,seca);B.mat.estilo.color.copy(col('#b9e39a')).lerp(cS,fin);B.mat.estigma.color.copy(col('#5fa83e')).lerp(cS,fin);
      B.ov.forEach(function(m,i){var o=B.PO[i];m.position.set(o[0]*gO,o[1]*gO,o[2]*gO);m.scale.setScalar((1+fr*.75)*(1-.5*seca));});B.mat.ovulos.color.copy(cO).lerp(no?cS:cSe,no?seca:fr);
      /* visitante */
      var esA=modo==='abeja',X=esA?ab:co,dx=esA?-.18:-1.02,dy=esA?1.33:1.34;ab.visible=k<2&&esA;co.visible=k<2&&modo==='colibri';
      var P=k===0?[[0,-4.2,1.9,.6],[2.4,XA+dx,Y+dy+(esA?0:.05),esA?.42:.25],[9,XA+dx,Y+dy,esA?.42:.25]]:[[0,XA+dx,Y+dy,esA?.42:.25],[1,XA+dx+.5,Y+dy+.75,.7],[2.8,XB+dx+(esA?-.05:.42),Y+dy+(esA?.52:.5),esA?.1:.06],[9,XB+dx+(esA?-.05:.42),Y+dy+(esA?.52:.5),esA?.1:.06]];
      p=ruta(P,u);X.position.set(p[0],p[1]+.035*Math.sin(t*3),p[2]);X.rotation.z=(esA?-.12:-.3)+.05*Math.sin(t*2);var al=qt?.5:Math.sin(t*34);
      AL.forEach(function(h,i){h.rotation.x=(i?1:-1)*(.35+.5*al);});CL.forEach(function(h,i){h.rotation.x=(i?1:-1)*(.15+.75*al);});
      /* polen: se pega en el cuerpo en la primera flor y parte queda en el estigma de la segunda */
      n=no||k>1?0:k===0?26*sm((u-2.6)/1.8):26-16*sm((u-3)/1.2);X.updateMatrixWorld();var v=new C.T.Vector3();
      for(i=0;i<26;i++){var g=PG[i],a=g[0];if(esA)v.set(-.2+.4*g[1],-.17*Math.abs(Math.cos(a)),.2*Math.sin(a));else v.set(.14+.2*g[1],.12+.07*Math.cos(a),.1*Math.sin(a));X.localToWorld(v);gp.at(i,v.x,v.y,v.z,lim(n-i,0,1));}gp.listo();
      w=no||k===0?0:k===1?sm((u-3)/1.2):k<4?1:1-fin;
      for(i=0;i<9;i++){a=i*2.4;var ra=i<4?0:.05+.012*i;var T0=TB[i%4][0];gs.at(i,XB+E*(i<4?T0[0]:ra*Math.cos(a)*1.3),Y+E*(i<4?2.26:2.24),E*(i<4?T0[2]+.03:ra*Math.sin(a)),w);}gs.listo();
      /* tubos polínicos y gametos */
      var la=no||k<2||k===4?0:k===2?sm((u-.4)/4.6):1;for(i=0;i<4;i++)for(j=0;j<NP;j++){var s=j/(NP-1);p=enT(TB[i],s);tu.at(i*NP+j,p[0],p[1],p[2],s<=la&&la>.01?1:0);}tu.listo();
      var fe=k===3&&!no?sm((u-.8)/1.8):0;for(i=0;i<4;i++){for(j=0;j<2;j++){p=enT(TB[i],Math.max(0,la-.05-j*.05));var o=B.PO[i];gm.at(i*2+j,mez(p[0],o[0]+(j?.015:0),fe),mez(p[1],o[1]+(j?-.03:.048),fe),mez(p[2]+.02,o[2]+.085,fe),la>.06?1:0);}
        oo.at(i,B.PO[i][0],B.PO[i][1]+.045,B.PO[i][2]+.075,(k===2||k===3)&&!no?1+.35*fe:0);}gm.listo();oo.listo();}};
};

/* ═════════════ 15. DEFENSAS ═════════════  estado {k:0..3}: barreras · innata · adaptativa · vacuna */
ESC.inmune=function(C){
  var R=C.azar,k=0,tr=0,i,DS={side:C.T.DoubleSide},ab=0,infl=0,mp=C.mate('#eab08c',.6);
  var pi=C.malla('piel_i',mp),pd=C.malla('piel_d',mp);var mv=C.mate('#d8505a',.5,DS),va=C.malla('vaso',mv,null,{pos:[0,-1.75,0]});
  var fo=new C.T.Mesh(new C.T.PlaneGeometry(9,3.6),new C.T.MeshBasicMaterial({color:col('#d98a86'),transparent:true,opacity:.3,depthWrite:false}));fo.position.set(0,-1.0,-.75);C.scene.add(fo);
  var gb=C.nube(22,'#d3212c',1,{geo:geo(C.D.globulo),mat:C.mate('#e03a3a',.4,DS)}),GB=[];for(i=0;i<22;i++)GB.push([R(),R()*6.28,Math.sqrt(R())*.2,R()*6]);
  function celula(n,c,nu,cn,op){var g=C.grupo(),m=C.liq(c,op||.55);m.roughness=.4;m.depthWrite=false;C.malla(nu,C.mate(cn,.5),g);C.malla(n,m,g,{orden:4});g.userData.m=m;return g;}
  var ma=celula('macrofago','#f7cf7e','nucleo_m','#8a5fc0',.72),N=[0,1].map(function(){return celula('neutrofilo','#ffe9ef','nucleo_n','#7a4fc4');}),lb=celula('linfocito','#8fd0ff','nucleo_l','#2f62b5'),lt=celula('linfocito','#a8ebb0','nucleo_l','#2c8a4b'),ci=celula('celula','#f0b9a0','nucleo_c','#b5654a'),me=[0,1,2,3].map(function(){return celula('linfocito','#cdb8ff','nucleo_l','#6a45c9');});
  var gB=geo(C.D.bacteria),ba=C.nube(9,'#5fae3a',1,{geo:gB,mat:C.mate('#7cc944',.45)}),bv=C.nube(5,'#9aa39a',1,{geo:gB,mat:C.mate('#aab3aa',.7)}),an=C.nube(40,'#ffd23c',1,{geo:geo(C.D.anticuerpo),mat:C.mate('#ffd23c',.35,{emissive:col('#ffd23c'),emissiveIntensity:.35})}),vi=C.nube(6,'#b04be0',1,{geo:geo(C.D.virus),mat:C.mate('#c062ea',.4)});
  var u=0,L=11,BX=[];for(i=0;i<9;i++)BX.push([R(),R(),R(),R()*6.28]);
  /* lugares de los microbios en el tejido */
  var PB=[[-1.35,.0,.15],[-.95,-.45,.2],[.35,-.25,.2],[.75,.05,.1],[-.2,-.65,.25],[1.35,-.5,.15]];
  C.chip('Piel sana: los microbios no pasan',function(){return k===0?[0,2.25,0]:null;},'l3-v');C.chip('Capas de células muy unidas',function(){return k===0?[-1.9,.25,.5]:null;});
  C.chip('Vaso sanguíneo',function(){return k===0||k===2?[1.7,-1.15,.5]:null;},'l3-r');
  C.chip('Herida',function(){return k===1&&u<4?[.95,1.75,.3]:null;},'l3-r');C.chip('Macrófago: se come microbios',function(){return k===1?[-2.0,.85,.5]:null;},'l3-a');C.chip('Neutrófilos: salen de la sangre',function(){return k===1&&u>2?[1.7,-.95,.5]:null;},'l3-n');C.chip('Vaso ensanchado: inflamación',function(){return k===1?[-1.5,-1.2,.5]:null;},'l3-r');
  C.chip('Linfocito B',function(){return k===2?[-2.35,.42,.3]:null;});C.chip('Anticuerpos: marcan al microbio',function(){return k===2?[-.75,.5,.4]:null;},'l3-n');C.chip('Linfocito T',function(){return k===2&&u>1?[2.45,.42,.3]:null;},'l3-v');C.chip('Célula infectada con virus',function(){return k===2&&u<7.5?[1.2,-1.0,.4]:null;},'l3-r');C.chip('La célula infectada se destruye',function(){return k===2&&u>=7.5?[1.2,-1.0,.4]:null;},'l3-v');C.chip('Célula de memoria',function(){return k===2&&u>6?[-2.0,-1.1,.4]:null;},'l3-a');
  C.chip('Vacuna: microbios inactivados',function(){return k===3&&u<5?[.3,.5,.3]:null;},'l3-n');C.chip('Quedan células de memoria',function(){return k===3&&u>3?[-1.8,-1.12,.3]:null;},'l3-a');C.chip('Llega el microbio de verdad',function(){return k===3&&u>=5.6&&u<9.8?[1.3,1.75,.3]:null;},'l3-r');C.chip('Respuesta rápida: no te enfermas o te da más leve',function(){return k===3&&u>=9.8?[.9,.5,.3]:null;},'l3-v');
  function pon(g,p,s,t,f){g.visible=s>.02;g.position.set(p[0],p[1]+.02*Math.sin(t*1.6+f),p[2]);g.scale.setScalar(Math.max(.001,s*(1+.02*Math.sin(t*2.2+f))));g.rotation.z=.12*Math.sin(t*.7+f);}
  return {vista:{th:.05,ph:1.36,y:-.15,alto:4.9,ancho:5.6},leyenda:'<span><i style="background:#7cc944"></i>bacterias</span><span><i style="background:#c062ea"></i>virus</span><span><i style="background:#ffd23c"></i>anticuerpos</span><span>No está a escala</span>',
    poner:function(e){if(e.k!==undefined)k=e.k;tr=0;},
    marco:function(dt,t,qt){tr+=dt;L=k===3?14:11;u=qt?[3,6.2,8.4,10.1][k]:k===0?tr:tr%L;var q=qt?1:1-Math.pow(.05,dt),i,j,p,s,o,a,h,vis=k===0?1:sm(u/.5)*(1-sm((u-L+.6)/.6));if(qt)vis=1;
      ab=mez(ab,k===1||k===3&&u>5.2?1:0,q);pi.position.x=-.42*ab;pd.position.x=.42*ab;
      infl=mez(infl,k===1&&u>1.5?1:0,q);va.scale.set(1,1+.22*infl,1+.22*infl);fo.material.opacity=.3+.22*infl;fo.material.color.copy(col('#d98a86')).lerp(col('#e8483c'),infl*.7);
      for(i=0;i<22;i++){o=GB[i];a=(o[0]+(qt?0:t)*.05)%1;gb.at(i,-3.3+6.6*a,-1.75+Math.cos(o[1])*o[2]*(1+.2*infl),Math.sin(o[1])*o[2]*.8+.05,.9,o[3]+t,o[3],t*.6);}gb.listo();
      /* fagocitos: persiguen, atrapan (el microbio entra) y digieren */
      var F=[[ma,[[0,-2.0,-.35,0],[2.6,-2.0,-.35,0],[4,-1.45,-.02,.05],[5,-1.45,-.02,.05],[6.2,-1.0,-.4,.05],[L,-1.1,-.4,.05]],[[0,4],[1,6.2]]],[N[0],[[0,.1,-1.75,0],[1.8,.1,-1.75,0],[3.6,.3,-.75,.05],[4.6,.35,-.27,.1],[5.6,.35,-.27,.1],[7,-.15,-.62,.1],[L,-.15,-.62,.1]],[[2,4.6],[4,7]]],[N[1],[[0,1.2,-1.75,0],[2.2,1.2,-1.75,0],[4,1.2,-.7,.05],[5.2,1.3,-.5,.05],[6,1.3,-.5,.05],[7.4,.78,.0,.05],[L,.78,0,.05]],[[5,5.2],[3,7.4]]]],com={};
      F.forEach(function(f,i){var on=k===1;p=ruta(f[1],u);if(on)f[2].forEach(function(b){com[b[0]]={t:b[1],p:p,j:b[0]};});if(i||k===1)pon(f[0],p,on?vis*(i?.95:1):0,t,i);});
      if(k===2){p=ruta([[0,-.2,-1.0,0],[7,-.2,-1.0,0],[8.6,-.35,-.42,.0],[L,-.35,-.42,0]],u);pon(ma,p,.85*vis,t,0);}else if(k===3){p=ruta([[0,-2.6,-1.0,0],[7.8,-2.6,-1.0,0],[9.9,.05,-.35,0],[L,.05,-.35,0]],u);pon(ma,p,.9*vis*sm((u-7.4)/.6),t,0);}else if(k!==1)ma.visible=false;
      /* bacterias */
      for(i=0;i<9;i++){o=BX[i];var x=0,y=-9,z=0,e=0,rz=o[3],ry=0;
        if(k===0){a=(o[0]+(qt?.3:tr)*.16)%1;x=-2.4+4.8*((i+.5)/9)+.25*Math.sin(t*.7+o[3]);y=1.44+.3*Math.abs(Math.cos(a*Math.PI*2));z=.1+.3*o[1];e=1;rz=.5*Math.sin(t+o[3]);}
        else if(i<6&&(k===1||k===3)){var t0=k===1?.3+i*.28:5.5+i*.16;s=u-t0;if(s>0){p=ruta([[0,-.15+.06*i,2.4,.1],[.9,-.12+.05*i,1.0,.1],[1.9,PB[i][0],PB[i][1],PB[i][2]]],s);x=p[0];y=p[1]+.02*Math.sin(t*3+i);z=p[2];e=vis;rz=mez(-1.5,o[3]*.3,sm(s-.5))+.1*Math.sin(t*2+i);}
          if(k===1&&com[i]){var c=com[i];h=sm((u-c.t+.35)/.6);x=mez(x,c.p[0]+(i%2?.1:-.1),h);y=mez(y,c.p[1]+.06,h);z=mez(z,c.p[2]+.12,h);e*=1-.95*sm((u-c.t-.3)/2.2);}
          if(k===3){h=sm((u-10.2-i*.12)/.8);x=mez(x,ma.position.x+(i%3-1)*.12,h);y=mez(y,ma.position.y+(i%2?.1:-.05),h);e*=1-.95*sm((u-10.9-i*.1)/.8);}}
        else if(k===2&&i<3){x=[-.75,-.2,-.55][i];y=[-.1,-.25,-.62][i];z=.2;e=vis;rz=[.3,-.5,.1][i];h=sm((u-8.5-i*.2)/.8);x=mez(x,ma.position.x+(i-1)*.13,h);y=mez(y,ma.position.y+.05,h);e*=1-.95*sm((u-9.3-i*.2)/.9);}
        ba.at(i,x,y,z,e*1.05,0,ry,rz);}ba.listo();
      /* linfocito B, anticuerpos y células de memoria */
      pon(lb,[-2.3,-.1,.05],k===2?vis*1.05:k===3?vis*(u<5.5||qt?1:1):0,t,2);
      var BB=k===2?[[-.75,-.1,.2],[-.2,-.25,.2],[-.55,-.62,.2]]:PB,nb=k===2?3:6;
      for(i=0;i<40;i++){j=i%nb;a=Math.floor(i/nb)/Math.ceil(40/nb)*6.28+j;var ini=k===2?1+(i/40)*4.2:8+(i/40)*1.1,du=k===2?1.6:.8,g=sm((u-ini)/du),f=k===3?me[i%4].position:lb.position,b=BB[j],ex=.27,tx=b[0]+Math.cos(a)*ex,ty=b[1]+Math.sin(a)*ex*.8;
        var fue=k===2?1-sm((u-8.8-j*.3)/1.2):1-sm((u-10.2-j*.12)/1.1);an.at(i,mez(f.x,tx,g),mez(f.y,ty,g)+.12*Math.sin(g*3.14),mez(.15,b[2]+.08,g),k>1&&u>ini?vis*fue:0,0,0,mez(a*2+t,a+Math.PI/2,g));}an.listo();
      me.forEach(function(g,i){var n=k===2?(i?0:sm((u-5.6)/1)):k===3?sm((u-2.6-i*.5)/.8):0;pon(g,[-2.35+i*.52,-.72-.12*(i%2),.1],n*vis*.8,t,i*2);});
      /* vacuna: llegan microbios inactivados y el linfocito B los reconoce */
      for(i=0;i<5;i++){s=k===3?u-i*.25:-1;p=ruta([[0,3.2,.1+i*.05,.2],[2.2,-1.75+.1*(i%2)+.12*i,-.1+.2*Math.sin(i*2.1),.3]],s);bv.at(i,p[0],p[1],p[2],s>0?vis*.85*(1-sm((u-3.4-i*.25)/1.2)):0,0,0,i+.2*t);}bv.listo();
      /* linfocito T y célula infectada */
      var mu=k===2?sm((u-6)/2.2):0;pon(ci,[1.25,-.4,0],k===2?vis*(1-.8*mu):0,t*(mu>.05&&mu<.9?5:1),5);ci.userData.m.opacity=.5*(1-.5*mu);for(i=0;i<6;i++){a=i*1.05;vi.at(i,1.25+.24*Math.cos(a),-.4+.17*Math.sin(a),.16,k===2?vis*(1-sm((u-6.2)/1.6)):0,t*.3,i,0);}vi.listo();
      pon(lt,ruta([[0,3.1,.0,.1],[2.4,3.1,0,.1],[4.4,1.86,-.18,.12],[8,1.86,-.18,.12],[9.6,2.4,.0,.1],[L,2.4,0,.1]],u),k===2?vis:0,t,4);}};
};

/* ═════════════ RESPIRACIÓN CELULAR ═════════════
   estado {p:0..11, u:0..1}: paso y avance, los mismos de respiracion-anim.js. Todo se calcula con p y u,
   así que la escena se detiene cuando la página pausa y se puede ir a cualquier paso. */
ESC.respiracion=function(C){
  var p=0,u=1,i,j,ds={side:C.T.DoubleSide},V={th:.1,ph:1.36,x:-3,y:0,alto:3,ancho:3.4,fija:true},K=[-.2,0],LX=1.16,CY=[.82,.57,.32,.07];
  function s(a,b){return sm((u-a)/(b-a));}
  function L3(a,b,t){return [mez(a[0],b[0],t),mez(a[1],b[1],t),mez(a[2]||0,b[2]||0,t)];}
  /* recorre los puntos P con u de 0 a 1 */
  function camino(P,u){var n=P.length-1,k=Math.min(n-1,Math.floor(lim(u,0,1)*n));return L3(P[k],P[k+1],lim(u,0,1)*n-k);}
  /* encuadre de cada paso: [x, y, alto, ancho] */
  var VW=[[-3.15,.1,3,3.1],[-2.75,-.05,2.7,2.5],[-1.35,0,2.9,4.2],[-1.2,-.12,3.0,4.7],[-1.2,-.12,3.0,4.7],[-1.0,-.12,3.0,5.1],[.95,.32,1.75,2.0],[1.15,.25,1.95,2.2],[.85,.1,1.5,1.8],[1.55,-.02,2.6,3.1],[-1.3,-.05,3.1,5.0],[-2.85,.02,3.3,2.6]];
  /* mitocondria (se apaga sin oxígeno) */
  var mm=[['externa','#d9663a',.5],['interna','#f08a4b',.45],['matriz','#8a5a2c',.85],['ranura','#5b2a1c',.9]].map(function(a){var m=C.mate(a[1],a[2],ds);C.malla(a[0],m,null,{sombra:a[0]!=='matriz'});return m;}),mc=['#4a8fd6','#7b6fd0','#3f7fc4','#2f6aa8'].map(function(c){return C.mate(c,.45);}),mr=C.mate('#ffe08a',.4),mh=C.mate('#3fbf6b',.45),me=C.mate('#2c8f4e',.5),mk=C.mate('#a06be8',.45,{emissive:col('#5a2fa0'),emissiveIntensity:.35});
  var vivos=mm.concat(mc,[mr,mh,me,mk]).map(function(m){var g=m.color.clone(),q=(g.r+g.g+g.b)/3;return {m:m,a:g,b:new C.T.Color(q*.45,q*.47,q*.5)};});
  var CR=[[1.35,1,-.32],[2.0,-1,.32],[2.65,1,-.32]],SN=[];
  CR.forEach(function(c){[-1,1].forEach(function(l){[0,2,3].concat(l<0?[1]:[]).forEach(function(k){var g=C.grupo(c[0]+l*.19,c[1]*CY[k],.02);g.scale.set(-l*.82,.82*c[1],.82);C.malla('c'+(k+1),mc[k],g);});});
    var g=C.grupo(c[0],c[2],.03);if(c[1]<0)g.rotation.z=Math.PI;SN.push(C.malla('rotor',mr,g));C.malla('cabeza',mh,g);C.malla('estator',me,g);});
  var ru=C.grupo(K[0],K[1],.02);C.malla('rueda',mk,ru,{sombra:false});
  /* membrana de la célula y puertas */
  var ca=C.nube(180,'#e9b98a',.055,{luz:.05}),n=0;for(j=0;j<3;j++)for(i=0;i<30;i++){var y=-1.75+i*.12;if(Math.abs(y-.55)<.2)continue;[-.1,.1].forEach(function(d){ca.at(n++,-4.35-.1*Math.cos(y*.7)+d,y,-j*.12,1);});}for(;n<180;n++)ca.at(n,0,0,0,0);ca.listo();
  var mp=C.mate('#49b3a4',.45,ds);C.malla('puerta',mp,null,{pos:[-4.42,.55,.0]});[[-1.4,.62],[-1.17,.62]].forEach(function(q){C.malla('puerta',mp,null,{pos:[q[0],0,.02]}).scale.set(.55,q[1],q[1]);});
  /* átomos y moléculas */
  var car=C.nube(12,'#aeb8c4',.088,{luz:.1}),oxi=C.nube(28,'#f04545',.06,{luz:.25}),hid=C.nube(4,'#ffffff',.034,{luz:.3}),enl=C.barras(12,.03),ele=C.nube(40,'#fff27a',.03,{luz:1}),pro=C.nube(60,'#ff9be6',.034,{luz:.5});
  var atA=C.nube(12,'#1fae55',1.15,{geo:C.pieza('atp'),luz:.25}),atF=C.nube(12,'#ff9a2e',1.15,{geo:C.pieza('fosfatos'),luz:.25}),cn=C.nube(10,'#f0b400',1,{geo:C.pieza('carro'),luz:.2}),cf=C.nube(2,'#ee6c1a',1,{geo:C.pieza('carro'),luz:.2});
  var AZ=col('#ffb060'),MO=col('#c69bff'),VE=col('#4fd6c2');
  var M=[[-2.75,.72,.1],[-2.75,.05,.1]],G=[-2.75,.4,.1],PM=[[-.2,.68,.1],[-.2,-.68,.1]],LA=[[-3.2,.72,.1],[-2.3,.72,.1]],ET=[[-3.2,-.3,.1],[-2.3,-.3,.1]];
  function zig(c,n,i,k){k=k===undefined?1:k;return [c[0]+(i-(n-1)/2)*.2*k,c[1]+(i%2?.055:-.055),c[2]];}
  function CX(k){return [-3.3+k*.36,-1.08,.12];}
  /* carbono i de la glucosa: posición y si ya es CO₂ */
  function carbono(i){var m=i<3?0:1,j=i%3,t,b,q;
    if(p===0)return [zig([mez(-5.1,-2.75,s(.05,.8)),mez(.55,.4,s(.45,.8)),.1],6,i),0];
    if(p===1)return [L3(zig(G,6,i),zig(M[m],3,j),s(.05,.5)),0];
    if(p===2){q=camino([M[m],[-2.05,0,.08],[-.95,0,.08],PM[m]],s(m*.18,.82+m*.18));return [zig(q,3,j),0];}
    if(p===3){t=s(.12,.75);b=zig(PM[m],3,j);if(j===0)return [t<=0?b:camino([b,[-.85,-.72,.12],[-1.7,-.95,.12],CX(m)],t),s(.12,.3)];return [L3(b,zig(PM[m],2,j-1),t),0];}
    if(p===4){if(j===0)return [CX(m),1];b=m*.42;t=s(b,b+.13);var a=-u*4*Math.PI+j*.5+m*Math.PI,r=[K[0]+.4*Math.cos(a),K[1]+.4*Math.sin(a),.12];q=s(b+.14+(j-1)*.12,b+.31+(j-1)*.12);r=L3(zig(PM[m],2,j-1),r,t);
      return [q<=0?r:camino([r,[-.85,-.72,.12],[-1.7,-.95,.12],CX(1+m*2+j)],q),q>0?sm(q*4):0];}
    if(p<10)return [CX([0,2,3,1,4,5][i]),1];
    if(p===10)return [zig(M[m],3,j),0];
    return [L3(zig(M[m],3,j),zig(LA[m],3,j),s(0,.35)),0];}
  function carro(k){/* 0-1 glucólisis, 2-3 piruvato, 4-9 Krebs, 10-11 FADH₂ */
    if(k<2){if(p===0||(p>5&&p<10))return null;return [-2.3+k*.34-(p>=10?.22:0),p===11?-1.0:-.66,.1,p===1?s(.55,.95):1,p===11?1-s(.25,.6):1];}
    if(p<3||p>8)return null;var r=k-2,g=[.45+(r%2)*.31,.42-Math.floor(r/2)*.21,.1],e=1,q;
    if(k<4)e=p===3?s(.5+k*.05,.85):1;else if(p===3)return null;else if(p===4){q=k>=10?.34+(k-10)*.36:.06+(k-4)*.13;e=s(q,q+.1);}
    if(p===5)g[0]+=.17*s(.1,.9);
    var dk=k===3?0:k===10?1:-1;
    if(p>=6){if(dk<0)return p===6?[g[0]+.17,g[1],g[2],1-s(.0,.2),1]:null;if(p===8)return null;q=p===6?s(0,.25):1;g=L3([g[0]+.17,g[1],.1],[LX-.36,CY[dk]+(dk?-.0:.1),.12],q);return [g[0],g[1],g[2],.8,p===6?1:1];}
    return [g[0],g[1],g[2],e,1];}
  var EA=[[LX-.3,CY[0]+.08,.16],[LX-.08,CY[0],.17],[LX+.17,CY[1],.17],[LX,CY[2],.17],[LX,CY[3],.17]],EB=[[LX-.3,CY[1],.16],[LX-.05,CY[1],.17],[LX,CY[2],.17],[LX,CY[3],.17]];
  function hueco(k){var c=CR[Math.floor(k/12)],r=k%12,f=Math.floor(r/2);return [c[0]+(r%2?.07:-.07),c[2]+c[1]*(.14+f*.17),.02];}
  function ch(tx,ps,pos,cl){return C.chip(tx,function(){return ps.indexOf(p)<0?null:typeof pos==='function'?pos():pos;},cl);}
  ch('Membrana de la célula',[0],[-4.4,1.25,0]);ch('Glucosa (6 C)',[0],function(){return [mez(-5.1,-2.75,s(.05,.8)),mez(.55,.4,s(.45,.8))+.36,.1];},'l3-a');ch('Citoplasma',[0],[-2.2,-.75,0]);
  ch('Glucosa (6 C)',[1],function(){return u<.2?[-2.75,.8,.1]:null;},'l3-a');ch('Dos piruvatos (3 C cada uno)|2 piruvatos (3 C)',[1],function(){return u>.45?[-2.75,.385,.1]:null;},'l3-a');ch('Ganancia: 2 ATP',[1],function(){return u>.6?[-3.35,-.95,.1]:null;},'l3-v');ch('2 NADH',[1],function(){return u>.7?[-2.15,-.95,.1]:null;},'l3-n');
  ch('Membrana externa',[2],[-1.35,.95,0]);ch('Membrana interna',[2],[-1.05,-1.25,0]);ch('Matriz',[2],[.6,.1,0]);ch('Piruvatos',[2],function(){return u<.4?[-2.75,1.05,0]:null;},'l3-a');
  ch('Acetil (2 C)',[3],function(){return u>.5?[-.2,.98,.1]:null;},'l3-a');ch('CO₂',[3],function(){return u>.7?[-3.12,-1.48,.1]:null;});ch('NADH',[3],function(){return u>.7?[.62,.72,.1]:null;},'l3-n');
  ch('Ciclo de Krebs',[4],[-.2,0,.1]);ch('CO₂: el gas que exhalas',[4],function(){return u>.35?[-2.5,-1.48,.1]:null;});ch('+2 ATP',[4],function(){return u>.7?[-.35,-.62,.1]:null;},'l3-v');ch('NADH y FADH₂ cargados',[4],function(){return u>.5?[.9,.78,.1]:null;},'l3-n');
  ch('6 carbonos → 6 CO₂',[5],[-2.4,-1.48,.1]);ch('Llevan electrones a las crestas',[5],[.7,.82,.1],'l3-n');
  ch('NADH',[6],[LX-.55,1.12,.1],'l3-n');ch('FADH₂',[6],[LX-.6,CY[1]-.12,.1],'l3-a');ch('Cadena de proteínas',[6],[LX+.55,CY[2]-.1,.1]);ch('Cresta',[6],[LX+.42,.95,0]);
  ch('H⁺ acumulados entre las membranas|H⁺ acumulados',[7],function(){return u>.4?[1.75,.75,.1]:null;},'l3-r');ch('Las proteínas bombean H⁺',[7],[.6,.35,.1]);ch('Matriz: quedan menos H⁺',[7],[.55,-.4,.1]);
  ch('Oxígeno (O₂)',[8],function(){return u<.45?[.55,.12,.1]:null;},'l3-r');ch('O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O',[8],function(){return u>.55?[.6,.35,.1]:null;},'l3-v');ch('Agua',[8],function(){return u>.8?[.5,-.52,.1]:null;});ch('Última proteína de la cadena',[8],[1.65,.2,.1]);
  ch('ATP sintasa',[9],[1.02,-.42,.2]);ch('Los H⁺ vuelven a la matriz',[9],[1.75,-.2,.1],'l3-r');ch('ADP + fosfato → ATP',[9],function(){return u>.25?[.75,-1.2,.1]:null;},'l3-v');
  ch('Piruvato',[10],[-2.75,1.05,.1],'l3-a');ch('El NADH se acumula',[10],[-2.75,-.95,.1],'l3-n');ch('Sin O₂, la cadena se detiene',[10],function(){return u>.35?[.9,.3,.2]:null;},'l3-r');
  ch('En el músculo: ácido láctico|Músculo: ácido láctico',[11],[-2.75,1.08,.1],'l3-a');ch('O en la levadura: alcohol (2 C) y CO₂|O levadura: alcohol y CO₂',[11],[-2.75,.12,.1],'l3-v');ch('El NADH se descarga y la glucólisis sigue|El NADH se descarga',[11],function(){return u>.6?[-2.75,-1.32,.1]:null;},'l3-n');
  var LE=[[0],[0,1,6],[0,1,6],[0,1,5,6],[0,1,2,3,5,6],[0,1,2,3,5,6],[1,2,3],[3,4],[3,4,5],[4,6],[0,1,6],[0,1,5,6]],lp=-1;
  return {vista:V,leyenda:'<span><i style="background:#aeb8c4"></i>carbono</span><span><i style="background:#f0b400"></i>NADH</span><span><i style="background:#ee6c1a"></i>FADH₂</span><span><i style="background:#fff27a"></i>electrón</span><span><i style="background:#ff9be6"></i>H⁺</span><span><i style="background:#f04545"></i>oxígeno</span><span><i style="background:#35c46a"></i>ATP</span><span>No está a escala</span>',
    poner:function(e){if(e.p!==undefined)p=e.p;if(e.u!==undefined)u=e.u;},
    marco:function(){if(lp!==p&&C.ley){lp=p;C.ley(LE[p].concat(7));}var i,k,q,o,a,b,A=VW[Math.max(0,p-1)],B=VW[p],t=p?s(0,.2):1;V.x=mez(A[0],B[0],t);V.y=mez(A[1],B[1],t);V.alto=mez(A[2],B[2],t);V.ancho=mez(A[3],B[3],t);
      var ap=p<10?0:p===10?s(.1,.5):1;vivos.forEach(function(x){x.m.color.copy(x.a).lerp(x.b,ap);});mk.emissiveIntensity=p===4?.6:.12*(1-ap);
      ru.rotation.z=p===4?-u*4*Math.PI:0;SN.forEach(function(r,i){r.rotation.y=p===9?-u*14*Math.PI+i:i;});
      /* carbonos, oxígenos del CO₂ y enlaces */
      var P=[],no=0,ne=0;for(i=0;i<6;i++){q=carbono(i);P.push(q);car.at(i,q[0][0],q[0][1],q[0][2]);if(q[1]>0)[-1,1].forEach(function(d){oxi.at(no++,q[0][0]+d*.115,q[0][1],q[0][2],q[1]);});}
      for(i=0;i<5;i++){var une=(i%3<2)&&!P[i][1]&&!P[i+1][1];if(i===2)une=p===0||(p===1&&u<.15);if(p===4&&une&&u>(i>2?.42:0)+.1)une=false;if(une)enl.set(ne++,P[i][0],P[i+1][0],1,p===11&&u>.3?MO:AZ);}
      /* fermentación alcohólica: otras dos moléculas de piruvato, como alternativa */
      for(i=0;i<6;i++){k=i<3?0:1;var j=i%3,e=p===11?s(0,.15):0,f=p===11?s(.25,.65):0;q=zig(ET[k],3,j);o=j===0?L3(q,[ET[k][0],ET[k][1]-.36,.1],f):L3(q,zig(ET[k],2,j-1),f);car.at(6+i,o[0],o[1],o[2],e);
        if(j===0&&f>0)[-1,1].forEach(function(d){oxi.at(no++,o[0]+d*.115,o[1],o[2],f);});if(j===0)a=o;else{if(e>.5&&(j===2||f<.1))enl.set(ne++,a,o,1,f>.4?VE:AZ);a=o;}}
      car.listo();enl.fin(ne);
      /* transportadores y sus electrones */
      var el=0;for(i=0;i<12;i++){q=carro(i);var w=i<10?cn:cf,ix=i<10?i:i-10;if(!q){w.at(ix,0,0,0,0);continue;}w.at(ix,q[0],q[1],q[2],q[3]);if(q[3]>.5&&!(p===6&&(i===3||i===10)&&u>.95&&false))[-.05,.05].forEach(function(d){ele.at(el++,q[0]+d,q[1]+.02,q[2]+.085,q[4]);});}cn.listo();cf.listo();
      if(p===6||p===7){var vt=p===6?s(.2,.3):1;for(i=0;i<6;i++){q=(u*(p===6?3:4)+i/6)%1;o=camino(i%3===2?EB:EA,q);ele.at(el++,o[0],o[1],o[2],1.15*vt);}}
      if(p===8)for(i=0;i<4;i++){q=s(.1+i*.05,.42+i*.05);o=camino([[LX,CY[2],.17],[LX,CY[3],.17],[.86,.0,.14]],q);ele.at(el++,o[0],o[1]+(i-1.5)*.035,o[2],1.15*(1-s(.5,.6)));}
      for(;el<40;el++)ele.at(el,0,0,0,0);ele.listo();
      /* H⁺: bombeo, acumulación y regreso */
      var h=0,ll=p===7?s(.05,.95):p===8||p===9?1:0;for(i=0;i<36;i++){o=hueco(i);var or=((i%12)+Math.floor(i/12)*4)/20;pro.at(h++,o[0]+(p===9?.012*Math.sin(u*40+i*2):0),o[1],o[2],lim((ll*1.15-or)*6,0,1));}
      if(p===7)for(i=0;i<9;i++){k=[0,2,3][i%3];q=(u*5+i/9)%1;o=camino([[.72,CY[k]-.03,.1],[LX-.1,CY[k],.17],[1.32,CY[k]+.05,.08]],q);pro.at(h++,o[0],o[1],o[2],u<.98?Math.min(1,q*6,(1-q)*6):0);}
      if(p===8)for(i=0;i<4;i++){q=s(.15+i*.04,.48+i*.04);pro.at(h++,mez(.3,.8,q),mez(-.3+i*.12,.0+(i-1.5)*.05,q),.12,1-s(.52,.6));}
      if(p===9)for(i=0;i<12;i++){var c=CR[i%3];q=(u*5+i/12+i*.09)%1;o=camino([[c[0],c[2]+c[1]*.2,.05],[c[0]+.03,c[2],.1],[c[0]+.2,c[2]-c[1]*.12,.2],[c[0]+.32,c[2]-c[1]*.4,.15]],q);pro.at(h++,o[0],o[1],o[2],1.1*Math.min(1,q*6,(1-q)*6));}
      for(;h<60;h++)pro.at(h,0,0,0,0);pro.listo();
      /* el oxígeno se vuelve agua */
      if(p===8){var jn=s(.05,.4),sp=s(.52,.95),ap2=s(.5,.62);for(i=0;i<2;i++){k=i?1:-1;o=[mez(mez(.35,.8,jn),.42+i*.36,sp),mez(mez(-.1,0,jn),-.3-.08*i,sp),.12];o[0]+=k*.058*(1-sp);oxi.at(no++,o[0],o[1],o[2],1.35);[-1,1].forEach(function(d,z){hid.at(i*2+z,o[0]+d*.075,o[1]-.06,o[2]+.02,1.25*ap2);});}}else for(i=0;i<4;i++)hid.at(i,0,0,0,0);hid.listo();
      for(;no<28;no++)oxi.at(no,0,0,0,0);oxi.listo();
      /* ATP */
      var na=0;function pon(x,y,z,k,r){atA.at(na,x,y,z,k,0,0,r||0);atF.at(na,x,y,z,k,0,0,r||0);na++;}
      if(p>=1&&p<6||p>=10){k=p===1?s(.55,.95):1;pon(-3.62,p===11?-1.0:-.66,.1,k);pon(-3.16,p===11?-1.0:-.66,.1,k);}
      if(p===4||p===5)for(i=0;i<2;i++){q=p===5?1:s(.3+i*.42,.42+i*.42);pon(-.4+i*.44,mez(-.35,-.86,q),.14,q);}
      if(p===9)for(i=0;i<9;i++){c=CR[i%3];k=Math.floor(i/3);q=s(.08+k*.28+(i%3)*.05,.42+k*.28+(i%3)*.05);var dy=c[1];if(q>0)pon(mez(c[0]-.12,c[0]-(dy<0?.2:.42)+k*(dy<0?.16:.3),q),mez(c[2]-dy*.36,c[2]-dy*(.55+(k%2)*.08),q),mez(.12,.3,q),Math.min(1,q*3));}
      for(;na<12;)pon(0,0,0,0);atA.listo();atF.listo();}};
};

/* ═════════════ DEL GEN A LA PROTEÍNA ═════════════
   estado {p:0..15, u:0..1}, los mismos de dogma-anim.js; op.datos trae la secuencia y los colores. */
ESC.dogma=function(C){
  var D=C.op.datos,NB=D.CODIF.length,I0=D.I0,I1=D.I1,R=.42,GI=2*Math.PI/10.5,p=0,u=1,V={th:.06,ph:1.42,x:0,y:0,alto:2.6,ancho:3.4,fija:true},i;
  function s(a,b){return sm((u-a)/(b-a));}
  function X(i){return (i-(NB-1)/2)*.17;}
  var VJ=col('#6f9bff'),NU=col('#3ddc84'),AR=col('#ff9a3d'),GR=col('#aab4c2'),RO=col('#ff5fb4'),BC={};Object.keys(D.BC).forEach(function(k){BC[k]=col(D.BC[k]);});
  var ba=C.varios(230,C.pieza('base'),C.mate('#ffffff',.45)),hb=C.barras(260,.045),fo=C.varios(230,new C.T.SphereGeometry(.062,10,8),C.mate('#ffffff',.4)),let_=C.letras(['A','T','C','G','U'],90,.17),aa=C.varios(24,new C.T.SphereGeometry(.15,20,14),C.mate('#ffffff',.35)),ea=C.barras(12,.035),nom=C.letras(Object.keys(D.AA).map(function(k){return D.AA[k][0];}),4,.2);
  var nb=0,nh=0,nf=0,na=0,ne=0,Y=new C.T.Vector3(0,1,0),dv=new C.T.Vector3(),qt=new C.T.Quaternion();
  /* nucleótido: base l que sale del punto B de la hebra hacia (dy,dz) */
  function nt(l,B,dy,dz,e,lg){e=e===undefined?1:e;if(e<=.02)return;var g=lg||(l==='A'||l==='G'?.46:.33);dv.set(0,dy,dz);qt.setFromUnitVectors(Y,dv);var y=B[1]+dy*g/2,z=B[2]+dz*g/2;
    ba.set(nb++,[B[0],y,z],qt,[.135*e,g*e,.13*e],BC[l]);let_.pon(l,B[0],y,z,.1,e);}
  function hebra(P,c,ok){for(var i=0;i<P.length;i++){if(!P[i])continue;var e=P[i][3]===undefined?1:P[i][3],cc=P[i][4]||c;if(e<=.02)continue;fo.set(nf++,P[i],null,[e,e,e],cc);if(P[i+1]&&(P[i+1][3]===undefined||P[i+1][3]>.5)&&(!ok||ok(i)))hb.set(nh++,P[i],P[i+1],e,cc);}}
  /* doble cadena: f(i)=[altura del centro, ángulo, separación]; vis1/vis2 dicen qué bases existen */
  function doble(f,c1,c2,v1,v2,ok1,k1,k2){var A=[],B=[];for(var i=0;i<NB;i++){var g=f(i),c=Math.cos(g[1]),z=Math.sin(g[1]),x=X(i),a=[x,g[0]+c*R+g[2],z*R],b=[x,g[0]-c*R-g[2],-z*R],o1=!v1||v1(i),o2=!v2||v2(i);
      if(k1&&k1(i)){a[3]=1;a[4]=RO;}if(k2&&k2(i)){b[3]=1;b[4]=RO;}A.push(o1?a:null);B.push(o2?b:null);if(o1)nt(D.CODIF[i],a,-c,-z);if(o2)nt(D.MOLDE[i],b,c,z);}hebra(A,c1);hebra(B,c2,ok1);}
  /* enzimas y orgánulos */
  var hel=C.malla('helicasa',C.liq('#b48cff',.72)),po=[0,1].map(function(){return C.malla('polimerasa',C.mate('#f2a35e',.5));}),rp=C.malla('arnpol',C.mate('#5a86c8',.55)),env=C.grupo(0,-1.75,0),cap=C.malla('capucha',C.mate('#ffd23f',.4));cap.rotation.z=Math.PI/2;
  C.malla('envoltura',C.mate('#9a7fd6',.55,{side:C.T.DoubleSide}),env);C.malla('poro',C.mate('#d6a3e8',.45),env);
  var gr=C.malla('grande',C.mate('#7fa9cc',.6)),pe=C.malla('pequena',C.mate('#a9c6a0',.6)),ta=[0,1].map(function(){return C.malla('arnt',C.mate('#7fd0f2',.4));}),fa=C.malla('factor',C.mate('#b9c0ca',.5));
  /* traducción: medidas del dibujo plano (1 unidad = 100 puntos) */
  var CW=.66,NUM=D.COD.length,TY=.08,nt3=0,cad=[],avisos={};
  function xC(i,c){return -.33+(i-c)*CW;}
  function posC(n,x,y){var P=[];for(var j=0;j<n;j++){var k=n-1-j;P.push(k<5?[x+(k%2?-.16:0)+k*.02,y+k*.24,.2+.05*(k%2)]:[x+.08-(k-4)*.3,y+4*.24+.2+(k%2?.1:0),.2]);}return P;}
  function cadena(P,op){cad=P;for(var j=0;j<P.length;j++){var a=D.AA[D.COD[j]];aa.set(na++,P[j],null,[1,1,1],col(a[1]));nom.pon(a[0],P[j][0],P[j][1],P[j][2],.17,1);if(j)ea.set(ne++,P[j-1],P[j],1,GR);}}
  function arnt(x,y,c,e,con){if(e<=.02||nt3>1)return;var m=ta[nt3++];m.visible=true;m.position.set(x,y,.14);m.scale.setScalar(e);for(var k=0;k<3;k++)nt(D.ANTI[c[k]],[x+(k-1)*.2*e,y+.17*e,.24],-1,0,e,.22);if(con){var a=D.AA[c];aa.set(na++,[x+.1*e,y+1.2*e,.2],null,[e,e,e],col(a[1]));nom.pon(a[0],x+.1*e,y+1.2*e,.2,.17,e);}}
  function arnm(c){var P=[];for(var i=0;i<NUM;i++)for(var k=0;k<3;k++){var B=[xC(i,c)+(k-1)*.2,-.33,.14];P.push(B);nt(D.COD[i][k],B,1,0,1,.24);}for(k=0;k<4;k++){var Q=[P[NUM*3-1][0]+.26+k*.2,-.33,.14];P.push(Q);nt('A',Q,1,0,1,.24);}cap.visible=true;cap.scale.setScalar(1);cap.position.set(P[0][0]-.3,-.33,.14);hebra([[P[0][0]-.3,-.33,.14]].concat(P),AR);}
  function ribo(ys,yg,es,eg){pe.visible=es>.03;gr.visible=eg>.03;pe.position.set(0,ys,0);pe.scale.setScalar(Math.max(.01,es));gr.position.set(0,yg,0);gr.scale.setScalar(Math.max(.01,eg));}
  function ciclo(c,v){var ll=sm(v/.35),ps=sm((v-.35)/.25),av=sm((v-.6)/.4),cr=c-1+av,xP=xC(c-1,cr),xA=xC(c,cr);ribo(-.42,.94,1,1);arnm(cr);
    var sa=Math.max(0,(av-.35)/.65);arnt(xP-sa*.35,TY+sa*1.5,D.COD[c-1],1-Math.max(0,(av-.75)/.25),false);arnt(mez(xA+1.9,xA,ll),mez(TY+1.5,TY,ll),D.COD[c],1,ps<1);
    cadena(ps<1?posC(c,mez(xP+.1,xA-.08,ps),TY+1.2+.2*ps):posC(c+1,xA+.1,TY+1.2));
    if(ps>.6&&ps<1)ea.set(ne++,cad[cad.length-1],[xA+.1,TY+1.2,.2],1,GR);
    avisos={xP:xP,xA:xA,ll:ll,ps:ps,av:av,sa:sa,c:c};}
  var VW=[[0,2.1,3.2,-1.4],[0,2.6,3.2,0],[0,3.1,3.2,0],[0,3.4,4.2,0],[.2,2.9,3.4,-2],[.35,3.0,3.4,0],[.35,3.0,4.0,-1],[.4,3.0,4.2,-1],[-.75,5.0,6.3,0]];
  function vista(q){if(q<9)return VW[q];return q===15?[.95,3.0,3.4,1]:q>12?[.95,4.5,3.8,0]:[.72,3.9,3.7,0];}
  function ch(tx,ps,pos,cl){return C.chip(tx,function(){return ps.indexOf(p)<0?null:typeof pos==='function'?pos():pos;},cl);}
  /* paso 5: la lectura se detiene en cuatro bases para poder leer la regla */
  var PA=[['A',2],['C',9],['T',16],['G',24]].map(function(q){for(var d=0;d<9;d++)if(D.MOLDE[q[1]+d]===q[0])return q[1]+d+1;return q[1]+1;});
  function lee(u){var t=u*14,v=NB/8,f=1,i,d;for(i=0;i<PA.length;i++){d=(PA[i]-f)/v;if(t<d)return [f+t*v,0];t-=d;f=PA[i];if(t<1.5)return [f,1];t-=1.5;}return [Math.min(NB+1,f+t*v),0];}
  function foco(){return p===1?mez(-1,NB+4,u):p===4?mez(-9,1,s(0,1)):p===5?lee(u)[0]:p>5?NB+9:-1;}
  ch('Cadena 1',[0],[X(4),.75,0]);ch('Cadena 2',[0],[X(8),-.75,0]);ch('A con T · C con G',[0],[X(16),.8,0],'l3-v');
  ch('Helicasa',[1],function(){var f=foco();return f<NB?[X(f),.7,0]:null;},'l3-a');ch('Cadenas separadas: cada una es un molde|Cada una es un molde',[1],function(){return u>.5?[X(6),0,0]:null;},'l3-v');
  ch('La primasa pone un cebador de ARN (rosado)|Cebador de ARN (rosado)',[2],function(){return u<.4?[X(6),0,.2]:null;},'l3-n');ch('ADN polimerasa',[2],function(){return u>.4&&u<.97?[po[1].position.x,0,.2]:null;},'l3-a');ch('Esta cadena se copia por pedazos|Por pedazos',[2],function(){return u>.3?[X(17),1.5,0]:null;});ch('Esta se copia de corrido|De corrido',[2],function(){return u>.5?[X(8),-1.6,0]:null;});
  ch('Molécula 1',[3],function(){return u>.5?[X(6),1.5,0]:null;});ch('Molécula 2',[3],function(){return u>.5?[X(6),-1.5,0]:null;});ch('Azul: cadena vieja · Verde: cadena nueva',[3],function(){return u>.5?[X(20),0,.3]:null;},'l3-v');
  ch('ARN polimerasa',[4,5],function(){return p===5&&lee(u)[1]?null:[X(Math.min(foco()+1,NB-3)),.62,.2];},'l3-a');ch('Un gen (inicio de la beta-globina)|Un gen',[4],[X(18),1.0,0]);
  ch('',[5],function(){return lee(u)[1]?[X(Math.min(foco()+1,NB-3)),.62,.2]:null;},'l3-n');var frente=C.chips[C.chips.length-1];ch('ARN: empieza en 5′',[5],function(){return u>.35?[X(1),1.5,0]:null;},'l3-a');ch('Cadena molde (la que se lee)|Cadena molde',[4,5],function(){var f=foco();return [X(p===4?25:f<18?f+11:f-13),-1.0,0];});
  function ancho(){return C.asp()*V.alto>6.2;}ch('5′',[2],function(){return ancho()?[X(-2),1.04,0]:null;},'l3-n');ch('3′',[2],function(){return ancho()?[X(NB+1),1.04,0]:null;},'l3-n');ch('3′',[2],function(){return ancho()?[X(-2),-1.04,0]:null;},'l3-n');ch('5′',[2],function(){return ancho()?[X(NB+1),-1.04,0]:null;},'l3-n');
  ch('ARNm inmaduro',[6],[X(5),1.55,0],'l3-a');ch('Intrón (no se traduce)',[6],function(){return u>.5?[X((I0+I1-1)/2),.62,.1]:null;});ch('Exón',[6],function(){return u>.5?[X(3),.62,.1]:null;},'l3-v');ch('Exón',[6],function(){return u>.5?[X(23),.62,.1]:null;},'l3-v');
  ch('Se corta el intrón',[7],function(){return u>.22&&u<.6?[X((I0+I1-1)/2)+.9,1.75,0]:null;});ch('Capuchón',[7],function(){return u>.08?[X(-1),1.5,0]:null;},'l3-n');ch('Cola de muchas A',[7],function(){return u>.86?[X(31),1.5,0]:null;},'l3-n');ch('ARNm maduro: solo exones',[7],function(){return u>.76?[X(13),.6,.1]:null;},'l3-v');
  ch('Núcleo',[8],[-2.5,.65,0]);ch('Citoplasma',[8],[-2.5,-2.1,0]);ch('Poro nuclear',[8],[.95,-1.45,0]);ch('ARN mensajero (ARNm)|ARNm',[8],function(){return u>.7?[-.8,-3.05,0]:null;},'l3-a');ch('El ADN se queda en el núcleo|El ADN se queda',[8],function(){return u>.3?[1.6,.55,.2]:null;});
  ch('Subunidad pequeña',[9],function(){return u>.12&&u<.65?[1.2,-.85,.1]:null;});ch('Codón de inicio AUG',[9],function(){return u>.1?[-.33,-.72,.2]:null;},'l3-r');ch('ARNt con metionina',[9],function(){var b=s(.28,.7);return b>.1&&u<.8?[mez(-2.33,-.33,b)-.55,mez(1.8,.08,b)+.8,.2]:null;});ch('Subunidad grande',[9],function(){return u>.75?[1.15,1.85,0]:null;});
  ch('ARNm',[9,10,11,12,13],[-1.9,-.72,.1],'l3-a');ch('Sitio P|P',[10,11,13],function(){return avisos.av<.05?[-.33,-.72,.2]:null;});ch('Sitio A|A',[10,11,13],function(){return avisos.av<.05?[.33,-.72,.2]:null;});
  ch('ARNt que llega',[10,13],function(){return avisos.ll<.95&&(p===10||avisos.c<4)?[mez(avisos.xA+1.9,avisos.xA,avisos.ll)+.5,mez(1.6,.1,avisos.ll)+.6,.2]:null;});ch('Anticodón CAC con codón GUG',[10],function(){return avisos.ll>.95?[1.45,.75,.2]:null;},'l3-v');
  ch('Enlace peptídico',[11],function(){return avisos.ps>.6?[.95,1.65,.2]:null;},'l3-v');ch('ARNt vacío sale',[12],function(){return avisos.sa>.1?[avisos.xP-avisos.sa*.35-.6,TY+avisos.sa*1.5+.5,.2]:null;});ch('El ribosoma avanza tres letras →|Avanza un codón →',[12],[.9,-.72,.2],'l3-n');
  ch('Cadena de aminoácidos|Cadena',[13,14],function(){return cad.length>3&&(p===13||u<.6)?[cad[0][0]-.62,cad[0][1]+.12,.2]:null;},'l3-v');
  ch('Codón de parada UAA',[14],function(){return u<.7?[.33,-.72,.2]:null;},'l3-r');ch('Factor de liberación',[14],function(){return u<.6?[1.0,.4,.2]:null;});ch('Las subunidades se separan|Se separan',[14],function(){return u>.75?[-1.2,-1.3,.1]:null;});
  ch('Cadena plegada (solo el inicio)',[15],function(){return u>.6?[1,.25,.2]:null;},'l3-v');
  return {vista:V,leyenda:['A','T','U','C','G'].map(function(k){return '<span><i style="background:'+D.BC[k]+'"></i>'+k+'</span>';}).join('')+'<span>No está a escala</span>',
    poner:function(e){if(e.p!==undefined)p=e.p;if(e.u!==undefined)u=e.u;},
    marco:function(){
      var i,k,q,t,cp=p<4?0:p<9?1:2,A=vista(p),B=p&&(p<5?0:p<10?1:2)===cp?vista(p-1):A,w=s(0,.18);V.y=mez(B[0],A[0],w);V.alto=mez(B[1],A[1],w);V.ancho=mez(B[2],A[2],w);
      var f=foco(),fx=mez(B[3],A[3],w);if(p===1||p===4||p===5)fx=X(lim(f,0,NB));if(p===2)fx=X(NB*s(.08,.98));var an=Math.max(V.ancho,V.alto*C.asp()),tot=6.3;V.x=cp===2?A[3]*w+(p===15?0:0):an>=tot?0:lim(fx,-tot/2+an/2,tot/2-an/2);
      nb=nh=nf=na=ne=nt3=0;cad=[];let_.ini();nom.ini();hel.visible=po[0].visible=po[1].visible=rp.visible=cap.visible=gr.visible=pe.visible=ta[0].visible=ta[1].visible=fa.visible=false;env.visible=cp===1;
      if(p<2){doble(function(i){return [0,GI*Math.max(0,i-f)+(p?0:(u-1)*2.5),p?.62*sm((f-i)/4):0];},VJ,VJ);if(p===1&&u<.97){hel.visible=true;hel.position.set(X(f)+.05,0,0);hel.rotation.x=u*30;}}
      if(p===2){t=lim((u-.08)/.9,0,1);var fr=Math.min(2,Math.floor(t*3)),av=t*3-fr,ni=NB*t;
        var v2=function(i){var g=Math.floor(i/12);return g<fr||(g===fr&&i>=12*(g+1)-12*av);};
        doble(function(){return [.62,0,0];},VJ,NU,null,v2,function(i){return i%12!==11;},null,function(i){return i%12>8;});doble(function(){return [-.62,0,0];},NU,VJ,function(i){return i<ni;},null,null,function(i){return i<3;});
        if(u<.98)[[X(12*(fr+1)-12*av),.62,-1],[X(ni),-.62,1]].forEach(function(q,k){po[k].visible=true;po[k].position.set(q[0],q[1],-.12);po[k].scale.set(1.3*q[2],1.3,1.3);});}
      if(p===3){t=s(.1,.9);[1,-1].forEach(function(l){doble(function(i){return [l*mez(.62,.78,t),GI*(i-NB/2)*t,0];},l>0?VJ:NU,l>0?NU:VJ);});}
      if(cp===1){var YC=-.35,ROW=1.25,ab=p===4?s(.5,1):p===6?1-s(0,.4):p===5?1:0;if(p===6)f=mez(NB+1,NB+9,s(0,1));
        doble(function(i){var d=i-f,a=ab*sm((d+4.7)/1.2)*sm((3.7-d)/1.2),g=d>2.5?d-2.5:d<-3.5?d+3.5:0;return [YC,GI*g,.36*a];},VJ,VJ);
        if(p<7&&f<NB+8){rp.visible=true;rp.position.set(X(f)-.08,YC,-.12);rp.scale.setScalar(1.12);}
        if(p>=5){var P=[],n=p===5?Math.floor(f+.4):NB,U=[],x,y,z,e,g;
          if(p<7){for(i=0;i<n&&i<NB;i++){t=p===6?mez(sm((NB+1-3.2-i)/4.5),1,s(0,.4)):sm((f-3.2-i)/4.5);var yb=YC-R-.36+2*R;q=[X(i),mez(yb,ROW,t),.6*Math.sin(Math.PI*t),1,i>=I0&&i<I1?GR:AR];P.push(q);nt(D.PRE[i],q,-1,0);}hebra(P,AR);if(n>0&&n<=NB)frente.texto('Frente a '+D.MOLDE[n-1]+' pone '+D.PRE[n-1]+(D.MOLDE[n-1]==='A'?' (en el ARN no hay T)|Frente a A pone U':''));}
          else{var c=s(0,.18),a=s(.2,.5),b=s(.45,.75),d=s(.82,1),corr=(I1-I0)*.17,p7=p===7,lz=[];
            var via=function(k,x0){var s0=sm((u-k/35*.5)/.5),m;if(s0<.5){m=sm(s0*2);return [mez(x0,0,sm(m*1.2)),mez(ROW,-1.6,m),.62*Math.sin(Math.PI*Math.min(1,m*1.05))*(m<.95?1:0)+.08];}m=(s0-.5)*2;return [mez(0,x0,sm(m*1.3-.3)),mez(-1.6,-2.45,sm(m*1.6)),.08];};
            for(i=0;i<NB+4;i++){var cola=i>=NB,ia=i<I0?i:i-(I1-I0);if(!cola&&i>=I0&&i<I1){if(p7){k=(i-I0)/(I1-I0)*2*Math.PI-Math.PI/2;q=[mez(X(i),X((I0+I1-1)/2)+.2*Math.cos(k),a),mez(ROW,ROW+.5+.35*b+.2*Math.sin(k),a),.1*a,1-b,GR];nt(D.PRE[i],q,-1,0,1-b);lz.push(q);}continue;}
              x=X(ia);q=p7?[i>=I1&&!cola?X(i)-corr*b:x,ROW,0,cola?d:1]:via(ia+1,x);if(!p7)q[3]=1;P.push(q);nt(cola?'A':D.PRE[i],q,-1,0,q[3]);}
            if(!p7)P.unshift(via(0,X(-1)));hebra(P,AR,function(i){return i!==I0-1||!p7||b>.9;});if(p7)hebra(lz,GR);
            var cq=p7?[X(-1),ROW,0]:via(0,X(-1));cap.visible=!p7||c>.02;cap.position.set(cq[0]+.04,cq[1],cq[2]);cap.scale.setScalar(p7?Math.max(.01,c):1);}}}
      if(cp===2){
        if(p===9){var a1=s(0,.3),b1=s(.28,.7),c1=s(.65,1);avisos={av:0};ribo(mez(-1.3,-.42,a1),mez(2.9,.94,c1),a1,c1);arnm(0);arnt(mez(-2.33,-.33,b1),mez(1.78,TY,b1),D.COD[0],b1>0?Math.min(1,b1*5):0,true);}
        if(p===10)ciclo(1,u*.35);if(p===11)ciclo(1,.35+u*.25);if(p===12)ciclo(1,.6+u*.4);if(p===13){var cc=Math.min(8.9999,2+u*7);ciclo(Math.floor(cc),cc-Math.floor(cc));}
        if(p===14){var cr=NUM-2,su=s(.3,.75),sep=s(.55,1),xP=-.33,xA=.33;avisos={av:1};ribo(-.42-.45*sep,.94+.75*sep,1-.35*sep,1-.35*sep);arnm(cr);arnt(xP,TY+su*.6,D.COD[NUM-2],1-su,false);cadena(posC(NUM-1,xP+.1+su*1.5,TY+1.2-su*.1));fa.visible=sep<.97;fa.position.set(xA,TY-.02+sep*.8,.16);fa.scale.setScalar(Math.max(.01,1-sep));}
        if(p===15){var ff=s(0,.85),p0=posC(NUM-1,1.27,1.18),Q=[],GO=[[0,0,.3],[.27,.12,.16],[.3,-.14,-.08],[.06,-.3,.06],[-.22,-.2,.2],[-.3,.06,0],[-.12,.26,.18],[.12,.3,-.08],[-.06,.04,-.22]];for(i=0;i<p0.length;i++)Q.push([mez(p0[i][0],1+GO[i][0],ff),mez(p0[i][1],.85+GO[i][1],ff),mez(p0[i][2],.2+GO[i][2],ff)]);arnm(NUM-2);cadena(Q);}}
      ba.fin(nb);hb.fin(nh);fo.fin(nf);let_.fin();aa.fin(na);ea.fin(ne);nom.fin();}};
};

/* ═════════════ SISTEMA REPRODUCTOR ═════════════
   estado {sx:'fem'|'mas', sel:órgano, rec:recorrido sí/no}. Esquema de frente con las piezas huecas cortadas. */
ESC.reproductor=function(C){
  var sx='fem',sel='',rec=false,tr=0,ds={side:C.T.DoubleSide},V={th:.12,ph:1.38,x:0,y:-.42,alto:4.7,ancho:4.6},G={fem:C.grupo(),mas:C.grupo()},K={fem:{},mas:{}},CU=C.D.curva,toc=[],i;
  function p(s,k,n,c,r,o){var g=K[s][k]||(K[s][k]={g:C.grupo(0,0,0,G[s]),m:[]});g.g.userData.toca=k;if(toc.indexOf(g.g)<0)toc.push(g.g);var m=C.mate(c,r,Object.assign({emissive:col('#ffb020'),emissiveIntensity:0},o||{}));g.m.push(m);C.malla(n,m,g.g);return m;}
  p('fem','utero','ligamento','#d8a58f',.6);p('fem','utero','utero','#dd8294',.5,ds);p('fem','endometrio','endometrio','#c23a55',.45,ds);p('fem','cuello','cuello','#b85570',.5,ds);p('fem','vagina','vagina','#efb3bd',.55,ds);
  p('fem','trompas','trompas','#ee9aab',.45);p('fem','trompas','fimbrias','#e0708a',.5);p('fem','ovarios','ovario_e','#ecc08e',.5);p('fem','ovarios','ovario_c','#ecc08e',.5);p('fem','ovarios','foliculos','#fff3d8',.35);
  p('mas','escroto','escroto','#e3b79c',.65);p('mas','testiculos','testiculos','#f2dcc0',.45);p('mas','epididimo','epididimo','#c9764f',.5);p('mas','deferentes','deferentes','#e8b56a',.45);p('mas','vejiga','vejiga','#f0cf62',.45);
  p('mas','vesiculas','vesiculas','#a884d6',.45);p('mas','prostata','prostata','#b98a62',.5);p('mas','pene','pene','#e9bfa4',.6,ds);p('mas','pene','cuerpos','#c96a6a',.55);p('mas','uretra','uretra','#ff9f2e',.4);
  /* cada órgano: [nombre, lugar del nombre, lugar del número]. En cajas pequeñas solo va el número, el mismo de los botones de la página */
  var N={fem:{ovarios:['Ovarios',[1.55,-.3,.2],[1.5,.12,.3]],trompas:['Trompa de Falopio',[-1.4,1.4,0],[-1.42,1.1,.1]],utero:['Útero',[.0,1.45,0],[.6,.62,.1]],endometrio:['Endometrio',[0,.55,.2],[0,.62,.2]],cuello:['Cuello uterino',[.85,-.8,.1],[0,-.78,.2]],vagina:['Vagina',[.75,-1.6,.1],[0,-1.5,.2]]},
    mas:{escroto:['Escroto',[1.25,-2.1,.1],[.72,-1.98,.1]],testiculos:['Testículos',[-1.0,-2.05,.2],[-.62,-1.42,.4]],epididimo:['Epidídimo',[1.5,-1.35,.1],[.93,-1.3,.3]],vejiga:['Vejiga urinaria',[0,1.75,.2],[0,1.4,.6]],vesiculas:['Vesículas seminales',[1.25,.95,-.3],[.6,1.0,-.2]],deferentes:['Conducto deferente',[-1.5,.2,.1],[-1.02,-.1,.3]],prostata:['Próstata',[-.9,.62,.1],[-.3,.5,.3]],pene:['Pene',[.62,-.7,.6],[.18,-.75,.75]],uretra:['Uretra',[.6,.1,.5],[0,.2,.4]]}};
  Object.keys(N).forEach(function(s){Object.keys(N[s]).forEach(function(k,i){var a=N[s][k];C.chip(a[0]+'|'+(i+1),function(){return s!==sx||rec||sel?null:C.chico()?a[2]:a[1];},'l3-a');C.chip(a[0],function(){return s===sx&&!rec&&sel===k?a[1]:null;},'l3-a');});});
  /* recorridos */
  var ov=C.nube(1,'#fff2b8',.085,{luz:.5}),es=C.nube(14,'#ffffff',.034,{luz:.8});
  function por(P,u){var n=P.length-1,f=lim(u,0,1)*n,k=Math.min(n-1,Math.floor(f)),t=f-k;return [mez(P[k][0],P[k+1][0],t),mez(P[k][1],P[k+1][1],t),mez(P[k][2],P[k+1][2],t)];}
  var RO=[[1.5,.12,.2],[1.62,.34,.32],[1.9,.42,.26]].concat(CU.t.slice().reverse().slice(1,20).map(function(q){return [q[0],q[1],q[2]+.16];}));
  var EP=[[.62,-1.42,.34],[.58,-1.0,.22],[.8,-1.06,.22],[.93,-1.26,.22],[.95,-1.52,.22],[.84,-1.8,.2],[.93,-1.62,.06]];
  var RE=CU.d.map(function(q){return [q[0],q[1],q[2]+.03];});
  function pasoO(){return tr<2?0:tr<7?1:tr<11?2:3;}
  function cr(tx,s,f,pos,cl){C.chip(tx,function(){return rec&&sx===s&&f()?pos:null;},cl);}
  cr('Ovulación: sale el óvulo','fem',function(){return pasoO()===0;},[1.5,-.35,.2],'l3-n');cr('Las fimbrias lo recogen y la trompa lo lleva','fem',function(){return pasoO()===1;},[1.35,1.5,.1],'l3-n');cr('Aquí puede ocurrir la fecundación','fem',function(){return pasoO()===2;},[1.2,1.5,.1],'l3-v');cr('Si no hay fecundación, el óvulo se deshace en cerca de un día','fem',function(){return pasoO()===3;},[1.1,1.5,.1]);
  /* recorrido masculino: los cinco números quedan fijos y el texto se muestra de a uno */
  [['Se forman en los testículos',[-.62,-1.42,.4]],['Maduran en el epidídimo',[.93,-1.3,.3]],['Suben por los conductos deferentes',[-1.02,-.2,.3]],['Se mezclan con otros líquidos: semen',[.12,.55,.3]],['Salen por la uretra',[0,-.75,.75]]].forEach(function(q,i){
    C.chip(String(i+1),function(){return rec&&sx==='mas'?q[1]:null;},'l3-n');C.chip((i+1)+'. '+q[0],function(){return rec&&sx==='mas'&&!C.quieto&&Math.floor(tr/3)%5===i?[0,-2.3,.2]:null;},'l3-a');});
  return {vista:V,leyenda:'<span>Esquema cortado de frente. No está a escala</span>',tocables:toc,toque:function(k){if(C.op.alTocar)C.op.alTocar(k);},
    poner:function(e){if(e.sx&&e.sx!==sx){sx=e.sx;tr=0;}if(e.sel!==undefined)sel=e.sel;if(e.rec!==undefined){rec=e.rec;tr=0;}},
    marco:function(dt,t,qt){if(rec&&!qt)tr+=dt;if(rec&&qt)tr=9;if(tr>15)tr=0;var i,q;G.fem.visible=sx==='fem';G.mas.visible=sx==='mas';C.scene.updateMatrixWorld();
      Object.keys(K[sx]).forEach(function(k){K[sx][k].m.forEach(function(m){m.emissiveIntensity=sel===k&&!rec?.32+(qt?0:.08*Math.sin(t*3)):0;});});
      if(rec&&sx==='fem'){q=por(RO,sm(tr/7.5));ov.at(0,q[0],q[1],q[2],tr<.4?tr/.4:1-sm((tr-11)/2.5));}else ov.at(0,0,0,0,0);ov.listo();
      for(i=0;i<14;i++){if(!(rec&&sx==='mas')){es.at(i,0,0,0,0);continue;}var w=((qt?.5:tr/9)+Math.floor(i/2)/7)%1,l=i%2?1:-1;
        q=w<.3?por(EP,w/.3):w<.7?por(RE,(w-.3)/.4):por(CU.u,(w-.7)/.3);es.at(i,q[0]*l,q[1],q[2]+(w<.3?0:.05),Math.min(1,w*14,(1-w)*14));}es.listo();}};
};

/* ═════════════ CUADRO DE PUNNETT ═════════════
   estado {g1:'Aa' (madre, filas), g2:'Aa' (padre, columnas), resp:{'0-1':'Aa'…}, mal:{'0-1':1}, ok}. Muestra lo que
   puso el estudiante; el recorrido de los gametos solo se ve cuando el cuadro ya está bien (ok). */
ESC.punnett=function(C){
  var e={g1:'Aa',g2:'Aa',resp:{},mal:{},ok:false},tr=99,i,V={th:0,ph:.72,x:-.14,y:.12,alto:4.3,ancho:4.7,fija:true},AM=col('#e6b800'),VD=col('#58a821');
  C.malla('bandeja',C.mate('#a8794c',.6));var fo=[],pe=[],toc=[];
  for(i=0;i<4;i++){var g=C.grupo(i%2?.65:-.65,.075,i<2?-.65:.65),m=C.mate('#f4ead6',.7);C.malla('fondo',m,g);g.userData.toca=Math.floor(i/2)+'-'+(i%2);toc.push(g);fo.push(m);var b=C.grupo(0,.32,.04,g),mp=C.mate('#f2cc1d',.38);C.malla('arveja',mp,b);C.malla('ojo',C.mate('#5b4a1c',.6),b);b.rotation.x=.25;pe.push({g:b,m:mp});}
  var MO=C.mate('#f08fae',.4),MP=C.mate('#f0a63c',.6),ma=[],pa=[];
  function gam(t,x,z){var g=C.grupo(x,.28,z);C.malla(t,t==='polen'?MP:MO,g);g.scale.setScalar(.27);return g;}
  for(i=0;i<2;i++){ma.push(gam('oosfera',-1.82,i?.65:-.65));pa.push(gam('polen',i?.65:-.65,-1.82));}var va=gam('oosfera',0,0),vp=gam('polen',0,0),L=C.letras(['A','a','?','AA','Aa','aa','✖'],16,.42);
  C.chip('Gametos de la madre (oosferas)|De la madre',function(){return [-1.75,.3,1.5];},'l3-r');C.chip('Gametos del padre (viajan en el polen)|Del padre',function(){return C.chico()?[1.75,.3,-1.82]:[.0,.3,-2.45];},'l3-a');
  C.chip('Un alelo de la madre + uno del padre',function(){return e.ok&&tr<6?[.65,.3,1.75]:null;},'l3-v');
  function lt(x,g,s){L.pon(x,g.x,g.y,g.z,.32,s||1);}
  return {vista:V,leyenda:'<span><i style="background:#f2cc1d"></i>semilla amarilla (AA o Aa)</span><span><i style="background:#6fbf32"></i>semilla verde (aa)</span>',tocables:toc,toque:function(k){if(C.op.alTocar)C.op.alTocar(k);},
    poner:function(n){if(n.ok)tr=0;Object.assign(e,n);},
    marco:function(dt,t,qt){tr+=qt?99:dt;L.ini();var i,k,q;[0,1].forEach(function(i){lt(e.g1[i],ma[i].position);lt(e.g2[i],pa[i].position);});va.visible=vp.visible=false;
      for(i=0;i<4;i++){k=Math.floor(i/2)+'-'+(i%2);var r=e.resp[k],P=pe[i],x=i%2?.65:-.65,z=i<2?-.65:.65,s=r?1:0;fo[i].color.copy(col(e.mal[k]?'#e98a80':e.ok&&tr>i*1.4+1.1?'#c9e8b8':'#f4ead6'));
        if(e.ok){q=(tr-i*1.4)/1.1;s=sm((tr-i*1.4-1)/.35);if(q>=0&&q<1.12){var f=sm(q);va.visible=vp.visible=true;va.position.set(mez(-1.82,x-.1,f),.28+.9*Math.sin(Math.PI*f*.85),z);vp.position.set(x+.1*f,.28+.9*Math.sin(Math.PI*f*.85),mez(-1.82,z,f));lt(e.g1[Math.floor(i/2)],va.position);lt(e.g2[i%2],vp.position);}}
        P.g.visible=s>.02;P.g.scale.setScalar(Math.max(.01,.36*s));if(r){P.m.color.copy(r==='aa'?VD:AM);if(s>.5)L.pon(r,x,.48,z,.5,1.05);}else L.pon('?',x,.2,z,.1,1);if(e.mal[k])L.pon('✖',x+.4,.2,z+.38,.2,.8);}
      L.fin();}};
};

/* ═════════════ COSECHA DE ARVEJAS ═════════════
   estado {n: hijos simulados, am: amarillas que salieron, esp: fracción amarilla que predice el cuadro} */
ESC.cosecha=function(C){
  var n=0,am=0,esp=.75,tr=99,i,V={th:0,ph:1.28,x:0,y:.9,alto:2.75,ancho:3.5,fija:true},CX=[-.85,.85],PO=[];
  C.malla('mesa',C.mate('#8a6a48',.7));CX.forEach(function(x){C.malla('frasco',C.vidrio('#d7f0ff',.1,.8),null,{pos:[x,0,0],orden:3});});
  var ar=CX.map(function(x){return C.malla('aro',C.mate('#ff4f4f',.4),null,{pos:[x,0,0]});}),geo_=C.pieza('arveja'),na=C.nube(100,'#dba800',.115,{geo:geo_,luz:.05}),nv=C.nube(100,'#4c9a1c',.115,{geo:geo_,luz:.05});na.m.castShadow=nv.m.castShadow=true;
  for(i=0;i<100;i++){var c=Math.floor(i/19),k=i%19,a=k<1?0:k<7?(k-1)*Math.PI/3:(k-7)*Math.PI/6,r=k<1?0:k<7?.235:.465;a+=c*.5;PO.push([r*Math.cos(a),.165+c*.205,r*Math.sin(a)]);}
  function alt(q){return .05+Math.ceil(q/19)*.205;}
  var lm='';
  C.chip('Escoge cuántos hijos simular',function(){return n?null:[0,1.2,.6];},'l3-n');var a1=C.chip('',function(){return n?[-.85,2.15,0]:null;},'l3-n'),a2=C.chip('',function(){return n?[.85,2.15,0]:null;},'l3-v');
  return {vista:V,leyenda:'<span><i style="background:none;border:2px solid #ff6b6b"></i>lo que predice el cuadro</span><span>Se dibujan 100: cada una representa unas 80 semillas</span>',poner:function(e){n=e.n||0;am=e.am||0;if(e.esp!==undefined)esp=e.esp;tr=0;a1.texto('Amarillas: '+am+'');a2.texto('Verdes: '+(n-am)+'');},
    marco:function(dt,t,qt){var k=[n>=100&&esp>=0,n>100,esp].join();if(k!==lm){lm=k;C.ley([n>=100&&esp>=0?0:9,n>100?1:9].filter(function(x){return x<9;}),'lo esperado: '+esp*100+' y '+(100-esp*100)+' de cada 100');}tr+=qt?99:dt;var A=n>100?Math.round(am/n*100):am,B=Math.min(100,n)-A;[[na,A,0],[nv,B,1]].forEach(function(z){for(var i=0;i<100;i++){var q=PO[i],u=lim((tr-i*(n>4?.022:.25))/.55,0,1);z[0].at(i,CX[z[2]]+q[0],mez(2.5,q[1],u*u),q[2],n&&i<z[1]&&u>0?1:0,q[0]*5,i,0);}z[0].listo();});
      ar.forEach(function(m,i){var f=i?1-esp:esp;m.visible=n>=100&&esp>=0;m.position.y=f>0?.28+(Math.ceil(f*100/19)-1)*.205:.06;});}};
};

/* ═════════════ DOS CARACTERÍSTICAS ═════════════
   estado {g1:[4 gametos de la madre], g2:[4 del padre], cas:{'i-j':genotipo}, sel:'i-j'|'', orden:0|1}  orden 1 = arvejas agrupadas por apariencia */
ESC.dihibrido=function(C){
  var V={th:0,ph:.66,x:-.25,y:0,alto:5.9,ancho:6.5,fija:true},FE=['AB','Ab','aB','ab'],NOM={AB:'Amarilla lisa',Ab:'Amarilla rugosa',aB:'Verde lisa',ab:'Verde rugosa'},AM=col('#f2cc1d'),VD=col('#58a821'),e={g1:[],g2:[],cas:{},sel:'',orden:0},m=0,i,ce=[],toc=[],cn={},ro=0,pa=.4;
  var gb=C.grupo();C.malla('bandeja',C.mate('#a8794c',.6),gb);var tab=C.malla('tablero',C.mate('#efe4cc',.75));tab.position.set(.05,-.12,0);
  function fen(g){return (g.indexOf('A')<0?'a':'A')+(g.indexOf('B')<0?'b':'B');}
  for(i=0;i<16;i++){var x=-1.56+1.04*(i%4),z=-1.56+1.04*Math.floor(i/4),q=C.mate('#f4ead6',.7),f=C.malla('fondo',q,gb,{pos:[x,.06,z]}),g=C.grupo(x,.45,z),mt=C.mate('#f2cc1d',.4),k=Math.floor(i/4)+'-'+(i%4);
    var li=C.malla('arveja',mt,g),ru=C.malla('rugosa',mt,g);C.malla('ojo',C.mate('#5b4a1c',.6),g);g.rotation.x=.25;f.userData.toca=g.userData.toca=k;toc.push(f,g);ce.push({k:k,q:q,g:g,mt:mt,li:li,ru:ru,x:x,z:z});}
  var MO=C.mate('#f08fae',.4),MP=C.mate('#f0a63c',.6),ga=[0,1].map(function(p){return [0,1,2,3].map(function(i){var c=-1.56+1.04*i,g=p?C.grupo(c,.25,-2.62):C.grupo(-2.62,.25,c);C.malla(p?'polen':'oosfera',p?MP:MO,g);return g;});});
  var L=C.letras(['AB','Ab','aB','ab','AABB','AABb','AAbb','AaBB','AaBb','Aabb','aaBB','aaBb','aabb'],16,.46);
  C.chip('Gametos de la madre (oosferas)|De la madre',function(){return m<.4?[-2.6,.3,2.35]:null;},'l3-r');C.chip('Gametos del padre|Del padre',function(){return m<.4?[-2.85,.3,-2.75]:null;},'l3-a');
  FE.forEach(function(f,r){var c=C.chip('',function(){return m>.7&&cn[f]?[-2.3+cn[f]*pa+(C.chico()?1.15:.8),.25,-1.45+.97*cn[f+'r']]:null;},r<2?'l3-n':'l3-v');cn['c'+f]=c;});
  return {vista:V,leyenda:'<span><i style="background:#f2cc1d"></i>A: amarilla</span><span><i style="background:#6fbf32"></i>aa: verde</span><span>B: lisa</span><span>bb: rugosa</span>',tocables:toc,toque:function(k){if(C.op.alTocar&&!e.orden)C.op.alTocar(k);},
    poner:function(n){Object.assign(e,n);FE.forEach(function(f){cn[f]=0;});ce.forEach(function(c){var g=e.cas[c.k]||'AABB',f=fen(g);c.gen=g;c.f=f;c.n=cn[f]++;c.mt.color.copy(f[0]==='A'?AM:VD);c.li.visible=f[1]==='B';c.ru.visible=f[1]!=='B';});ro=0;FE.forEach(function(f){cn[f+'r']=ro;if(cn[f])ro++;cn['c'+f].texto(NOM[f]+': '+cn[f]);});},
    marco:function(dt,t,qt){m=mez(m,e.orden?1:0,qt?1:1-Math.pow(.03,dt));var ch=C.chico();pa=Math.min(.44,(ch?2.9:4.6)/Math.max(cn.AB,cn.Ab,cn.aB,cn.ab,1));gb.visible=m<.55;tab.visible=m>.45;L.ini();
      ga.forEach(function(G,p){G.forEach(function(g,i){var on=e.sel&&+e.sel.split('-')[p]===i;g.scale.setScalar((on?.44:.33)*(1-m)+.001);if(m<.5)L.pon((p?e.g2:e.g1)[i]||'AB',g.position.x,g.position.y,g.position.z,.56,on?1.2:1);g.visible=m<.9;});});
      ce.forEach(function(c,i){var on=c.k===e.sel&&!e.orden,q=sm(lim(m*1.5-i*.03,0,1));c.g.position.set(mez(c.x,-2.3+pa*c.n,q),.42+Math.sin(q*Math.PI)*.9-.22*q,mez(c.z,-1.45+.97*cn[c.f+'r'],q));c.g.scale.setScalar(mez(on?.42:.35,pa*.48,q));c.q.color.copy(col(on?'#ffd58a':'#f4ead6'));
        if(m<.3&&(!ch||on))L.pon(c.gen,c.x,.42,c.z,.5,on?1.25:1.05);});L.fin();}};
};

/* ═════════════ RED TRÓFICA ═════════════  datos {N,COME} de la página · estado {sel, fuera:{}, mal:{}} */
ESC.red=function(C){
  var vz=-1,D=C.op.datos,N=D.N,CO=D.COME,NC=['#3fbf74','#f0b93a','#f08a4b','#e0584a'],e={sel:'',fuera:{},mal:{}},V=C.chico()?{th:0,ph:1.02,x:0,y:1.45,alto:6.6,ancho:8.9}:{th:0,ph:1.02,x:0,y:1.12,alto:5.5,ancho:8.9},DS={side:C.T.DoubleSide},toc=[],F={},A=[],an=[],i;
  var P={arbol:[['ar_tronco','#7a5230'],['ar_copa','#3c9142'],['ar_fruto','#f0862a']],acuat:[['ac_hoja','#4fa84a'],['ac_flor','#ffd3e6']],flores:[['fl_tallo','#4f9a3c'],['fl_petalo','#e8468a'],['fl_centro','#ffd23c']],danta:[['da_cuerpo','#6b5548'],['da_ojo','#0b0b0b']],mono:[['mo_cuerpo','#8a5a36'],['mo_cara','#3a2a22'],['mo_ojo','#0b0b0b']],
    guaca:[['gu_cuerpo','#d93a2b'],['gu_ala','#2563c9'],['gu_medio','#f2c230'],['gu_cara','#f7efe4'],['gu_pico','#2a2a2e'],['gu_ojo','#0b0b0b'],['gu_percha','#7a5230']],peces:[['pz_cuerpo','#b9c7d1'],['pz_aleta','#e8862a'],['pz_ojo','#0b0b0b']],rana:[['ra_cuerpo','#58a836'],['ra_mancha','#2c5a20'],['ra_ojo','#1a1408']],delfin:[['de_cuerpo','#e79db0'],['de_ojo','#0b0b0b']],
    caiman:[['ca_cuerpo','#6d7347'],['ca_escama','#454a2c'],['ca_ojo','#e8c23a']],anac:[['an_cuerpo','#7f8a3c'],['an_cabeza','#7f8a3c'],['an_mancha','#2c2a16'],['an_ojo','#0b0b0b']],arpia:[['ha_dorso','#4a4f57'],['ha_claro','#eceae4'],['ha_cabeza','#a5abb3'],['ha_pico','#26282c'],['ha_pata','#e8c23a'],['ha_ojo','#0b0b0b']],jaguar:[['ja_cuerpo','#e09a3c'],['ja_mancha','#2a1a10'],['ja_ojo','#1b1b10'],['ja_nariz','#c0615a']]},
    AG={acuat:1,peces:1,delfin:1,caiman:1},ES={arbol:.78,jaguar:.82,delfin:.85,caiman:.85,danta:.82,rana:1.0,arpia:1.0,mari:1.2,peces:1.1,anac:.95,guaca:1.05},ALT={arbol:1.0,flores:.95,acuat:.9,danta:.8,mono:.95,guaca:.98,peces:.75,mari:.85,rana:.55,delfin:.7,caiman:.45,anac:.95,arpia:1.15,jaguar:.8};
  for(i=0;i<4;i++){var p=C.malla('paso',C.mate(['#2f7a4b','#8a7632','#8f5a34','#80403a'][i],.85));p.scale.set(8.6,.62*(i+1),1.3);p.position.set(0,.31*(i+1)-.62,1.9-1.28*i);}
  Object.keys(N).forEach(function(id){var n=N[id],l=n[2],g=C.grupo((n[3]-310)/72,.62*l,1.9-1.28*l),b=C.mate(NC[l],.5),f=C.grupo(0,.05,0,g);C.malla('base',b,g);if(AG[id])C.malla('agua',C.mate('#3b9fd6',.15),g);
    if(id==='mari'){f.position.y=.5;var cu=C.grupo(0,0,0,f);cu.rotation.z=.35;cu.rotation.y=.5;C.malla('mar_cuerpo',C.mate('#2b1c12',.6),cu);[1,-1].forEach(function(s){var w=C.grupo(0,.03,0,cu),a=C.malla('mar_ala',C.mate('#e8741a',.55,DS),w),d=C.malla('mar_dibujo',C.mate('#ffd27a',.55,DS),w);a.scale.z=d.scale.z=s;an.push([w,s]);});}
    else P[id].forEach(function(q){C.malla(q[0],C.mate(q[1],/ojo/.test(q[0])?.15:.6,DS),f);});
    if({jaguar:1,caiman:1,peces:1}[id])f.rotation.y=Math.PI-.35;else if(id==='arbol'||id==='acuat'||id==='flores')f.rotation.y=0;else f.rotation.y=-.4;
    f.scale.setScalar(ES[id]||1);g.userData.toca=id;toc.push(g);F[id]={g:g,f:f,b:b,l:l,k:1,e:ES[id]||1,x:g.position.x,y:g.position.y,z:g.position.z};
    var ch=C.chip(n[1],function(){var s=e.sel,r=s&&(s===id||(CO[s]||[]).indexOf(id)>=0||(CO[id]||[]).indexOf(s)>=0);if(!(r||e.fuera[id]||e.mal[id]||(!C.chico()&&!s)))return null;return [F[id].x,F[id].y+(ALT[id]||.7)+.22,F[id].z];},'l3-chi');F[id].ch=ch;});
  C.chip('Toca un ser vivo',function(){return C.chico()&&!e.sel?[0,3.5,-1.9]:null;},'l3-n');
  Object.keys(CO).forEach(function(p){CO[p].forEach(function(q){var a=F[q],b=F[p],T=C.T,s=new T.Vector3(a.x,a.y+(ALT[q]||.7),a.z-.1),f=new T.Vector3(b.x+(a.x-b.x)*.12,b.y+.12,b.z+.62),d=f.clone().sub(s),c=new T.QuadraticBezierCurve3(s,s.clone().add(f).multiplyScalar(.5).add(new T.Vector3(0,.35+.12*d.length(),.25)),f),mt=new T.MeshBasicMaterial({color:col('#d9efe4'),transparent:true,depthWrite:false,toneMapped:false}),m=new T.Mesh(new T.TubeGeometry(c,26,.02,6),mt),co=new T.Mesh(new T.ConeGeometry(.075,.19,12),mt);
    co.position.copy(f);co.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),c.getTangent(1));m.renderOrder=co.renderOrder=3;C.scene.add(m);C.scene.add(co);A.push({p:p,q:q,c:c,mt:mt,m:m,co:co,o:.4});});});
  var en=C.nube(A.length*3,'#ffe66b',.05,{luz:1,orden:4}),v=new C.T.Vector3(),cN=col('#d9efe4'),cC=col('#ff9a3d'),cD=col('#58c4ff'),cR=col('#ff3b30'),cG=col('#5a625e');
  return {vista:V,tocables:toc,toque:function(k){if(C.op.alTocar)C.op.alTocar(k);},leyenda:'<span><i style="background:#3fbf74"></i>productores</span><span><i style="background:#f0b93a"></i>consumidores 1.°</span><span><i style="background:#f08a4b"></i>consumidores 2.°</span><span><i style="background:#e0584a"></i>superdepredadores</span><span><i style="background:#ffe66b"></i>energía</span>',
    poner:function(n){Object.assign(e,n);Object.keys(F).forEach(function(id){var c=F[id].ch;c.texto((e.fuera[id]?'Sin ':'')+N[id][1]+(e.mal[id]?': en peligro':''));c.e.className='l3-chip '+(e.fuera[id]||e.mal[id]?'l3-r':e.sel===id?'l3-a':'');c.w=0;});},
    marco:function(dt,t,qt){var q=qt?1:1-Math.pow(.03,dt),s=e.sel,cc=C.corto()?2:C.chico()?1:0;if(cc!==vz){vz=cc;V.alto=[5.7,6.6,7.6][cc];V.y=[1.18,1.45,.95][cc];C.ley(cc===2?[]:[0,1,2,3,4]);}
      Object.keys(F).forEach(function(id){var f=F[id],m=e.fuera[id]?0:e.mal[id]?.62:s===id?1.14:1;f.k=mez(f.k,m,q);f.f.visible=f.k>.03;f.f.scale.setScalar(f.e*Math.max(.001,f.k));f.b.color.copy(e.fuera[id]?cG:e.mal[id]?cR:col(NC[f.l]));f.b.emissive.copy(e.mal[id]&&!e.fuera[id]?cR:s===id?col('#ffffff'):col('#000000'));f.b.emissiveIntensity=e.mal[id]?.25+.25*(qt?1:Math.sin(t*4)):.3;});
      an.forEach(function(a){a[0].rotation.x=-a[1]*(.55+.45*(qt?0:Math.sin(t*7)));});
      A.forEach(function(a,i){var x=e.fuera[a.p]||e.fuera[a.q],c=s===a.p,d=s===a.q;a.o=mez(a.o,x?.0:!s?.42:c||d?1:.07,q);a.mt.opacity=a.o;a.m.visible=a.co.visible=a.o>.02;a.mt.color.copy(c?cC:d?cD:cN);
        for(var j=0;j<3;j++){a.c.getPoint((t*.22+j/3+i*.17)%1,v);en.at(i*3+j,v.x,v.y,v.z,!x&&(!s||c||d)?1:0);}});en.listo();}};
};

/* ═════════════ PERFIL DEL SUELO ═════════════  estado {k:0..4}: O · A · B · C · roca madre */
ESC.suelo=function(C){
  var R=C.azar,k=0,V={th:.32,ph:1.2,x:0,y:-.75,alto:4.7,ancho:4.3},CP=[['O','#8a5a30'],['A','#4b3324'],['B','#b4713e'],['C','#c9a77c'],['R','#8c9096']],Y=[-.06,-.57,-1.38,-2.2,-2.92],VI=[[0,.35,2.9,3.6],[0,-.5,2.5,3.6],[0,-1.2,2.9,3.7],[0,-2.0,2.7,3.7],[0,-2.5,2.6,3.7]],i,DS={side:C.T.DoubleSide},tr=0;
  var M=CP.map(function(c){var m=C.mate(c[1],.95);C.malla('capa'+c[0],m);return {m:m,c:col(c[1])};});
  C.malla('rocas',C.mate('#8f8a82',.85));C.malla('grietas',C.mate('#3a3c40',.95));C.malla('tronco',C.mate('#7a5230',.85));C.malla('copa',C.mate('#3f9143',.75));C.malla('raices',C.mate('#d8b98a',.75));C.malla('raicillas',C.mate('#e8d6b0',.8));C.malla('pasto',C.mate('#69ad3f',.7,DS));C.malla('micelio',C.mate('#fbfbf5',.6,{emissive:col('#ffffff'),emissiveIntensity:.25}));
  [[.08,.02,.72,1],[-.12,.0,.85,.75],[.24,.0,.86,.62]].forEach(function(s){var g=C.grupo(s[0],s[1]-.02,s[2]);g.scale.setScalar(s[3]*1.25);C.malla('seta',C.mate('#f3ead8',.7),g);C.malla('sombrero',C.mate('#c9542f',.55),g);});
  var hj=C.varios(90,C.pieza('hojita'),C.mate('#ffffff',.8,DS)),Q=new C.T.Quaternion(),E=new C.T.Euler(),HC=['#a5642a','#c98a3a','#7a4a22','#b5762f','#8d6b33'].map(col);
  for(i=0;i<90;i++){var fr=i<34,x=-1.6+3.2*R(),s=.2+.12*R();E.set(R()*.7-.35+(fr?1.2:0),R()*6.28,R()*.5-.25);hj.set(i,fr?[x,-.02-.13*R(),1.0]:[x,.06+.03*R(),-.9+1.85*R()],Q.setFromEuler(E),[s,s,s],HC[i%5]);}hj.fin(90);
  var pi1=C.varios(16,C.pieza('piedra1'),C.mate('#9a938a',.85));for(i=0;i<16;i++){s=.025+.03*R();pi1.set(i,[-1.65+3.3*R(),-.4-.5*R(),1.0],null,[s,s,s]);}pi1.fin(16);
  var lo=C.malla('lombriz',C.mate('#e08a86',.45)),es=C.grupo(.7,.03,.7);C.malla('escarabajo',C.mate('#1d2430',.25,{metalness:.4}),es);es.scale.setScalar(1.3);var la=C.grupo(-.28,-.82,1.03);la.scale.setScalar(.85);C.malla('larva',C.mate('#f4ead2',.55),la);C.malla('larva_cab',C.mate('#a5561f',.4),la);
  var ag=C.nube(46,'#4db8ff',.03,{luz:.45}),nu=C.nube(60,'#ffd23c',.028,{luz:.6}),AQ=[],NU=[];for(i=0;i<46;i++)AQ.push([-1.55+3.1*R(),R(),.6+.5*R(),R()*6]);for(i=0;i<60;i++)NU.push([R(),R(),R(),R()]);
  /* puntos de las raíces hacia donde viajan los nutrientes */
  var RA=[[-.95,-.35],[-.86,-1.0],[-.2,-.5],[-1.5,-.8],[-.42,-1.15],[-.9,-1.7]];
  /* del suelo a la raíz y de la raíz al tronco (por dentro) */
  function sube(i,a,p){var r=RA[i%4===3?3:i%3],s0=r[0]+(a[2]-.5)*1.5,w0=-.25-.65*a[3],s;if(p<.6){s=sm(p/.6);return [mez(s0,r[0],s),mez(w0,r[1],s),1.04];}s=(p-.6)/.4;return [mez(r[0],-.84,sm(s*2.4)),mez(r[1],.9,s),mez(1.04,.66,sm(s*4))];}
  CP.forEach(function(c,i){C.chip(['Horizonte O: hojarasca','Horizonte A: capa fértil','Horizonte B: subsuelo','Horizonte C: roca partida','Roca madre'][i],function(){return k===i?[i?(C.chico()?.6:1.2):-.95,Y[i]+(i?.2:.5),1.1]:null;},'l3-a');C.chip(['O','A','B','C','R'][i],function(){return k===i||Math.abs(Y[i]-V.y)>V.alto*.46?null:[1.62,Y[i],1.05];});});
  function d(i,t,f,cl){C.chip(t,function(){return k===i?f:null;},cl);}
  d(0,'Hongos',[.0,.55,.8]);d(0,'Cucarrón',[.95,.3,.9]);d(1,'Lombriz',[.85,-.78,1.05]);d(1,'Raíces: toman agua y nutrientes|Raíces',[-1.2,-.3,1.05],'l3-v');d(1,'Larva de cucarrón|Larva',[-.1,-1.0,1.05]);d(1,'Hilos de los hongos|Hilos de hongos',[-.15,-.18,1.05]);
  d(2,'Raíces profundas',[-1.25,-1.5,1.05]);d(2,'El agua trae minerales de arriba|Minerales lavados',[.35,-1.75,1.05],'l3-n');d(3,'La roca se parte en trozos',[-.55,-2.45,1.05]);d(4,'Grietas: por aquí entra el agua|Grietas',[-.5,-2.72,1.05]);d(4,'La roca suelta minerales|Minerales',[.75,-2.5,1.05],'l3-n');
  return {vista:V,leyenda:'<span><i style="background:#4db8ff"></i>agua</span><span><i style="background:#ffd23c"></i>nutrientes minerales</span><span>Grosor de las capas: no está a escala</span>',
    poner:function(n){if(n.k!==undefined&&n.k!==k){k=n.k;tr=0;}},
    marco:function(dt,t,qt){tr+=dt;var q=qt?1:1-Math.pow(.1,dt),z=VI[k],i,p,a;V.x=mez(V.x,z[0],q);V.y=mez(V.y,z[1],q);V.alto=mez(V.alto,z[2],q);V.ancho=mez(V.ancho,z[3],q);
      M.forEach(function(m,i){var o=i===k?1.25:.62,c=m.c;m.m.color.r=mez(m.m.color.r,c.r*o,q);m.m.color.g=mez(m.m.color.g,c.g*o,q);m.m.color.b=mez(m.m.color.b,c.b*o,q);});
      forma(lo,1+Math.sin(t*1.6));lo.position.x=.12*Math.sin(t*.4);es.position.x=.75+.35*Math.sin(t*.35);es.rotation.y=Math.cos(t*.35)>0?0:Math.PI;la.rotation.z=.15*Math.sin(t*1.3);
      /* el agua baja rápido por la hojarasca, despacio donde hay humus y arcilla */
      for(i=0;i<46;i++){a=AQ[i];p=(a[1]+t*.045*a[2])%1;var y=p<.12?1.5-p/.12*1.5:p<.55?-.02-(p-.12)/.43*.95:-.97-(p-.55)/.45*2.0;if(k===1&&i%3===0){var U=sube(i/3,[a[1],a[2],((i*7)%46)/46,((i*11)%46)/46],(a[1]+t*.09)%1);ag.at(i,U[0]+.03,U[1],U[2],1);}else ag.at(i,a[0]+.03*Math.sin(y*9+a[3]),y,1.03,p>.96?(1-p)*25:1);}ag.listo();
      for(i=0;i<60;i++){a=NU[i];p=(a[0]+t*.09*(.6+a[1]))%1;var on=1,X,W,zz=1.04;
        if(k===0){X=-1.6+3.2*a[2];W=.02-.35*p;}
        else if(k===1){var P=sube(i,a,p);X=P[0];W=P[1];zz=P[2];}
        else if(k===2){X=-1.6+3.2*a[2];W=mez(-.6,-1.25-.5*a[3],Math.min(1,p*1.7));}
        else{X=-1.6+3.2*a[2];var b0=k===3?-2.05:-2.6;W=mez(b0-.35*a[3],b0-.45-.35*a[3],p);on=Math.min(1,p*6)*(1-p*.6);}
        nu.at(i,X,W,zz,on);}nu.listo();}};
};

/* ayudas de las escenas que siguen una animación de la página: estado {p: paso, u: avance de 0 a 1} */
function irA(V,z,q){V.x=mez(V.x,z[0],q);V.y=mez(V.y,z[1],q);V.alto=mez(V.alto,z[2],q);V.ancho=mez(V.ancho,z[3],q);}
function tr_(u,a,b){return sm((u-a)/(b-a));}

/* ═════════════ DE LA FLOR AL FRUTO: EL CAFÉ ═════════════ */
ESC.cafe=function(C){
  var R=C.azar,p=0,u=0,V={th:.1,ph:1.2,x:0,y:.1,alto:3.1,ancho:4.6,fija:true},DS={side:C.T.DoubleSide},Z=[[0,.1,3.0,4.6],[-.85,.45,1.7,2.3],[0,.5,3.7,3.4],[0,.0,3.0,4.6],[0,.0,3.1,4.4]],i,T=C.T,Yv=new T.Vector3(0,1,0),nu=0,pl=-1;
  var gR=C.grupo();C.malla('rama',C.mate('#7d6246',.85),gR);var mH=C.mate('#2f7d3a',.32,DS),mN=C.mate('#9ccf7a',.6);
  [[-.9,.08],[.95,.1]].forEach(function(n,k){[[1.0,.12],[-.85,-.75],[2.35,.2],[-2.2,-.7]].forEach(function(r,j){if(k&&j===3)return;var g=C.grupo(n[0]+(j>1?-.05:.05),n[1],j%2?.06:-.06,gR);g.rotation.set(0,r[0],r[1],'YXZ');g.scale.setScalar(j%2?.62:.8);C.malla('hoja',mH,g);C.malla('nervio',mN,g);});});
  var FL=[],mF=C.mate('#fffef6',.5,DS),mA=C.mate('#e8c23a',.6),mE=C.mate('#f4f0d0',.6);
  [-.9,.95].forEach(function(x){for(var i=0;i<6;i++){var a=-1.15+i*.46,d=new T.Vector3((i%2?.42:-.42)*(1+.2*R()),Math.cos(a),Math.sin(a)*.9+.35).normalize(),g=C.grupo(x+d.x*.09,.09+d.y*.07,d.z*.07,gR);g.quaternion.setFromUnitVectors(Yv,d);var f=C.grupo(0,0,0,g);C.malla('flor',mF,f);C.malla('anteras',mA,f);C.malla('estilo',mE,f);
      var c=C.grupo(0,.06,0,g),mc=C.mate('#7cb342',.3);C.malla('cereza',mc,c);C.malla('cer_punta',C.mate('#5a4a26',.7),c);c.rotation.x=Math.PI;FL.push({g:g,f:f,c:c,mc:mc,d:d,r:R()});}});
  var ab=C.grupo(),AL=[];C.malla('ab_cuerpo',C.mate('#f0a81c',.7),ab);C.malla('ab_oscuro',C.mate('#2b1c12',.55),ab);[1,-1].forEach(function(s){var h=C.grupo(-.02,.16,s*.08,ab),m=C.malla('ab_ala',C.vidrio('#e8f6ff',.3,.8),h,{orden:5});m.scale.z=s;AL.push(h);});ab.scale.setScalar(.34);
  var po=C.nube(40,'#ffd23c',.014,{luz:.6}),PO=[];for(i=0;i<40;i++)PO.push([R(),R(),R()]);
  /* flor cortada */
  var gC=C.grupo(0,-.15,0);C.malla('c_ovario',C.mate('#8cc45a',.6,DS),gC);var mP=C.mate('#fffdf2',.55,DS);C.malla('c_corola',mP,gC);C.malla('c_petalo',mP,gC);C.malla('c_estilo',C.mate('#d9e8a8',.6,DS),gC);C.malla('c_estigma',C.mate('#c4dc7c',.6),gC);C.malla('c_antera',C.mate('#f1ead0',.6),gC);C.malla('c_polen',C.mate('#e8bd2f',.7),gC);
  var OV=[-1,1].map(function(s){var m=C.mate('#fff6e0',.5),o=C.malla('c_ovulo',m,gC,{pos:[s*.165,-.58,.02]});return {o:o,m:m};}),TB=[-1,1].map(function(s){return [[s*.17,2.08,.06],[s*.08,1.92,.05],[s*.015,1.72,.02],[s*.012,.8,.02],[s*.012,-.12,.02],[s*.08,-.26,.08],[s*.165,-.42,.13]];}),tu=C.nube(240,'#ff9a2e',.02,{luz:.6,padre:gC}),gr=C.nube(2,'#ffd23c',.06,{luz:.4,padre:gC}),gm=C.nube(4,'#3f7fe0',.04,{luz:.7,padre:gC});
  function enT(P,s){s=lim(s,0,1)*(P.length-1);var a=Math.min(P.length-2,Math.floor(s)),f=s-a;return [0,1,2].map(function(j){return mez(P[a][j],P[a+1][j],f);});}
  /* cereza abierta y plántula */
  var gX=C.grupo(-1.1,0,0);C.malla('cx_piel',C.mate('#c0392b',.35,DS),gX);C.malla('cx_pulpa',C.mate('#f0c9a0',.6),gX);C.malla('pedun',C.mate('#6b8a3a',.7),gX);var mG=C.mate('#e2cf9a',.5);[0,1].forEach(function(s){var g=C.grupo(s?.32:-.32,0,.1,gX);g.rotation.y=s?Math.PI+.75:-.75;C.malla('grano',mG,g);});
  var gS=C.grupo(1.05,-.55,0);C.malla('tierra',C.mate('#5b3f2a',.95,DS),gS);var ta=C.malla('ch_tallo',C.mate('#8cc45a',.6),gS),ho=C.grupo(0,0,0,gS);C.malla('ch_hoja',C.mate('#4f9e3a',.45,DS),ho,{pos:[0,-1.03,0]});var ra=C.malla('ch_raiz',C.mate('#f0e6cc',.7),gS),se=C.grupo(0,0,0,gS);C.malla('grano',mG,se).scale.setScalar(.3);
  var cv=col('#6fae3c'),ca=col('#f2c23c'),cr=col('#c0281f');
  function on(n){return p===n;}function ch(n,t,f,cl){C.chip(t,function(){return p===n?f():null;},cl);}
  ch(0,'Flores en grupos, junto a las hojas|Flores',function(){return [-.9,1.05,.3];},'l3-a');ch(1,'Anteras: sueltan el polen|Anteras',function(){return [-1.45,.95,.4];},'l3-n');ch(1,'El polen cae en el estigma de la misma flor|Se autopoliniza',function(){return u>.35?[-.75,1.15,.4]:null;},'l3-v');
  ch(2,'Estigma',function(){return [.75,2.0,0];});ch(2,'Tubo polínico',function(){return u>.2?[-.8,.75,0]:null;},'l3-a');ch(2,'Ovario',function(){return [-.95,-.5,0];},'l3-v');ch(2,'Óvulo',function(){return [.85,-.85,.2];});ch(2,'Fecundación',function(){return u>.85?[1.05,-.2,.2]:null;},'l3-v');
  ch(3,'El ovario se vuelve fruto: la cereza|Fruto: cereza',function(){return [-.9,1.05,.3];},'l3-a');var cm=C.chip('',function(){return p===3?[.95,1.05,.3]:null;},'l3-n');
  ch(4,'Cereza abierta',function(){return [-1.1,1.4,0];});ch(4,'Dos semillas: los granos de café|2 semillas',function(){return [-1.1,-1.3,0];},'l3-n');ch(4,'Plántula: la «chapola»|Chapola',function(){return u>.75?[1.05,1.2,0]:null;},'l3-v');
  return {vista:V,leyenda:'<span><i style="background:#ffd23c"></i>polen</span><span><i style="background:#3f7fe0"></i>gametos masculinos</span><span>No está a escala</span>',poner:function(e){if(e.p!==undefined)p=e.p;if(e.u!==undefined)u=e.u;var me=Math.max(1,Math.round(u*8));cm.texto('Mes '+me+' de 8');},
    marco:function(dt,t,qt){var q=qt||!nu?1:1-Math.pow(.02,dt),i,a;nu=1;irA(V,Z[p],q);if(p!==pl){pl=p;C.ley(p===2?[0,1,2]:p===1?[0,2]:[2]);}gR.visible=p===0||p===1||p===3;gC.visible=p===2;gX.visible=gS.visible=p===4;ab.visible=p===1;
      FL.forEach(function(f,i){var s=p===0?tr_(u,.04+i*.05,.35+i*.05):p===1?1:p===3?1-tr_(u,0,.12):0;f.f.visible=s>.01;f.f.scale.setScalar(Math.max(.001,1.15*s));f.c.visible=p===3;var c=.045+.12*tr_(u,.02,.8);f.c.scale.setScalar(c);f.c.position.y=.05+c*1.05;var w=lim((u-.78-f.r*.04)*6,0,1);if(w<.5)f.mc.color.copy(cv).lerp(ca,w*2);else f.mc.color.copy(ca).lerp(cr,(w-.5)*2);});
      /* autopolinización: el polen pasa de las anteras al estigma de la misma flor */
      gR.updateMatrixWorld();var v=new T.Vector3();for(i=0;i<40;i++){var f=FL[i%5+0],o=PO[i];a=Math.floor(o[2]*5)*1.2566+.63;var s=tr_(u,.15+o[0]*.3,.45+o[0]*.3);v.set(mez(.09*Math.cos(a),.03*(o[1]-.5),s),mez(.38+.07*o[1],.53,s)+.08*Math.sin(s*Math.PI),mez(-.09*Math.sin(a),0,s));f.f.localToWorld(v);po.at(i,v.x,v.y,v.z,p===1?1:0);}po.listo();
      a=tr_(u,.4,.95);ab.position.set(mez(1.2,-.35,a),mez(1.5,.98,a)+.03*Math.sin(t*4),mez(.9,.45,a));ab.rotation.y=Math.PI-.5;AL.forEach(function(h,i){h.rotation.x=(i?1:-1)*(.35+.5*(qt?.5:Math.sin(t*34)));});
      var l=tr_(u,.1,.82);for(i=0;i<240;i++){var j=i%2,s2=Math.floor(i/2)/119,P=enT(TB[j],s2);tu.at(i,P[0],P[1],P[2],p===2&&s2<=l&&l>.01?1:0);}tu.listo();[0,1].forEach(function(j){var a=TB[j][0],b=enT(TB[j],Math.max(0,l-.02));gr.at(j,a[0],a[1]+.05,a[2]+.02,p===2?1:0);gm.at(j,b[0],b[1],b[2]+.02,p===2&&l>.05?1:0);b=enT(TB[j],Math.max(0,l-.06));gm.at(j+2,b[0],b[1],b[2]+.02,p===2&&l>.1?1:0);var f=tr_(u,.82,.95);OV[j].m.color.copy(col('#fff6e0')).lerp(col('#ffc46b'),f);OV[j].o.scale.setScalar(1+.12*f);});gr.listo();gm.listo();
      if(p===4){gX.rotation.y=.25*Math.sin(t*.5);var h=tr_(u,.2,.75),w=tr_(u,.68,.95),r=tr_(u,.02,.5);ra.scale.setScalar(Math.max(.001,r));ta.scale.set(1,Math.max(.001,h),1);se.position.y=.05+h;se.scale.setScalar(Math.max(.001,1-w));ho.position.y=h;ho.scale.setScalar(Math.max(.001,w));}}};
};

/* ═════════════ PRIMERAS ETAPAS DEL EMBRIÓN ═════════════  0 cigoto · 1 segmentación · 2 mórula · 3 blástula · 4 gástrula */
ESC.embrion=function(C){
  var pl=-1;
  var p=0,u=0,V={th:.35,ph:1.25,x:0,y:0,alto:2.75,ancho:3.0,fija:true},i,NC=460,gz=C.pieza('celula'),T=C.T,E=new T.Euler(),Q=new T.Quaternion(),base=col('#f2b29a'),EC=col('#4f9fd8'),ME=col('#e0443c'),EN=col('#f2c230');
  var z=C.malla('cigoto',C.vidrio('#dff1ff',.05,.55),null,{orden:6});z.scale.setScalar(1.16);
  var co=C.malla('cigoto',C.mate('#f2b29a',.5,{transparent:true,opacity:.72}),null,{orden:2,sombra:false}),nc=C.nube(8,'#8a4fbf',.2,{luz:.25}),ce=C.varios(NC,gz,C.mate('#ffffff',.5)),gr=C.varios(8,C.pieza('cigoto'),C.mate('#ffffff',.5));
  var P8=[];for(i=0;i<8;i++)P8.push([(i&1?1:-1),(i&2?1:-1),(i&4?1:-1)]);
  var MO=[[0,0,0,.36]];for(i=0;i<12;i++){var y=1-2*(i+.5)/12,a=i*2.4,r=Math.sqrt(1-y*y);MO.push([.36*1.2*r*Math.cos(a),.43*y,.43*r*Math.sin(a),.3]);}for(i=0;i<40;i++){y=1-2*(i+.5)/40;a=i*2.4;r=Math.sqrt(1-y*y);MO.push([.76*r*Math.cos(a),.76*y,.76*r*Math.sin(a),.225]);}
  /* esfera de células; las de abajo se hunden en la gástrula */
  var SF=[],NS=300;for(i=0;i<NS;i++){y=1-2*(i+.5)/NS;a=i*2.39996;SF.push([Math.acos(-y),a]);}
  function ch(n,t,f,cl){C.chip(t,function(){return p===n?f():null;},cl);}
  var cn=C.chip('',function(){return p<3?[0,-1.32,0]:null;},'l3-n');ch(0,'Núcleo con ADN de los dos padres|Núcleo',function(){return [.75,.75,.3];});ch(1,'Cubierta: el conjunto no crece|No crece',function(){return [-.9,1.15,0];});
  ch(3,'Hueca por dentro',function(){return u>.6?[0,.0,.9]:null;},'l3-a');ch(4,'Ectodermo',function(){return u>.5?[-1.15,.65,.2]:null;});ch(4,'Mesodermo',function(){return u>.72?[1.25,.35,.2]:null;},'l3-r');ch(4,'Endodermo',function(){return u>.5?[.3,.25,.6]:null;},'l3-n');ch(4,'Una parte se hunde',function(){return u>.12?[-.35,-1.3,.2]:null;},'l3-a');
  return {vista:V,leyenda:'<span>Esquema de un embrión animal: en cada especie cambia</span>',poner:function(e){if(e.p!==undefined)p=e.p;if(e.u!==undefined)u=e.u;cn.texto(['1 célula: el cigoto',(u<.34?2:u<.67?4:8)+' células','Mórula: maciza'][p]||'');},
    marco:function(dt,t,qt){if(p!==pl){pl=p;C.ley([0],'Esquema de un embrión animal'+(p>2?', cortado para ver por dentro':'')+': en cada especie cambia');}var i,k=0,kg=0,n,r;co.visible=p===0;z.visible=p<3;function pon(x,y,z,s,c){E.set(k*1.7,k*2.3,k);ce.set(k,[x,y,z],Q.setFromEuler(E),[s,s,s],c);k++;}
      if(p===0){r=.9+.012*Math.sin(t*2);co.scale.setScalar(r);}
      for(i=0;i<8;i++)nc.at(i,0,0,0,p===0&&i<1?1.25:0);
      if(p===1){n=u<.34?2:u<.67?4:8;var f=tr_(u<.34?u/.34:u<.67?(u-.34)/.33:(u-.67)/.33,0,.45);r={2:.71,4:.56,8:.45}[n];var rA={2:.9,4:.71,8:.56}[n];
        for(i=0;i<n;i++){var q=P8[i],x=q[0]*(n===2?mez(.02,.45,f):n===4?mez(.45,.42,f):.42),y=n>2?q[1]*(n===4?mez(.02,.42,f):.42):0,w=n>4?q[2]*mez(.02,.41,f):0;
          var R1=mez(rA,r,f);gr.set(kg++,[x,y,w],null,[R1,R1,R1],base);}}
      else if(p===2){n=u<.2?1:0;MO.forEach(function(m,i){var s=tr_(u,0,.35);pon(m[0]*mez(.75,1,s),m[1]*mez(.75,1,s),m[2]*mez(.75,1,s),m[3]*mez(1.15,1,s),base);});}
      else if(p>2){var g=p===4?tr_(u,.05,.62):0,in_=p===3?tr_(u,.05,.55):1,me=p===4?tr_(u,.58,.9):0,co4=p===4?tr_(u,.35,.75):0,cu=p===3?tr_(u,.5,.8):1;
        SF.forEach(function(s,i){var th=s[0],a=s[1],x,y,w,c=base,z0=.1,T0=1.0,R0=.92; /* th: ángulo desde el polo de abajo */
          if(th<T0){ /* endodermo: dedo que sube */var v=1-th/T0,rL=mez(R0*Math.sin(T0),.34,g),yL=-R0*Math.cos(T0)-.22*g,yb=-R0*Math.cos(th),rb=R0*Math.sin(th),l=v*1.35,rf,yf;if(l<.95){rf=.36+.05*Math.sin(l*3);yf=yL+.1+l;}else{var b=(l-.95)/.4*Math.PI/2;rf=.36*Math.cos(b);yf=yL+.1+.95+.26*Math.sin(b);}x=mez(rb,rf,g);y=mez(yb,yf,g);c=base.clone().lerp(EN,co4);}
          else{var h=(th-T0)/(Math.PI-T0),t2=mez(th,.36+h*(Math.PI-.36),g);x=R0*Math.sin(t2);y=-R0*Math.cos(t2);c=base.clone().lerp(EC,co4);}
          var X=x*Math.cos(a)*in_,Z=x*Math.sin(a)*in_,Yy=y*in_;if(Z>.12&&cu>.5&&!(p===3&&u<.5)){return;}pon(X,Yy,Z,(th<T0&&g>.5?.088:.118)*mez(1.5,1,in_),c);});
        if(me>.01)for(i=0;i<110;i++){var yy=1-2*(i+.5)/110,aa=i*2.4,h2=yy*.62+.06,rr=.63*Math.sqrt(Math.max(0,1-Math.pow(yy*.86,2)));if(h2<-.5)continue;var Z2=rr*Math.sin(aa);if(Z2>.12)continue;pon(rr*Math.cos(aa),h2,Z2,.088*me,ME);}}
      nc.listo();ce.fin(k);gr.fin(kg);}};
};

/* ═════════════ ¿DÓNDE SE DESARROLLA EL EMBRIÓN? ¿CÓMO CRECE? ═════════════  estado {modo, p, u}  modo: oviparo · ovoviviparo · viviparo · directo · indirecto */
ESC.desarrollo=function(C){
  var R=C.azar,lm='',modo='oviparo',p=0,u=0,V={th:.25,ph:1.24,x:0,y:.6,alto:2.2,ancho:3.4,fija:true},DS={side:C.T.DoubleSide},nu=0,i,T=C.T;
  var Z={oviparo:[[0,.55,1.75,2.9],[0,.62,1.75,2.4],[.05,.55,1.8,2.7]],ovoviviparo:[[0,0,1.7,3.3],[0,0,1.2,2.5],[-.3,-.15,2.0,4.0]],viviparo:[[.15,.75,1.9,2.9],[.05,.78,1.25,2.0],[.0,.7,2.0,3.9],[.05,.7,1.8,2.9]],directo:[[0,.55,1.7,2.9],[0,.55,1.7,2.9]],indirecto:[[.05,.85,1.9,2.9],[.05,.7,1.6,2.8],[0,1.2,1.9,2.6],[0,1.15,2.1,3.2]]};
  function M(g,L){return L.map(function(q){return C.malla(q[0],q[1],g);});}
  function gallina(){var g=C.grupo();M(g,[['ga_cuerpo',C.mate('#b5562c',.75)],['ga_ala',C.mate('#8f3f1e',.75)],['ga_roja',C.mate('#e02b2b',.5)],['ga_amarilla',C.mate('#f0ad2a',.5)],['ga_ojo',C.mate('#0b0b0b',.15)]]);return g;}
  function pollito(){var g=C.grupo(),mc=C.mate('#ffd84a',.85),ma=C.mate('#f2c02a',.85);M(g,[['po_cuerpo',mc],['po_ala',ma],['po_naranja',C.mate('#f08a2a',.5)],['po_ojo',C.mate('#0b0b0b',.15)]]);g.mc=mc;g.ma=ma;return g;}
  function tib(tr){var g=C.grupo(),m=tr?C.vidrio('#9fb4c6',.32,.9):C.mate('#7f93a5',.45);C.malla('ti_cuerpo',m,g,{orden:tr?5:0});C.malla('ti_aleta',C.mate('#6b7f91',.5),g);C.malla('ti_oscuro',C.mate('#14181c',.3),g);return g;}
  var X={};function esc_(m,g){(X[m]=X[m]||[]).push(g);return g;}
  /* ovíparo y directo */
  var suelo=new T.Mesh(new T.CylinderGeometry(1.75,1.75,.08,48),C.mate('#6f9a4a',.9));suelo.position.y=-.04;suelo.receiveShadow=true;C.scene.add(suelo);
  var ga=gallina(),ni=C.grupo(.62,0,.1),mC=C.mate('#f4e6cf',.55),mCD=C.mate('#f4e6cf',.6,DS);C.malla('nido',C.mate('#a97f45',.95),ni);var hu=C.malla('huevo',mC,ni);hu.scale.setScalar(.6);hu.position.y=.04;
  var gH=C.grupo(0,-.1,0);gH.scale.setScalar(1.75);C.malla('cascara',mCD,gH);var cl=new T.Mesh(new T.SphereGeometry(1,28,20),C.vidrio('#fff6da',.16,.35));cl.scale.set(.265,.345,.265);cl.position.y=.39;cl.renderOrder=6;gH.add(cl);var ye=new T.Mesh(new T.SphereGeometry(1,28,20),C.mate('#ffb52e',.35));gH.add(ye);var em=C.malla('emb_ave',C.mate('#f0a08c',.5),gH);
  var gN=C.grupo(0,.0,0),cA=C.malla('cas_abajo',mCD,gN),cB=C.malla('cas_arriba',mCD,gN);gN.scale.setScalar(1.15);var po=pollito(),g2=gallina();g2.position.set(.65,0,.1);g2.rotation.y=Math.PI-.6;
  /* ovovivíparo */
  var ti=tib(true),HU=[0,1,2].map(function(i){var g=C.grupo(-.42+i*.26,-.06+(i%2?.045:-.03),0,ti),y=new T.Mesh(new T.SphereGeometry(1,18,14),C.mate('#ffb52e',.4)),v=new T.Mesh(new T.SphereGeometry(.118,20,14),C.vidrio('#fff0d8',.14,.7)),b=C.grupo(0,.03,.03,g);v.renderOrder=6;g.add(y);g.add(v);C.malla('emb_ave',C.mate('#8fa3b5',.5),b);return {g:g,y:y,b:b,v:v};}),CR=[0,1,2].map(function(){var g=tib(false);g.scale.setScalar(.24);return g;}),bu=C.nube(22,'#dff4ff',.02,{op:.5,luz:.5}),BU=[];for(i=0;i<22;i++)BU.push([-1.7+3.4*R(),R(),-.6+1.2*R()]);
  /* vivíparo */
  var va=C.grupo(),mV=C.mate('#a5673f',.8,{transparent:true}),vC=C.malla('va_cuerpo',mV,va,{orden:5});M(va,[['va_oreja',C.mate('#8a5230',.8)],['va_cuerno',C.mate('#d9ccb0',.6)],['va_ubre',C.mate('#f0b3a5',.6)],['va_ojo',C.mate('#0b0b0b',.15)]]);
  var gU=C.grupo(-.06,.8,0,va),ut=C.malla('utero',C.vidrio('#ff9fb0',.22,.85),gU,{orden:4}),fe=C.malla('feto',C.mate('#e8b08a',.6),gU),pl=C.malla('placenta',C.mate('#b3354a',.6),gU),cr=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.29,.02,.02],[-.24,-.1,.13],[-.12,-.19,.17],[.0,-.19,.13],[.03,-.14,.05],[.03,-.08,0]].map(function(q){return new T.Vector3(q[0],q[1],q[2]);})),40,.013,10),C.mate('#e88a9a',.5));gU.add(cr);
  var te=C.grupo();M(te,[['te_cuerpo',C.mate('#c98a58',.8)],['te_ojo',C.mate('#0b0b0b',.15)]]);
  /* indirecto */
  var gM=C.grupo();C.malla('hoja',C.mate('#4f9e3a',.5,DS),gM);gM.position.set(-1.25,.1,0);gM.rotation.z=.1;var rm=C.malla('rama',C.mate('#7d6246',.85)),hm=C.malla('hoja',C.mate('#4f9e3a',.5,DS));hm.position.set(-.5,1.85,0);hm.rotation.set(0,.5,.25);hm.scale.setScalar(.5);
  var hg=C.malla('huevo',C.mate('#fff3c9',.4));var ma=C.grupo(),AL=[];C.malla('mar_cuerpo',C.mate('#2b1c12',.6),ma);[1,-1].forEach(function(s){var w=C.grupo(0,.03,0,ma),a=C.malla('mar_ala',C.mate('#e8741a',.55,DS),w),d=C.malla('mar_dibujo',C.mate('#ffd27a',.55,DS),w);a.scale.z=d.scale.z=s;AL.push(w);});
  var or=C.varios(26,C.pieza('anillo'),C.mate('#ffffff',.5)),c1=col('#8bc34a'),c2=col('#5f9a2c'),c3=col('#2b1c12'),cz=C.grupo(0,1.79,0),mZ=C.mate('#8bbf5a',.45,{transparent:true});C.malla('crisalida',mZ,cz);
  function ch(m,n,t,f,cl){C.chip(t,function(){return modo===m&&p===n?f():null;},cl);}
  ch('oviparo',0,'Pone el huevo afuera de su cuerpo|Huevo afuera',function(){return [.75,1.0,.2];},'l3-a');ch('oviparo',1,'Yema: es su alimento|Yema',function(){return [.75,.35,.3];},'l3-n');ch('oviparo',1,'Embrión',function(){return [-.75,.95,.2];},'l3-v');ch('oviparo',1,'Cáscara',function(){return [.65,1.2,0];});ch('oviparo',2,'Rompe la cáscara y nace|Nace',function(){return u>.3?[-.7,1.15,.2]:null;},'l3-v');
  ch('ovoviviparo',0,'Huevos dentro de la madre',function(){return [0,-.62,.2];},'l3-a');ch('ovoviviparo',1,'Se alimenta de la yema, no de la madre|Come de la yema',function(){return [0,-.42,.2];},'l3-n');ch('ovoviviparo',1,'Embrión',function(){return [-.5,.42,.2];},'l3-v');ch('ovoviviparo',2,'Los huevos se abren adentro y nacen vivas|Nacen vivas',function(){return [-.9,-.8,.2];},'l3-v');
  ch('viviparo',0,'Útero con el embrión|Útero',function(){return [-.1,.35,.4];},'l3-a');ch('viviparo',1,'Placenta: pasan alimento y oxígeno|Placenta',function(){return [-.75,1.2,.3];},'l3-r');ch('viviparo',1,'Cordón umbilical|Cordón',function(){return [-.45,.4,.3];});ch('viviparo',1,'Cría en formación|Cría',function(){return [.4,.42,.3];},'l3-v');ch('viviparo',2,'La cría nace formada|Nace formada',function(){return [-1.2,1.2,.2];},'l3-v');ch('viviparo',3,'Se alimenta de leche materna|Leche materna',function(){return [-.7,1.35,.5];},'l3-n');
  ch('directo',0,'Adulto',function(){return [-.75,1.3,0];});ch('directo',0,'Cría: ya se parece al adulto|Cría',function(){return [.75,.75,0];},'l3-v');ch('directo',1,'Crece y cambia de plumas, sin metamorfosis|Crece, sin metamorfosis',function(){return [.65,1.35,0];},'l3-v');
  ch('indirecto',0,'Huevo',function(){return u>.6?[.12,.35,.1]:null;},'l3-n');ch('indirecto',1,'Larva: la oruga come y crece|Larva',function(){return [.1,.25,.1];},'l3-a');ch('indirecto',2,'Pupa: la crisálida|Pupa',function(){return [.65,1.3,.1];},'l3-v');ch('indirecto',2,'Adentro cambia todo su cuerpo|Cambia adentro',function(){return u>.45?[-.75,1.0,.1]:null;},'l3-n');ch('indirecto',3,'Adulto: la mariposa|Adulto',function(){return u>.4?[.75,.75,.1]:null;},'l3-v');
  /* altura de la hoja en x */
  function yh(x){var X=(x+1.25)/2.6;return .1+.1*(x+1.25)+2.6*(.28*Math.sin(X*Math.PI*.55)-.18*X*X);}
  function aletea(t,qt,k){AL.forEach(function(w,i){w.rotation.x=(i?1:-1)*(k===undefined?.5+.55*(qt?0:Math.sin(t*9)):k);});}
  return {vista:V,leyenda:'<span>No está a escala</span>',poner:function(e){if(e.modo){if(e.modo!==modo)nu=0;modo=e.modo;}if(e.p!==undefined)p=e.p;if(e.u!==undefined)u=e.u;},
    marco:function(dt,t,qt){var q=qt||!nu?1:1-Math.pow(.02,dt),o=modo==='oviparo',vv=modo==='ovoviviparo',w=modo==='viviparo',d=modo==='directo',n=modo==='indirecto',i,a,b,k=0;nu=1;irA(V,Z[modo][Math.min(p,Z[modo].length-1)],q);
      suelo.visible=(o&&p!==1)||w||d;ga.visible=(o&&p===0)||d;ni.visible=o&&p===0;gH.visible=o&&p===1;gN.visible=o&&p===2;po.visible=(o&&p===2)||d;ti.visible=vv;va.visible=w;te.visible=w&&p>1;gM.visible=n&&p<2;rm.visible=hm.visible=n&&p>1;hg.visible=n&&p<2;ma.visible=n&&(p===0||p===3);cz.visible=n&&p>1;CR.forEach(function(c){c.visible=vv&&p===2;});
      if(o&&p===0){a=tr_(u,.15,.75);ga.position.set(mez(.5,-.72,a),mez(.1,0,a)+.03*Math.abs(Math.sin(a*12)),.0);ga.rotation.y=mez(Math.PI,0,tr_(u,.75,1));}
      if(o&&p===1){a=u;var yr=mez(.19,.07,a);ye.scale.setScalar(yr);ye.position.set(.02,mez(.36,.2,a),.02);em.scale.setScalar(mez(.22,1.15,a)*(1+.02*Math.sin(t*5)));em.position.set(mez(.0,-.03,a),mez(.56,.47,a),mez(.14,.05,a));}
      if(o&&p===2){a=tr_(u,.25,.55);b=tr_(u,.4,.95);gN.position.x=0;gN.rotation.z=u<.28?.07*Math.sin(t*16):0;cB.position.set(.75*a,.25*Math.sin(a*Math.PI)-.32*a,.35*a);cB.rotation.z=-2.4*a;po.scale.setScalar(mez(.62,.95,b));po.position.set(0,mez(.0,.12,b),0);po.rotation.y=-.6;po.visible=u>.26;po.mc.color.copy(col('#ffd84a'));}
      if(d){ga.position.set(-.7,0,0);ga.rotation.y=.5;po.position.set(.65,0,.1);po.rotation.y=Math.PI-.6;a=p?u:0;b=.7*tr_(a,.2,.5);po.mc.color.copy(col('#ffd84a')).lerp(col('#b5562c'),b);po.ma.color.copy(col('#f2c02a')).lerp(col('#8f3f1e'),b);po.scale.setScalar(mez(.5,.8,tr_(a,0,.5)));if(a>.5){po.visible=false;g2.visible=true;g2.scale.setScalar(mez(.55,1,tr_(a,.5,1)));}else g2.visible=false;}else g2.visible=false;
      if(vv){ti.rotation.z=.02*Math.sin(t);ti.position.y=.03*Math.sin(t*1.1);HU.forEach(function(h,i){var k=p===0?tr_(u,.05+i*.12,.35+i*.12):p===1?1:1-tr_(u,.05+i*.14,.25+i*.14);h.g.scale.setScalar(Math.max(.001,k));a=p===0?0:p===1?u:1;h.y.scale.setScalar(mez(.085,.03,a));h.y.position.set(.0,mez(0,-.055,a),0);h.b.scale.setScalar(mez(.08,.42,a));h.v.visible=true;});
        CR.forEach(function(c,i){a=tr_(u,.12+i*.18,.7+i*.15);c.visible=p===2&&a>.01;c.position.set(mez(-.45,-1.0-.42*i,a),mez(-.12,-.5-.2*(i%2),a)+.02*Math.sin(t*2+i),mez(0,.35-.3*i,a));c.rotation.y=Math.PI+.25*Math.sin(t*5+i);c.scale.setScalar(.24*mez(.5,1,a));});}
      for(i=0;i<22;i++){var B=BU[i];bu.at(i,B[0],-1+((B[1]+t*.06)%1)*2.2,B[2],vv?.5+B[1]:0);}bu.listo();
      if(w){a=p<2?1:0;mV.opacity=mez(mV.opacity,a?.3:1,q);mV.depthWrite=mV.opacity>.9;vC.castShadow=true;gU.visible=p<2;a=p===0?.25*u:mez(.25,1,u);var ur=mez(.16,.29,a);ut.scale.set(ur*1.25,ur,ur*.92);fe.scale.setScalar(mez(.16,.82,a));fe.position.set(.05*a+.02,-.02+.02*Math.sin(t*1.5)*a,0);pl.position.set(-ur*1.05,.02,0);pl.scale.setScalar(ur*2.6);cr.scale.setScalar(ur/.29);
        va.position.x=p===2?.55:0;if(p===2){a=tr_(u,.25,.95);te.visible=u>.06;te.position.set(mez(-.72,-1.25,a),0,mez(.0,.4,a));te.rotation.y=Math.PI*(1-a)+.25*a;te.rotation.z=0;te.scale.setScalar(.9*tr_(u,.04,.2)+.001);}else if(p===3){te.position.set(-.63,0,.62);te.rotation.set(0,.95,-.16);te.scale.setScalar(.9);}}
      if(n){hg.position.set(.12,yh(.12)-.01,.0);hg.scale.setScalar(p===0?.16*tr_(u,.42,.6):Math.max(.001,.16*(1-tr_(u,.05,.2))));
        if(p===0){a=u<.4?tr_(u,0,.38):1;b=tr_(u,.65,1);ma.position.set(mez(mez(1.6,-.1,a),-1.4,b),mez(mez(1.7,yh(-.1)+.1,a),1.7,b)+.03*Math.sin(t*3),mez(.4,0,a));ma.rotation.set(0,Math.PI*b*.0+Math.PI-.6*(1-a),.25*a*(1-b));ma.scale.setScalar(1);AL.forEach(function(w){w.scale.setScalar(1);});aletea(t,qt,a>.98&&b<.02?1.15:undefined);}
        if(p===1){var cr2=tr_(u,.12,1),N=Math.round(mez(5,12,cr2)),s=mez(.045,.105,cr2),x0=mez(.0,.75,cr2);for(i=0;i<N;i++){a=x0-i*s*1.25;var yy=yh(a)+s*.85+Math.abs(Math.sin(t*3-i*.7))*s*.35;or.set(k++,[a,yy,0],null,[s*(i?1:1.05),s*(i?1:1.05),s*(i?1:1.05)],i?(i%2?c1:c2):c3);}}
        if(p>1){cz.rotation.z=.05*Math.sin(t*2)*(p===2?1:.3);a=p===2?tr_(u,0,.35):1;cz.scale.setScalar(Math.max(.05,a)*1.15);mZ.color.copy(col('#8bbf5a')).lerp(col('#7a5a34'),p===3?1:tr_(u,.6,1)*.6);mZ.opacity=p===3?.55:1;}
        if(p===3){a=tr_(u,.05,.35);b=tr_(u,.5,1);ma.position.set(mez(0,.75,b),mez(1.05,1.35,b)+.04*Math.sin(t*3)*b,mez(.12,.45,b));ma.rotation.set(0,mez(.2,-.6,b),mez(1.45,.35,b));ma.scale.setScalar(1.15);AL.forEach(function(w){w.scale.setScalar(mez(.3,1,a));});aletea(t,qt,b<.02?mez(1.45,.7,tr_(u,.3,.5)):undefined);}}
      or.fin(k);if(lm!==modo){lm=modo;C.ley([0],'No está a escala'+(w?'. Placenta simplificada':''));}
    }};
};


function estilos(){if(document.getElementById('l3-css'))return;var s=document.createElement('style');s.id='l3-css';s.textContent=
 '.l3{position:relative;width:100%;height:min(60vh,440px);min-height:320px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;background:radial-gradient(circle at 50% 40%,#2c7a66 0,#164a3f 50%,#0a2a26 100%)}.l3[hidden]{display:none}'+
 '.l3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.l3-cv:active{cursor:grabbing}.l3-cv:focus-visible{outline:3px solid #fff;outline-offset:-5px}'+
 '.l3-capa{position:absolute;inset:0;pointer-events:none;overflow:hidden}.l3-chip{position:absolute;left:0;top:0;display:none;width:max-content;max-width:170px;text-align:center;line-height:1.2;font:700 12px Outfit,system-ui,sans-serif;padding:3px 8px;border-radius:8px;background:#e8fff6;color:#0f172a;border:1.5px solid #0f172a}'+
 '.l3-chip small{font-weight:600;font-size:11px}.l3-chip.l3-a{background:#ffd58a}.l3-chip.l3-n{background:#fff3c4}.l3-chip.l3-v{background:#b9f3c4}.l3-chip.l3-r{background:#ffc2c2}'+
 '.l3-barra{position:absolute;right:8px;bottom:8px;display:flex;gap:5px}.l3-barra button{min-height:44px;min-width:44px;padding:2px 9px;font:700 12px Outfit,system-ui,sans-serif;background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8;border-radius:9px;cursor:pointer}.l3-barra button:focus-visible{outline:3px solid #fff}'+
 '.l3-ley{position:absolute;left:6px;top:6px;max-width:calc(100% - 28px);padding:2px 8px;border-radius:8px;background:rgba(9,38,30,.74);display:flex;flex-wrap:wrap;gap:1px 12px;font:600 11.5px Outfit,system-ui,sans-serif;color:#e3f6ee;pointer-events:none}.l3-ley i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
 '.en-pantalla .l3{height:calc(100dvh - 120px);min-height:0}@media(orientation:portrait){.en-pantalla .l3{height:56dvh}}'+
 '@media(max-width:520px){.l3{height:min(56vh,360px)}.l3-chip{font-size:11px;max-width:128px;padding:2px 6px}}'+
 '@media(max-height:560px){.l3-chip small{display:none}}';document.head.appendChild(s);}
window.LAB3D={montar:montar};
})();
