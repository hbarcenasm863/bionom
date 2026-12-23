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
    /* nube de esferitas: at(i,x,y,z,tamaño) */
    nube:function(n,c,r,o){o=o||{};var m=new T.InstancedMesh(o.geo||new T.SphereGeometry(1,12,8),o.mat||new T.MeshStandardMaterial({color:col(c),roughness:.35,emissive:col(c),emissiveIntensity:o.luz===undefined?.35:o.luz,transparent:!!o.op,opacity:o.op||1,depthWrite:!o.op}),n);
      var M=new T.Matrix4(),P=new T.Vector3(),Q=new T.Quaternion(),E=new T.Vector3(),eu=new T.Euler();m.frustumCulled=false;m.renderOrder=o.orden||0;(o.padre||scene).add(m);
      return {m:m,n:n,at:function(i,x,y,z,k,rx,ry,rz){k=(k===undefined?1:k)*r;P.set(x,y,z);E.set(k,k,k);if(rx!==undefined)Q.setFromEuler(eu.set(rx,ry||0,rz||0));else Q.set(0,0,0,1);m.setMatrixAt(i,M.compose(P,Q,E));},listo:function(){m.instanceMatrix.needsUpdate=true;}};},
    llama:function(pos,padre,k){var g=C.grupo(pos[0],pos[1],pos[2],padre);k=k||1;g.scale.setScalar(k);var a=C.malla('llama',C.brillo('#ff8a1e',{opacity:.75}),g,{orden:6}),b=C.malla('llama',C.brillo('#5db7ff',{opacity:.7}),g,{orden:7});b.scale.set(.55,.42,.55);
      var L=new T.PointLight(0xffa24d,1.1,3.2,2);L.position.y=.35;g.add(L);var f=1;
      return {g:g,pon:function(v){f=v;},marco:function(t){g.visible=f>.03;var n=.5+.3*Math.sin(t*11)+.2*Math.sin(t*23+1);a.morphTargetInfluences[0]=n;a.scale.set(f,f*(1+.06*n),f);b.scale.set(.55*f,.42*f,.55*f);L.intensity=1.1*f*(.85+.2*n);}};},
    chip:function(tx,donde,cl){var e=document.createElement('span');e.className='l3-chip '+(cl||'');e.innerHTML=tx;capa.appendChild(e);var c={e:e,donde:donde,tx:tx,texto:function(t){if(t!==c.tx){c.tx=t;e.innerHTML=t;c.w=0;}}};C.chips.push(c);return c;}
  };
  var S=ESC[nombre](C),V=S.vista,vista={th:V.th,ph:V.ph,z:1},auto=!V.fija,pausa=false,visible=true,tt=0,ult=0;
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;C.quieto=quieto;
  var l=null;if(S.leyenda){l=document.createElement('div');l.className='l3-ley';l.innerHTML=S.leyenda;cont.appendChild(l);}
  if(!quieto&&!V.fija){var bp=boton('⏸ Pausar',function(){pausa=!pausa;bp.textContent=pausa?'▶ Seguir':'⏸ Pausar';});}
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

  var W=0,H=0,techo=26;
  function tamano(){var w=cont.clientWidth,h=cont.clientHeight;if(!w||!h)return false;if(w!==W||h!==H){W=w;H=h;rend.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rend.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();C.chips.forEach(function(c){c.w=0;});if(l)techo=l.offsetHeight+11;}return true;}
  function camara(t){var f=Math.tan(cam.fov*Math.PI/360),R=Math.max(V.alto/2/f,V.ancho/2/f/cam.aspect)*vista.z+.6,th=vista.th+(auto&&!quieto&&!pausa?.16*Math.sin(tt*.35):0),s=Math.sin(vista.ph);
    var y=V.y;cam.position.set((V.x||0)+R*s*Math.sin(th),y+R*Math.cos(vista.ph),R*s*Math.cos(th));cam.lookAt(V.x||0,y,0);cam.updateMatrixWorld();}
  var p3=new T.Vector3();
  function rotulos(){var L=[];
    C.chips.forEach(function(c){var p=c.donde();if(!p){if(c.v!==0){c.e.style.display='none';c.v=0;}return;}
      if(c.v!==1){c.e.style.display='block';c.v=1;}if(!c.w){c.w=c.e.offsetWidth;c.h=c.e.offsetHeight;}
      p3.set(p[0],p[1],p[2]).project(cam);c.x=lim((p3.x*.5+.5)*W,c.w/2+4,W-c.w/2-4);c.y=lim((.5-p3.y*.5)*H,c.h/2+(S.leyenda?techo:4),H-c.h/2-52);L.push(c);});
    L.sort(function(a,b){return a.y-b.y;});
    for(var v=0;v<3;v++)for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){var a=L[i],b=L[j],sx=(a.w+b.w)/2+3-Math.abs(a.x-b.x),sy=(a.h+b.h)/2+3-(b.y-a.y);if(sx>0&&sy>0&&b.y>=a.y){var top=a.y-sy/2<a.h/2+4;if(!top)a.y-=sy/2;b.y+=top?sy:sy/2;}}
    L.forEach(function(c){c.y=Math.min(c.y,H-c.h/2-58);c.e.style.transform='translate('+(c.x-c.w/2).toFixed(1)+'px,'+(c.y-c.h/2).toFixed(1)+'px)';});}
  function marco(ts){
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!cont.isConnected||!tamano())return;
    var dt=Math.min(.05,(ts-ult)/1000||.016);ult=ts;if(pausa)dt=0;tt+=quieto?0:dt;
    S.marco(quieto?.05:dt,tt,quieto);camara(tt);rotulos();rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(x){visible=x[x.length-1].isIntersecting;}).observe(cont);
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();});
  if(op.estado)S.poner(op.estado);
  requestAnimationFrame(marco);
  return {poner:function(e){S.poner(e);if(pausa)S.marco(1,tt,true);},el:cont,escena:S};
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

function estilos(){if(document.getElementById('l3-css'))return;var s=document.createElement('style');s.id='l3-css';s.textContent=
 '.l3{position:relative;width:100%;height:min(60vh,440px);min-height:320px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;background:radial-gradient(circle at 50% 40%,#2c7a66 0,#164a3f 50%,#0a2a26 100%)}.l3[hidden]{display:none}'+
 '.l3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.l3-cv:active{cursor:grabbing}.l3-cv:focus-visible{outline:3px solid #fff;outline-offset:-5px}'+
 '.l3-capa{position:absolute;inset:0;pointer-events:none;overflow:hidden}.l3-chip{position:absolute;left:0;top:0;display:none;width:max-content;max-width:170px;text-align:center;line-height:1.2;font:700 12px Outfit,system-ui,sans-serif;padding:3px 8px;border-radius:8px;background:#e8fff6;color:#0f172a;border:1.5px solid #0f172a}'+
 '.l3-chip small{font-weight:600;font-size:11px}.l3-chip.l3-a{background:#ffd58a}.l3-chip.l3-n{background:#fff3c4}.l3-chip.l3-v{background:#b9f3c4}.l3-chip.l3-r{background:#ffc2c2}'+
 '.l3-barra{position:absolute;right:8px;bottom:8px;display:flex;gap:5px}.l3-barra button{min-height:44px;min-width:44px;padding:2px 9px;font:700 12px Outfit,system-ui,sans-serif;background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8;border-radius:9px;cursor:pointer}.l3-barra button:focus-visible{outline:3px solid #fff}'+
 '.l3-ley{position:absolute;left:10px;top:8px;right:10px;display:flex;flex-wrap:wrap;gap:1px 12px;font:600 11.5px Outfit,system-ui,sans-serif;color:#e3f6ee;pointer-events:none}.l3-ley i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
 '.en-pantalla .l3{height:calc(100dvh - 120px);min-height:0}@media(orientation:portrait){.en-pantalla .l3{height:56dvh}}'+
 '@media(max-width:520px){.l3{height:min(56vh,360px)}.l3-chip{font-size:11px;max-width:128px;padding:2px 6px}}'+
 '@media(max-height:560px){.l3-chip small{display:none}}';document.head.appendChild(s);}
window.LAB3D={montar:montar};
})();
