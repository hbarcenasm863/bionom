/* BioNom · Mitosis y meiosis como película 3D, fase por fase.
   Requiere three.min.js (r149) y division3d-datos.js (generado por herramientas/blender/division.py, hecho en Blender).
   Uso:  DIV3D.montar(elemento, 'mitosis' | 'meiosis')   (el propio módulo arma lienzo, controles, fases y texto)
   La película se define por «poses»: cada fase tiene la pose final de todos los objetos (cromátidas, células, núcleos,
   centrosomas, anillo) y la animación mezcla la pose anterior con la siguiente (rotaciones con slerp, formas con las
   claves de Blender: «hilo» para condensar/desenrollar la cromatina y «partida» para estrangular la célula).
   Dibujo esquemático: no está a escala real. */
(function(){
var T=window.THREE,D=window.DIV3D_DATOS;
if(!T||!D){window.DIV3D=null;return;}
var V3=T.Vector3,Q=T.Quaternion;

/* ── geometrías desde Blender (Float32 en base64) ── */
function f32(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Float32Array(u.buffer);}
function u16(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Uint16Array(u.buffer);}
function geo(d,clave){
  var g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(f32(d.p),3));g.setIndex(new T.BufferAttribute(u16(d.i),1));
  if(clave){g.morphAttributes.position=[new T.BufferAttribute(f32(d['m_'+clave]),3)];}
  if(d.g)d.g.forEach(function(x){g.addGroup(x[0],x[1],x[2]);});
  g.computeVertexNormals();return g;
}
var G={};
function geos(){
  if(G.ok)return;G.ok=1;
  G.cromL=geo(D.cromL,'hilo');G.cromS=geo(D.cromS,'hilo');G.celula=geo(D.celula,'partida');G.nucleo=geo(D.nucleo);G.anillo=geo(D.anillo);
  G.cen=D.centriolo.map(function(d){return geo(d);});
  G.fib=new T.CylinderGeometry(0.03,0.03,1,6);G.esf=new T.SphereGeometry(1,16,12);
}

/* ── utilidades de poses ── */
function qE(x,y,z){return new Q().setFromEuler(new T.Euler(x,y,z,'XYZ'));}
function qa(q){return [q.x,q.y,q.z,q.w];}
function qz(a){return qE(0,0,a);}
var ROJO='#e5484d',AZUL='#3e8ed0',COLS=[ROJO,AZUL,ROJO,AZUL],LARGO=[1,1,0,0],LETRAS=['A','a','B','b'];
var PAR=[0,1,6,7,0,0,0,0]; // (no se usa; solo para claridad)
function nuevo(){
  var P={cel:{c0:{p:[0,0,0],s:[3.4,2.5,2.5],r:0,m:0,o:1},cA:{p:[-2.21,0,0],s:[2.21,2,2],r:0,m:0,o:0},cB:{p:[2.21,0,0],s:[2.21,2,2],r:0,m:0,o:0}},
    nuc:[],cen:[],cro:[],ani:[],qui:[],ku:0,as:0};
  for(var i=0;i<4;i++){P.nuc.push({p:[0,0,0],s:[1,1,1],o:0});P.cen.push({p:[0,0,0],v:0});}
  for(i=0;i<8;i++)P.cro.push({p:[0,0,0],q:[0,0,0,1],a:0,sep:0,h:1,v:1,sw:0});
  for(i=0;i<3;i++)P.ani.push({p:[0,0,0],s:[1,0.05,0.05],r:0,o:0});
  for(i=0;i<2;i++)P.qui.push({p:[0,0,0],v:0});
  return P;
}
function clon(o){return JSON.parse(JSON.stringify(o));}
function mezcla(a,b,e,k){
  if(typeof a==='number')return a+(b-a)*e;
  if(Array.isArray(a)){
    if(k==='q'){var q=new Q(a[0],a[1],a[2],a[3]).slerp(new Q(b[0],b[1],b[2],b[3]),e);return [q.x,q.y,q.z,q.w];}
    return a.map(function(x,i){return mezcla(x,b[i],e);});
  }
  if(a&&typeof a==='object'){var r={};for(var n in a)r[n]=mezcla(a[n],b[n],e,n);return r;}
  return b;
}
function suave(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function rot(v,q){return new V3(v[0],v[1],v[2]).applyQuaternion(new Q(q[0],q[1],q[2],q[3]));}

/* Posiciones de partida (dentro del núcleo) y de la profase */
var INT_P=[[-0.7,0.5,0.3],[0.6,0.6,-0.3],[-0.5,-0.6,-0.4],[0.7,-0.5,0.4]];
var INT_Q=[qa(qE(.3,.5,.2)),qa(qE(1.2,.1,.9)),qa(qE(.7,1.1,.3)),qa(qE(2.1,.4,1.4))];
var PRO_P=[[-0.8,0.7,0.5],[0.8,0.6,-0.5],[-0.7,-0.8,-0.6],[0.9,-0.8,0.5]];
var PRO_Q=[qa(qE(.7,.3,.5)),qa(qE(-.4,.8,1)),qa(qE(1,-.5,.2)),qa(qE(.2,.9,-.6))];
var A_RAD=[20,110,200,290].map(function(g){return g*Math.PI/180;});

function interfase(P){
  P.nuc[0]={p:[0,0,0],s:[1.9,1.9,1.9],o:.32};
  P.cen[0]={p:[-2.2,0.6,0.5],v:1};P.cen[1]={p:[-2.2,0.95,0.7],v:1};
  for(var i=0;i<4;i++)for(var j=0;j<2;j++)P.cro[i*2+j]={p:INT_P[i].slice(),q:INT_Q[i].slice(),a:0,sep:0.05,h:1,v:1,sw:0};
}
function inicial(){var P=nuevo();interfase(P);for(var i=0;i<4;i++)P.cro[i*2+1].v=0;return P;}
function profase(P){
  P.nuc[0].o=.1;P.cen[0]={p:[-3.0,0,0],v:1};P.cen[1]={p:[3.0,0,0],v:1};P.as=1;
  for(var i=0;i<4;i++)for(var j=0;j<2;j++)P.cro[i*2+j]={p:PRO_P[i].slice(),q:PRO_Q[i].slice(),a:0.2,sep:0.03,h:0,v:1,sw:0};
}

/* ═══════════════ MITOSIS ═══════════════ */
function mitosis(){
  var ini=inicial(),F=[],P=clon(ini);
  interfase(P);
  F.push({n:'Interfase',t:'La célula crece, trabaja y, en la etapa S, <b>copia todo su ADN</b>: cada cromosoma pasa a tener dos copias idénticas. La cromatina está desenrollada, como hilos, dentro del núcleo. Es la fase más larga (cerca del 90 % del ciclo).',P:clon(P),att:null});
  P=clon(P);profase(P);
  F.push({n:'Profase',t:'El ADN se enrolla y los <b>cromosomas</b> se hacen visibles, cada uno con sus dos <b>cromátidas hermanas</b> unidas por el centrómero (forma de X). Los centrosomas se van a polos opuestos y la envoltura del núcleo se deshace.',P:clon(P),att:null});
  P=clon(P);P.nuc[0].o=0;P.ku=1;P.as=.35;
  var att=[];
  for(var i=0;i<4;i++){for(var j=0;j<2;j++){P.cro[i*2+j]={p:[0,1.2*Math.cos(A_RAD[i]),1.2*Math.sin(A_RAD[i])],q:qa(qE(A_RAD[i],0,0)),a:0.2,sep:0.07,h:0,v:1,sw:0};att[i*2+j]=j;}}
  F.push({n:'Metafase',t:'Los cromosomas se alinean en el <b>centro</b> de la célula (placa ecuatorial). Cada cromátida hermana está sujeta por fibras del huso a un polo distinto.',P:clon(P),att:att});
  P=clon(P);P.cel.c0.s=[3.8,2.5,2.5];P.cen[0].p=[-3.4,0,0];P.cen[1].p=[3.4,0,0];
  for(i=0;i<4;i++)for(j=0;j<2;j++){var c=P.cro[i*2+j];c.p=[j?2.1:-2.1,0.8*c.p[1],0.8*c.p[2]];c.a=0;c.sep=0;}
  F.push({n:'Anafase',t:'Las fibras se acortan y <b>separan las cromátidas hermanas</b>: cada copia viaja a un polo. La célula se alarga.',P:clon(P),att:att});
  P=clon(P);P.cel.c0.s=[4.42,2.5,2.5];P.cel.c0.m=.55;P.ku=0;P.as=.3;P.cen[0].p=[-3.9,0,0];P.cen[1].p=[3.9,0,0];
  var TY=[[0.5,0.35],[-0.4,0.5],[-0.5,-0.3],[0.4,-0.5]];
  for(i=0;i<4;i++)for(j=0;j<2;j++)P.cro[i*2+j]={p:[j?2.3:-2.3,TY[i][0],TY[i][1]],q:INT_Q[i].slice(),a:0,sep:0,h:.55,v:1,sw:0};
  P.nuc[0]={p:[-2.3,0,0],s:[1.25,1.25,1.25],o:.35};P.nuc[1]={p:[2.3,0,0],s:[1.25,1.25,1.25],o:.35};
  P.ani[0]={p:[0,0,0],s:[1,(1-.55)*2.5+.08,(1-.55)*2.5+.08],r:0,o:1};
  F.push({n:'Telofase',t:'Llega un juego completo de cromosomas a cada polo. Se forman <b>dos núcleos</b> nuevos y los cromosomas empiezan a desenrollarse. Un anillo de proteínas comienza a apretar la célula por el centro.',P:clon(P),att:att});
  P=clon(P);P.cel.c0.m=1;P.ku=0;P.as=0;P.cen[0].p=[-3.2,0,0];P.cen[1].p=[3.2,0,0];
  for(i=0;i<8;i++)P.cro[i].h=1;
  P.nuc[0].o=.5;P.nuc[1].o=.5;P.ani[0]={p:[0,0,0],s:[1,.06,.06],r:0,o:0};
  F.push({n:'Citocinesis',t:'El citoplasma se divide en dos (en las células animales, por un surco que se cierra como un cinturón). Resultado: <b>dos células hijas idénticas</b> a la madre, con el mismo número de cromosomas (4 aquí; 46 en ti).',P:clon(P),att:att});
  return {ini:ini,F:F,leyenda:'Esta célula tiene 4 cromosomas: dos largos y dos cortos (en ti son 46). Rojo y azul: de la madre y del padre.',letras:false,ori:false};
}

/* ═══════════════ MEIOSIS ═══════════════ */
function meiosis(ori){
  var ini=inicial(),F=[],P=clon(ini),i,j,lado=[],att;
  // lado[i]: -1 si el cromosoma i va al polo izquierdo en la anafase I
  lado[0]=ori[0]>0?-1:1;lado[1]=-lado[0];lado[2]=ori[1]>0?-1:1;lado[3]=-lado[2];
  interfase(P);
  F.push({n:'Interfase',t:'Como en la mitosis, la célula <b>copia su ADN</b> antes de empezar. Esta célula tiene 2 parejas de cromosomas homólogos (rojo: de la madre; azul: del padre). Las letras A, a, B y b son versiones de un gen (alelos).',P:clon(P),att:null});
  var PC=[[-0.3,0.8,0.2],[0.4,-0.8,-0.2]],PQ=[qE(.5,.4,.3),qE(1.3,.2,.8)];
  function pares(P,d,sw){
    for(var p=0;p<2;p++){var q=PQ[p],lx=new V3(1,0,0).applyQuaternion(q);
      for(var k=0;k<2;k++){var ci=p*2+k,s=k?1:-1;
        for(var jj=0;jj<2;jj++)P.cro[ci*2+jj]={p:[PC[p][0]+s*d*lx.x,PC[p][1]+s*d*lx.y,PC[p][2]+s*d*lx.z],q:qa(q),a:0.2,sep:0.03,h:0,v:1,sw:sw};}}
  }
  P=clon(P);P.nuc[0].o=.1;P.cen[0]={p:[-3.0,0,0],v:1};P.cen[1]={p:[3.0,0,0],v:1};P.as=1;pares(P,0.3,0);
  F.push({n:'Profase I: se juntan las parejas',t:'Los cromosomas se condensan y cada uno busca a su <b>pareja homóloga</b> (el rojo con el azul del mismo tamaño). Se aparean y forman una <b>tétrada</b>: cuatro cromátidas juntas.',P:clon(P),att:null});
  P=clon(P);pares(P,0.24,1);
  for(var p=0;p<2;p++){var q=PQ[p],Lr=p?1.0:1.45,off=new V3(0,0.2*Lr,0).applyQuaternion(q);P.qui[p]={p:[PC[p][0]+off.x,PC[p][1]+off.y,PC[p][2]+off.z],v:1};}
  F.push({n:'Entrecruzamiento',t:'Las cromátidas de los dos homólogos se cruzan y <b>intercambian trozos</b> (puntos naranjas). Fíjate en los extremos: ahora cada cromátida mezcla segmentos del padre y de la madre. Por eso los gametos no son idénticos.',P:clon(P),att:null});
  P=clon(P);P.nuc[0].o=0;P.ku=1;P.as=.35;P.qui[0].v=0;P.qui[1].v=0;att=[];
  for(i=0;i<4;i++){var py=i<2?0.95:-0.95;
    for(j=0;j<2;j++){P.cro[i*2+j]={p:[lado[i]*0.42,py,0],q:qa(qE(Math.PI/2,0,0)),a:0.2,sep:0.05,h:0,v:1,sw:1};att[i*2+j]=lado[i]<0?0:1;}}
  F.push({n:'Metafase I',t:'Las parejas se alinean en el <b>centro</b>, pero esta vez <b>por parejas</b>, no una por una. Cada homólogo mira a un polo, y cuál mira a cuál es <b>al azar</b> (toca «Otra orientación»). Las fibras se unen a las dos cromátidas hermanas del mismo lado.',P:clon(P),att:att});
  P=clon(P);P.cel.c0.s=[3.8,2.5,2.5];P.cen[0].p=[-3.4,0,0];P.cen[1].p=[3.4,0,0];
  for(i=0;i<4;i++)for(j=0;j<2;j++){var c=P.cro[i*2+j];c.p=[lado[i]*2.1,c.p[1]*.9,0];}
  F.push({n:'Anafase I',t:'Se separan los <b>homólogos</b>: cada cromosoma (todavía con sus dos cromátidas hermanas) viaja a un polo. Aquí se reparte «uno de cada pareja»: de 2n a n.',P:clon(P),att:att});
  P=clon(P);P.cel.c0.s=[4.42,2.5,2.5];P.cel.c0.m=1;P.ku=0;P.as=.3;P.cen[0].p=[-3.9,0,0];P.cen[1].p=[3.9,0,0];
  for(i=0;i<4;i++)for(j=0;j<2;j++){c=P.cro[i*2+j];c.p=[lado[i]*2.25,(i<2?0.55:-0.55)*.9+(j?0.12:-0.12)*0,(i%2?0.45:-0.45)];}
  P.nuc[0]={p:[-2.25,0,0],s:[1.25,1.25,1.25],o:.2};P.nuc[1]={p:[2.25,0,0],s:[1.25,1.25,1.25],o:.2};
  P.ani[0]={p:[0,0,0],s:[1,.06,.06],r:0,o:0};
  var a0=clon(P.ani[0]);
  F.push({n:'Telofase I y citocinesis I',t:'La célula se parte en <b>dos células hijas</b>. Cada una tiene la mitad de los cromosomas (2 en lugar de 4), pero <b>cada cromosoma aún está formado por dos cromátidas</b>.',P:clon(P),att:att});
  // Meiosis II: cada hija gira 90° y se prepara a dividirse de nuevo
  P=clon(P);P.cel.c0.o=0;P.cel.cA.o=1;P.cel.cB.o=1;P.cel.cA.r=Math.PI/2;P.cel.cB.r=Math.PI/2;P.cel.cA.s=[2.1,2,2];P.cel.cB.s=[2.1,2,2];
  P.ku=1;P.as=.3;att=[];P.nuc[0].o=0;P.nuc[1].o=0;
  var cx=[-2.21,2.21];P.cen[0]={p:[cx[0],2.0,0],v:1};P.cen[1]={p:[cx[1],2.0,0],v:1};P.cen[2]={p:[cx[0],-2.0,0],v:1};P.cen[3]={p:[cx[1],-2.0,0],v:1};
  for(i=0;i<4;i++){var lc=lado[i]<0?0:1,zz=i<2?0.8:-0.8;
    for(j=0;j<2;j++){P.cro[i*2+j]={p:[cx[lc],0,zz],q:qa(qE(0,0,Math.PI/2)),a:0.2,sep:0.06,h:0,v:1,sw:1};att[i*2+j]=j?lc:(2+lc);}}
  F.push({n:'Profase II y metafase II',t:'<b>No se copia el ADN otra vez.</b> En cada célula hija los cromosomas se alinean en el centro (el huso queda girado 90° respecto al primero) y las fibras se unen a las dos cromátidas hermanas, una a cada lado.',P:clon(P),att:att});
  P=clon(P);P.cel.cA.s=[2.5,2,2];P.cel.cB.s=[2.5,2,2];P.cen[0].p[1]=2.3;P.cen[1].p[1]=2.3;P.cen[2].p[1]=-2.3;P.cen[3].p[1]=-2.3;
  for(i=0;i<4;i++)for(j=0;j<2;j++){c=P.cro[i*2+j];c.p=[c.p[0],j?1.3:-1.3,c.p[2]*.9];c.a=0;c.sep=0;}
  F.push({n:'Anafase II',t:'Ahora sí se separan las <b>cromátidas hermanas</b> y cada una viaja a un polo de su célula. A partir de aquí cada copia se llama cromosoma.',P:clon(P),att:att});
  P=clon(P);P.cel.cA.s=[2.75,2,2];P.cel.cB.s=[2.75,2,2];P.cel.cA.m=1;P.cel.cB.m=1;P.ku=0;P.as=0;
  var cs=[-2.21,2.21];
  for(i=0;i<4;i++)for(j=0;j<2;j++){c=P.cro[i*2+j];var lc2=lado[i]<0?0:1;c.p=[cs[lc2],j?1.375:-1.375,(i<2?0.4:-0.4)];c.h=1;}
  P.nuc[0]={p:[cs[0],-1.375,0],s:[.85,.85,.85],o:.4};P.nuc[1]={p:[cs[0],1.375,0],s:[.85,.85,.85],o:.4};P.nuc[2]={p:[cs[1],-1.375,0],s:[.85,.85,.85],o:.4};P.nuc[3]={p:[cs[1],1.375,0],s:[.85,.85,.85],o:.4};
  P.cen[0].p=[cs[0],1.9,0];P.cen[2].p=[cs[0],-1.9,0];P.cen[1].p=[cs[1],1.9,0];P.cen[3].p=[cs[1],-1.9,0];
  P.ani[1]={p:[cs[0],0,0],s:[1,.06,.06],r:Math.PI/2,o:0};P.ani[2]={p:[cs[1],0,0],s:[1,.06,.06],r:Math.PI/2,o:0};
  F.push({n:'Telofase II y citocinesis II',t:'Cada célula se divide otra vez. Resultado final: <b>cuatro células con la mitad de los cromosomas</b> (n), todas <b>distintas</b> entre sí por el entrecruzamiento y por la orientación al azar. Serán gametos (óvulos o espermatozoides).',P:clon(P),att:att});
  // anillos de la citocinesis: aparecen durante la telofase I y la II (la pose previa los deja en 0)
  F[4].P.ani[0].o=1;F[4].P.ani[0].s=[1,2.2,2.2];
  F[7].P.ani[1]={p:[cs[0],0,0],s:[1,1.7,1.7],r:Math.PI/2,o:1};F[7].P.ani[2]={p:[cs[1],0,0],s:[1,1.7,1.7],r:Math.PI/2,o:1};
  return {ini:ini,F:F,leyenda:'Esta célula tiene 4 cromosomas: 2 parejas de homólogos (rojo: de la madre; azul: del padre). Las letras son alelos.',letras:true,ori:true};
}

/* ═══════════════ el visor ═══════════════ */
function montar(cont,tipo){
  geos();
  var ori=[Math.random()<.5?1:-1,Math.random()<.5?1:-1],peli=tipo==='meiosis'?meiosis(ori):mitosis();
  var dur=tipo==='meiosis'?5.6:5.4,tr=.6;      // segundos por fase y parte de la fase que dura el movimiento
  var estado={t:0,play:false,vel:1,auto:false,fin:false};
  cont.classList.add('d3');
  cont.innerHTML='<div class="d3-lienzo"><canvas class="d3-cv" tabindex="0" aria-label="Película 3D: arrastra para girar, pellizca o usa los botones para acercar"></canvas><div class="d3-fase" aria-live="polite"></div><div class="d3-herr"></div></div>'+
   '<div class="d3-ctrl"><button type="button" class="d3-b d3-ant" aria-label="Fase anterior">⏮</button><button type="button" class="d3-b d3-pl d3-on" aria-label="Reproducir">▶ Ver película</button><button type="button" class="d3-b d3-sig" aria-label="Fase siguiente">⏭</button><input type="range" class="d3-sl" min="0" max="1000" value="0" aria-label="Avance de la película"><button type="button" class="d3-b d3-vel" aria-label="Velocidad">1×</button></div>'+
   '<div class="d3-chips"></div><div class="d3-txt" aria-live="polite"></div><p class="d3-ley"></p>';
  var cv=cont.querySelector('canvas'),lienzo=cont.querySelector('.d3-lienzo'),faseEl=cont.querySelector('.d3-fase'),herr=cont.querySelector('.d3-herr'),
      bPl=cont.querySelector('.d3-pl'),sl=cont.querySelector('.d3-sl'),chips=cont.querySelector('.d3-chips'),txt=cont.querySelector('.d3-txt');
  cont.querySelector('.d3-ley').textContent=peli.leyenda+(peli.ori?' Toca «Otra orientación» para ver cómo cambian los gametos.':'');
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100);
  scene.add(new T.AmbientLight(0xffffff,.8));var dl=new T.DirectionalLight(0xffffff,.9);dl.position.set(4,8,6);scene.add(dl);
  var dl2=new T.DirectionalLight(0xffffff,.35);dl2.position.set(-5,-3,-4);scene.add(dl2);
  var raiz=new T.Group();scene.add(raiz);

  function mat(c,o,extra){var m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.02,transparent:o<1,opacity:o,side:o<1?T.DoubleSide:T.FrontSide,depthWrite:o>=1},extra||{}));return m;}
  // células
  var cel={};['c0','cA','cB'].forEach(function(k){var m=mat('#f6a98f',.2,{roughness:.35});m.userData.base=.2;var me=new T.Mesh(G.celula,m);me.renderOrder=0;me.morphTargetInfluences=[0];raiz.add(me);cel[k]=me;});
  // núcleos
  var nuc=[];for(var i=0;i<4;i++){var m=mat('#b9a2e6',.3,{emissive:new T.Color('#7b4bb7'),emissiveIntensity:.15});m.userData.base=.3;var me=new T.Mesh(G.nucleo,m);me.renderOrder=1;raiz.add(me);nuc.push(me);}
  // centrosomas
  var cen=[];for(i=0;i<4;i++){var g=new T.Group(),mc=mat('#d4a017',1,{emissive:new T.Color('#8a6a00'),emissiveIntensity:.3});
    var a=new T.Mesh(G.cen[0],mc),b=new T.Mesh(G.cen[1],mc);a.rotation.x=Math.PI/2;b.position.set(0,.2,0);g.add(a);g.add(b);g.scale.setScalar(1.6);raiz.add(g);cen.push(g);}
  // cromátidas (cuerpo + punta con materiales propios) y letras de los alelos
  function letra(ch){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d');x.font='800 44px Outfit,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.lineWidth=7;x.strokeStyle='#fff';x.strokeText(ch,32,34);x.fillStyle='#111827';x.fillText(ch,32,34);return new T.CanvasTexture(c);}
  var tex={};LETRAS.forEach(function(l){tex[l]=letra(l);});
  var cro=[];for(i=0;i<8;i++){var ci=i>>1,mb=mat(COLS[ci],1),mt=mat(COLS[ci],1);
    var me2=new T.Mesh(LARGO[ci]?G.cromL:G.cromS,[mb,mt]);me2.morphTargetInfluences=[1];me2.renderOrder=2;raiz.add(me2);
    var sp=null;if(peli.letras){sp=new T.Sprite(new T.SpriteMaterial({map:tex[LETRAS[ci]],transparent:true,depthTest:false}));sp.scale.setScalar(.5);sp.renderOrder=5;me2.add(sp);}
    cro.push({me:me2,mb:mb,mt:mt,sp:sp,L:LARGO[ci]?1.45:1.0,ci:ci});}
  var SOCIO={1:2,2:1,5:6,6:5};      // cromátidas que se intercambian la punta (las internas de cada tétrada)
  // anillos contráctiles y marcas de entrecruzamiento
  var ani=[];for(i=0;i<3;i++){var ma=mat('#fb923c',1,{emissive:new T.Color('#c2410c'),emissiveIntensity:.35}),mea=new T.Mesh(G.anillo,ma);mea.renderOrder=3;raiz.add(mea);ani.push(mea);}
  var qui=[];for(i=0;i<2;i++){var mq=mat('#fb923c',1,{emissive:new T.Color('#f97316'),emissiveIntensity:.8}),mq2=new T.Mesh(G.esf,mq);mq2.renderOrder=4;raiz.add(mq2);qui.push(mq2);}
  // fibras del huso: 8 hacia los cinetocoros + 6 en cada aster
  var mf=mat('#a9893d',.75),kf=[],af=[];
  for(i=0;i<8;i++){var f=new T.Mesh(G.fib,mf);f.visible=false;f.renderOrder=1;raiz.add(f);kf.push(f);}
  var ASD=[];for(i=0;i<24;i++){var ra=new V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();ASD.push(ra);}
  for(i=0;i<24;i++){var f2=new T.Mesh(G.fib,mf);f2.visible=false;f2.renderOrder=1;raiz.add(f2);af.push(f2);}
  var UP=new V3(0,1,0);
  function fibra(m,a,b,esc){var d=new V3().subVectors(b,a),l=d.length();if(l<.01){m.visible=false;return;}m.visible=true;m.position.copy(a).addScaledVector(d,.5);m.scale.set(esc||1,l,esc||1);m.quaternion.setFromUnitVectors(UP,d.normalize());}

  // fases del texto
  chips.innerHTML=peli.F.map(function(f,k){return '<button type="button" class="d3-chip" data-k="'+k+'">'+(k+1)+'. '+f.n+'</button>';}).join('');
  var starts=[],total=0;peli.F.forEach(function(f){starts.push(total);total+=dur;});
  if(peli.ori){var bo=document.createElement('button');bo.type='button';bo.className='d3-b';bo.textContent='🎲 Otra orientación';bo.title='Cambia al azar qué homólogo va a cada polo';
    bo.addEventListener('click',function(){ori=[Math.random()<.5?1:-1,Math.random()<.5?1:-1];var p2=meiosis(ori);peli.F=p2.F;peli.ini=p2.ini;irA(3,true);});herr.appendChild(bo);}
  var bRot=document.createElement('button');bRot.type='button';bRot.className='d3-b';bRot.textContent='⟳';bRot.title='Giro automático';bRot.setAttribute('aria-label','Giro automático');bRot.addEventListener('click',function(){estado.auto=!estado.auto;bRot.classList.toggle('d3-on',estado.auto);sucio=true;});herr.appendChild(bRot);
  var bm=document.createElement('button');bm.type='button';bm.className='d3-b';bm.textContent='＋';bm.setAttribute('aria-label','Acercar');bm.addEventListener('click',function(){vista.R=Math.max(6,vista.R/1.2);sucio=true;});herr.appendChild(bm);
  var bl=document.createElement('button');bl.type='button';bl.className='d3-b';bl.textContent='－';bl.setAttribute('aria-label','Alejar');bl.addEventListener('click',function(){vista.R=Math.min(36,vista.R*1.2);sucio=true;});herr.appendChild(bl);

  /* ── aplicar una pose a los objetos ── */
  var kAct=-1,sucio=true;
  function aplicar(P,att){
    var m;
    ['c0','cA','cB'].forEach(function(k){var c=P.cel[k],me=cel[k];me.visible=c.o>.01;me.position.set(c.p[0],c.p[1],c.p[2]);me.scale.set(c.s[0],c.s[1],c.s[2]);me.rotation.z=c.r;me.morphTargetInfluences[0]=c.m;me.material.opacity=me.material.userData.base*c.o;});
    for(var i=0;i<4;i++){var n=P.nuc[i],me=nuc[i];me.visible=n.o>.01;me.position.set(n.p[0],n.p[1],n.p[2]);me.scale.set(n.s[0],n.s[1],n.s[2]);me.material.opacity=me.material.userData.base*(n.o/.32>1?1:n.o/.32)*(n.o>.32?1:1);if(n.o>.32)me.material.opacity=n.o;else me.material.opacity=n.o;
      var c=P.cen[i],g=cen[i];g.visible=c.v>.02;g.position.set(c.p[0],c.p[1],c.p[2]);g.scale.setScalar(1.6*c.v);}
    var cc=[];
    for(i=0;i<8;i++){var c2=P.cro[i],o=cro[i],q=new Q(c2.q[0],c2.q[1],c2.q[2],c2.q[3]),s=(i&1)?-1:1;
      var off=new V3(1,0,0).applyQuaternion(q).multiplyScalar((i&1?1:-1)*c2.sep);
      o.me.position.set(c2.p[0]+off.x,c2.p[1]+off.y,c2.p[2]+off.z);
      o.me.quaternion.copy(q).multiply(qz(s*c2.a));
      o.me.visible=c2.v>.03;o.me.scale.setScalar(Math.max(.001,c2.v));o.me.morphTargetInfluences[0]=c2.h;
      var col=new T.Color(COLS[o.ci]);if(SOCIO[i]!==undefined)col.lerp(new T.Color(COLS[cro[SOCIO[i]].ci]),c2.sw);
      o.mb.color.set(COLS[o.ci]);o.mt.color.copy(col);
      if(o.sp){o.sp.position.set(.27,-.22*o.L,0);o.sp.material.opacity=Math.max(0,1-c2.h*1.4);o.sp.visible=o.sp.material.opacity>.02;}
      cc.push(o.me.position.clone());}
    for(i=0;i<3;i++){var a=P.ani[i],me3=ani[i];me3.visible=a.o>.02;me3.position.set(a.p[0],a.p[1],a.p[2]);me3.scale.set(a.s[0],a.s[1],a.s[2]);me3.rotation.z=a.r;me3.material.opacity=1;me3.scale.multiplyScalar(1);}
    for(i=0;i<2;i++){var qq=P.qui[i];qui[i].visible=qq.v>.02;qui[i].position.set(qq.p[0],qq.p[1],qq.p[2]);qui[i].scale.setScalar(.13*qq.v);}
    // fibras
    var cp=P.cen.map(function(c){return new V3(c.p[0],c.p[1],c.p[2]);});
    for(i=0;i<8;i++){var ok=P.ku>.04&&att&&att[i]>=0&&att[i]!==undefined&&P.cen[att[i]].v>.5;
      if(ok){fibra(kf[i],cp[att[i]],cc[i],P.ku);}else kf[i].visible=false;}
    mf.opacity=.75;
    for(i=0;i<4;i++){var show=P.as>.04&&P.cen[i].v>.5;
      var centro=(i%2===0)?P.cel.cA.p:P.cel.cB.p;if(P.cel.c0.o>.5)centro=P.cel.c0.p;
      for(var r=0;r<6;r++){var f=af[i*6+r];if(!show){f.visible=false;continue;}
        var dir=new V3().subVectors(cp[i],new V3(centro[0],centro[1],centro[2])).normalize().add(ASD[i*6+r].clone().multiplyScalar(.9)).normalize();
        fibra(f,cp[i],cp[i].clone().addScaledVector(dir,1.1*P.as),.8);}}
    sucio=true;
  }
  function poseEn(t){
    t=Math.max(0,Math.min(total-.0001,t));var k=Math.min(peli.F.length-1,Math.floor(t/dur)),u=(t-starts[k])/dur,e=suave(u/tr);
    var prev=k?peli.F[k-1]:{P:peli.ini,att:null},cur=peli.F[k],P=mezcla(prev.P,cur.P,e);
    var att=(cur.P.ku>=prev.P.ku-.001?cur.att:prev.att)||cur.att||prev.att;
    return {P:P,att:att,k:k};
  }
  function actualizarUI(k){
    if(k===kAct)return;kAct=k;var f=peli.F[k];
    faseEl.textContent='Fase '+(k+1)+' de '+peli.F.length+' · '+f.n;
    txt.innerHTML='<h3>'+f.n+'</h3><p>'+f.t+'</p>';
    chips.querySelectorAll('.d3-chip').forEach(function(b,i){b.classList.toggle('on',i===k);});
    cont.querySelector('.d3-ant').disabled=k===0;cont.querySelector('.d3-sig').disabled=k===peli.F.length-1;
  }
  function pasar(){var r=poseEn(estado.t);aplicar(r.P,r.att);actualizarUI(r.k);sl.value=Math.round(estado.t/total*1000);}
  function irA(k,jugar){estado.t=starts[k]+0.01;estado.fin=false;if(jugar!==undefined)setPlay(!!jugar);pasar();}
  function setPlay(b){estado.play=b;bPl.textContent=b?'⏸ Pausar':(estado.fin?'↺ Repetir':'▶ Ver película');bPl.setAttribute('aria-label',b?'Pausar':'Reproducir');bPl.classList.toggle('d3-on',!b);if(b)last=0;}
  bPl.addEventListener('click',function(){if(estado.play){setPlay(false);return;}if(estado.fin||estado.t>=total-.05){estado.t=0;estado.fin=false;}setPlay(true);});
  cont.querySelector('.d3-ant').addEventListener('click',function(){var k=Math.max(0,kAct-1);irA(k,false);});
  cont.querySelector('.d3-sig').addEventListener('click',function(){var k=Math.min(peli.F.length-1,kAct+1);irA(k,false);estado.t=starts[k]+dur*tr;pasar();});
  cont.querySelector('.d3-vel').addEventListener('click',function(){estado.vel=estado.vel===1?.5:estado.vel===.5?2:1;this.textContent=(estado.vel===.5?'½':estado.vel)+'×';});
  sl.addEventListener('input',function(){estado.t=sl.value/1000*total;estado.fin=false;setPlay(false);pasar();});
  chips.addEventListener('click',function(e){var b=e.target.closest('.d3-chip');if(!b)return;var k=+b.getAttribute('data-k');irA(k,false);estado.t=starts[k]+dur*tr;pasar();});

  /* ── cámara (como la célula 3D: en pantallas táctiles solo gira de lado, para no bloquear el desplazamiento) ── */
  var vista={th:.5,ph:1.25,R:17},ptrs=new Map(),arr=null,pinch0=0,R0=0,tactil=false,visible=true,last=0;
  function pos(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0,0);}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});tactil=e.pointerType==='touch';
    if(ptrs.size===1)arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};else if(ptrs.size===2){var q=Array.from(ptrs.values());pinch0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);R0=vista.R;arr=null;}});
  cv.addEventListener('pointermove',function(e){if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){var q=Array.from(ptrs.values()),d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(pinch0){vista.R=Math.max(6,Math.min(36,R0*pinch0/d));sucio=true;}return;}
    if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*.009;if(!tactil)vista.ph=Math.max(.3,Math.min(2.85,arr.ph-(e.clientY-arr.y)*.009));sucio=true;});
  function fin(e){ptrs.delete(e.pointerId);if(ptrs.size===1){var q=Array.from(ptrs.values())[0];arr={x:q.x,y:q.y,th:vista.th,ph:vista.ph};}else arr=null;}
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();vista.R=Math.max(6,Math.min(36,vista.R*(e.deltaY>0?1.1:1/1.1)));sucio=true;},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key,h=true;if(k==='ArrowLeft')vista.th-=.15;else if(k==='ArrowRight')vista.th+=.15;else if(k==='ArrowUp')vista.ph=Math.max(.3,vista.ph-.12);else if(k==='ArrowDown')vista.ph=Math.min(2.85,vista.ph+.12);else if(k==='+'||k==='=')vista.R=Math.max(6,vista.R/1.15);else if(k==='-')vista.R=Math.min(36,vista.R*1.15);else if(k===' '){bPl.click();}else h=false;if(h){e.preventDefault();sucio=true;}});

  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tamano(){var W=lienzo.clientWidth,H=lienzo.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;
      var asp=W/H;vista.R=Math.max(vista.R,0);if(!tamano.hecho){tamano.hecho=1;vista.R=Math.max(12.5,16/asp);}}return true;}
  function marco(t){
    if(!cont.isConnected)return;requestAnimationFrame(marco);
    if(!visible||document.hidden)return;if(!tamano())return;
    var dt=Math.min(.05,(t-last)/1000||.016);last=t;
    if(estado.play){estado.t+=dt*estado.vel;if(estado.t>=total){estado.t=total;estado.fin=true;setPlay(false);}pasar();}
    if(estado.auto&&!reducir){vista.th+=dt*.3;sucio=true;}
    if(!sucio)return;sucio=false;pos();rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  if(window.ResizeObserver)new ResizeObserver(function(){sucio=true;}).observe(lienzo);
  pasar();requestAnimationFrame(marco);
  return {irA:irA,play:function(){setPlay(true);},pausar:function(){setPlay(false);}};
}

if(!document.getElementById('d3-css')){
  var st=document.createElement('style');st.id='d3-css';
  st.textContent='.d3{display:block}'+
  '.d3-lienzo{position:relative;width:100%;height:min(62vh,460px);min-height:320px;background:radial-gradient(circle at 50% 40%,#fff,#e1ebf5 85%);border-radius:14px;overflow:hidden;border:1px solid #cbd5e1}'+
  '.en-pantalla .d3-lienzo{height:calc(100vh - 330px);min-height:260px}'+
  '.d3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.d3-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.d3-fase{position:absolute;left:8px;top:8px;background:rgba(15,23,42,.88);color:#fff;font:700 13px Outfit,system-ui,sans-serif;padding:6px 11px;border-radius:9px;pointer-events:none;max-width:calc(100% - 16px)}'+
  '.d3-herr{position:absolute;right:8px;bottom:8px;display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100% - 16px)}'+
  '.d3-b{font:600 13px Outfit,system-ui,sans-serif;padding:6px 11px;min-height:44px;min-width:44px;border-radius:9px;border:1px solid #94a3b8;background:rgba(255,255,255,.95);color:#0f172a;cursor:pointer}'+
  '.d3-b:disabled{opacity:.4;cursor:default}.d3-b.d3-on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.d3-ctrl{display:flex;gap:6px;align-items:center;margin:10px 0 6px;flex-wrap:wrap}.d3-sl{flex:1 1 140px;min-width:120px;min-height:44px;accent-color:#166534}'+
  '.d3-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}'+
  '.d3-chip{font:600 12.5px Outfit,system-ui,sans-serif;padding:6px 10px;min-height:40px;border-radius:999px;border:1px solid #94a3b8;background:#fff;color:#0f172a;cursor:pointer}.d3-chip.on{background:#166534;border-color:#166534;color:#fff}'+
  '.d3-txt h3{margin:0 0 4px}.d3-txt p{margin:0}.d3-ley{font-size:.88rem;color:#475569;margin:8px 0 0}';
  document.head.appendChild(st);
}
window.DIV3D={montar:montar,soportado:function(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')));}catch(e){return false;}}};
})();
