/* BioNom · «Ficha viva»: el corazón de mamífero y la circulación en 3D.
   Requiere three.min.js (r149) y corazon3d-datos.js (generado por herramientas/blender/corazon.py).
   Uso:  var v = CORAZON3D.montar(elemento, {nivel:0});   v.nivel(0..3)   (0 reposo · 1 caminar · 2 correr · 3 sprint)
   - Se gira con el dedo (en el celular solo de lado, para no bloquear el desplazamiento de la página).
   - Latido: las aurículas se contraen primero y luego los ventrículos (sístole); después todo se relaja (diástole).
     La frecuencia, la fuerza del latido y la velocidad de la sangre cambian con el nivel de actividad.
   - Partículas: azul = sangre pobre en O₂, roja = rica en O₂. Recorrido: cavas → aurícula derecha → ventrículo derecho →
     arteria pulmonar → pulmones → venas pulmonares → aurícula izquierda → ventrículo izquierdo → aorta → cuerpo.
   Los valores son aproximados (adulto joven) y las formas son didácticas, no a escala clínica. */
(function(){
var T=window.THREE,D=window.CORAZON3D_DATOS;
if(!T||!D){window.CORAZON3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function geom(p){
  var q=new Int16Array(b64(p.p)),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));
  g.setIndex(new T.BufferAttribute(new Uint16Array(b64(p.i)),1));g.computeVertexNormals();g.computeBoundingBox();return g;}

/* actividad: frecuencia (lpm), volumen por latido (mL), gasto = lpm × volumen. amp: cuánto se encoge el ventrículo; sis: parte del ciclo en sístole */
var NIV=[
 {n:'Reposo',  lpm:70, vs:70, amp:0.10,sis:0.36,t:'En reposo el corazón late unas 70 veces por minuto y bombea cerca de 5 litros de sangre por minuto.'},
 {n:'Caminar', lpm:100,vs:80, amp:0.13,sis:0.40,t:'Al caminar, los músculos piden más oxígeno: el corazón late más rápido y más fuerte.'},
 {n:'Correr',  lpm:140,vs:100,amp:0.17,sis:0.46,t:'Al correr, el corazón bombea unas tres veces más sangre que en reposo.'},
 {n:'Sprint',  lpm:180,vs:110,amp:0.20,sis:0.52,t:'En un esfuerzo máximo la frecuencia se acerca a su límite y el tiempo para llenarse (diástole) se acorta mucho.'}
];
function gasto(n){var g=n.lpm*n.vs/1000;return (Math.round(g*10)/10).toString().replace('.',',');}

/* rótulos flotantes: clave de parte, texto, nota, clase de sangre, 1 = siempre a la vista (las cuatro cavidades) */
var ROT=[
 ['AD','Aurícula derecha','recibe sangre pobre en O₂','p',1],
 ['AI','Aurícula izquierda','recibe sangre rica en O₂','r',1],
 ['VD','Ventrículo derecho','la manda a los pulmones','p',1],
 ['VI','Ventrículo izquierdo','pared más gruesa: la manda a todo el cuerpo','r',1],
 ['aorta','Aorta','sangre rica en O₂ hacia el cuerpo','r',0],
 ['pulmTronco','Arteria pulmonar','lleva sangre pobre en O₂ a los pulmones','p',0],
 ['cavaSup','Vena cava superior','sangre pobre en O₂ de la cabeza y los brazos','p',0],
 ['cavaInf','Vena cava inferior','sangre pobre en O₂ del abdomen y las piernas','p',0],
 ['venPulmIzqS','Venas pulmonares','traen sangre rica en O₂','r',0],
 ['pulmIzq','Pulmón','aquí la sangre recoge O₂ y suelta CO₂','n',0],
 ['#a','Capilares del cuerpo','aquí la sangre entrega O₂ (no se dibujan)','n',0,[1.0,-1.95,-0.6]],
 ['#b','Capilares de la cabeza','aquí la sangre entrega O₂ (no se dibujan)','n',0,[-0.55,2.9,-0.2]]
];
/* «Sigue la sangre»: [título, frase, partes que actúan]. Solo esas partes quedan encendidas y con rótulo */
var RUTA=[
 ['Llega por las venas cavas','La sangre pobre en O₂ vuelve del cuerpo y entra al corazón.',['cavaSup','cavaInf']],
 ['Lado derecho del corazón','Pasa de la aurícula derecha al ventrículo derecho por la <b>válvula tricúspide</b>, que no la deja devolverse.',['AD','VD']],
 ['Arteria pulmonar','El ventrículo derecho la manda a los pulmones.',['pulmTronco']],
 ['Pulmones','La sangre recoge O₂ y suelta CO₂. Vuelve por las venas pulmonares.',['pulmIzq','venPulmIzqS']],
 ['Lado izquierdo del corazón','La sangre rica en O₂ pasa de la aurícula izquierda al ventrículo izquierdo por la <b>válvula mitral</b>, que no la deja devolverse.',['AI','VI']],
 ['Aorta','El ventrículo izquierdo la manda con fuerza a todo el cuerpo.',['aorta','#a']]
];

function montar(cont,op){
  op=op||{};
  cont.classList.add('c3');
  var cv=document.createElement('canvas');cv.className='c3-cv';cv.tabIndex=0;
  cv.setAttribute('role','group');cv.setAttribute('aria-roledescription','modelo 3D interactivo');cv.setAttribute('aria-label','Corazón de mamífero en 3D con su latido y el recorrido de la sangre. Arrastra para girarlo; las teclas 1 a 4 cambian la actividad física; la tecla P pausa o reanuda la animación; las flechas giran el modelo.');
  cont.appendChild(cv);
  function chip(cl){var e=document.createElement('div');e.className='c3-chip '+cl;cont.appendChild(e);return e;}
  var cFr=chip('c3-f'),cGa=chip('c3-g');
  var base=document.createElement('div');base.className='c3-base';cont.appendChild(base);
  var fila1=document.createElement('div');fila1.className='c3-fila';base.appendChild(fila1);
  function chip2(cl){var e=document.createElement('div');e.className='c3-chip '+cl;fila1.appendChild(e);return e;}
  var cFase=chip2('c3-s c3-dia');cFase.setAttribute('aria-hidden','true');
  var cAyu=document.createElement('span');cAyu.className='c3-y';cAyu.textContent='arrastra para girar';
  fila1.setAttribute('data-f','1');
  var pie=document.createElement('div');pie.className='c3-leyenda';
  pie.innerHTML='<span><i style="background:#ff5a52"></i>rica en O₂ (roja)</span><span><i style="background:#5b8cff"></i>pobre en O₂ (se dibuja azul; en realidad es rojo oscuro)</span>';base.appendChild(pie);
  var bPausa=document.createElement('button');bPausa.type='button';bPausa.className='c3-pausa';bPausa.setAttribute('aria-pressed','false');fila1.insertBefore(bPausa,fila1.firstChild);fila1.appendChild(cAyu);

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luz=new T.DirectionalLight(0xffffff,1.1);luz.position.set(2.5,3,5);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.45);luz2.position.set(-3,-1,-2);scene.add(luz2);
  var raiz=new T.Group();scene.add(raiz);

  /* ── mallas ── */
  var M={},partes=D.partes;
  var COL={pobre:[0x3b6fd8,0x0a1e55],rica:[0xe0383a,0x4a0707],musculo:[0x9a3b3b,0x2a0808],pulmon:[0xffb6c1,0x000000]};
  Object.keys(partes).forEach(function(k){
    var p=partes[k],c=COL[p.s]||COL.pobre,g=geom(p),esPared=p.g==='pared',esPul=p.g==='pulmon',esVaso=p.g==='vaso';
    var mat=new T.MeshStandardMaterial({color:c[0],roughness:0.38,metalness:0.02,emissive:c[1],emissiveIntensity:0.5,transparent:true,
      opacity:esPul?0.16:esPared?0.30:esVaso?0.82:0.62,depthWrite:!(esPul||esPared),side:esPared||esPul?T.DoubleSide:T.FrontSide});
    var m=new T.Mesh(g,mat);m.renderOrder=esPul?3:esPared?2:0;raiz.add(m);
    var bb=g.boundingBox,ctr=bb.getCenter(new T.Vector3());
    M[k]={m:m,mat:mat,c:ctr,anc:new T.Vector3(p.a[0],p.a[1],p.a[2]),g:p.g};
  });
  function late(k,s){var o=M[k];if(!o)return;o.m.scale.setScalar(s);o.m.position.copy(o.c).multiplyScalar(1-s);}

  /* ── partículas de sangre ── */
  var rutas=D.rutas.map(function(r){return {p:r.pts.map(function(a){return new T.Vector3(a[0],a[1],a[2]);}),pul:r.pul,cue:r.cue};});
  rutas.forEach(function(r){var L=0;r.l=[0];for(var i=1;i<r.p.length;i++){L+=r.p[i].distanceTo(r.p[i-1]);r.l.push(L);}r.L=L;});
  var NP=170,rnd=Math.random,part=[];
  for(var i=0;i<NP;i++)part.push({r:i%2,s:rnd(),dx:(rnd()-.5)*0.11,dy:(rnd()-.5)*0.11,dz:(rnd()-.5)*0.11,v:0.9+rnd()*0.2});
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);
  var gp=new T.BufferGeometry();gp.setAttribute('position',new T.BufferAttribute(new Float32Array(NP*3),3));gp.setAttribute('color',new T.BufferAttribute(new Float32Array(NP*3),3));
  var pts=new T.Points(gp,new T.PointsMaterial({size:0.21,sizeAttenuation:true,vertexColors:true,transparent:true,opacity:0.98,depthWrite:false,map:new T.CanvasTexture(cc),alphaTest:0.02}));
  pts.frustumCulled=false;pts.renderOrder=4;raiz.add(pts);
  var AZ=new T.Color(0x6f9bff),RO=new T.Color(0xff6a60),cTmp=new T.Color();
  function sobre(r,u){ // u: posición en índices del recorrido; 0 = pobre, 1 = rica
    var n=r.p.length-1,a=r.pul*1,b=r.cue*1,w=3;
    if(u<a-w)return 0;if(u<a+w)return (u-(a-w))/(2*w);if(u<b-w)return 1;if(u<b+w)return 1-(u-(b-w))/(2*w);return 0;}
  function enRuta(r,s,out){var n=r.p.length-1,u=s*n,i=Math.min(n-1,Math.floor(u)),f=u-i;out.copy(r.p[i]).lerp(r.p[i+1],f);return u;}

  /* ── estado y cámara ── */
  var niv=op.nivel===undefined?0:op.nivel,act={amp:NIV[0].amp,sis:NIV[0].sis,lpm:NIV[0].lpm,fl:1};
  var vista={th:0,ph:1.45,R:8.4},auto=true,visible=true,ultimo=0,t0=0,fase=0,tmp=new T.Vector3();
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir)auto=false;
  var mira=new T.Vector3(0,0.2,0);
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(mira.x+vista.R*s*Math.sin(vista.th),mira.y+vista.R*Math.cos(vista.ph),mira.z+vista.R*s*Math.cos(vista.th));cam.lookAt(mira);}

  /* ── rótulos HTML anclados a puntos 3D ── */
  var rots=ROT.map(function(r){
    var e=document.createElement('div');e.className='c3-rot c3-'+r[3];
    e.innerHTML='<b>'+r[1]+'</b><small>'+r[2]+'</small>';cont.appendChild(e);return {e:e,k:r[0],b:r[4],on:1,fijo:r[5]?new T.Vector3(r[5][0],r[5][1],r[5][2]):null};});

  /* paso de «Sigue la sangre»: -1 = apagado (se ven las cuatro cavidades) */
  var ruta=-1,OP={};Object.keys(M).forEach(function(c){OP[c]=M[c].mat.opacity;});
  function enciende(c){if(ruta<0)return true;var L=RUTA[ruta][2];return L.indexOf(c)>=0||(/^P[DI]$/.test(c)&&L.indexOf(c==='PD'?'VD':'VI')>=0)||(L.indexOf('pulmIzq')>=0&&/^(pulm(Der|Izq)$|venPulm)/.test(c))||(L.indexOf('pulmTronco')>=0&&/^pulm(?!Der$|Izq$)/.test(c));}
  function verRuta(n){ruta=n<0?-1:Math.min(RUTA.length-1,n);
    Object.keys(M).forEach(function(c){M[c].mat.opacity=enciende(c)?(ruta<0?OP[c]:Math.max(OP[c],M[c].g==='pared'?.3:M[c].g==='pulmon'?.45:.9)):OP[c]*.22;});
    rots.forEach(function(r){r.on=ruta<0?r.b:RUTA[ruta][2].indexOf(r.k)>=0;r.e.style.display=r.on?'':'none';});
    cont.classList.toggle('c3-ruta',ruta>=0);if(op.alRuta)op.alRuta(ruta,ruta<0?null:RUTA[ruta],RUTA.length);}

  function textos_(){
    var n=NIV[niv];
    cFr.innerHTML='<b>Frecuencia: '+n.lpm+' lpm</b> · '+n.n.toLowerCase();
    cGa.innerHTML='Gasto cardiaco ≈ <b>'+gasto(n)+' L/min</b> ('+n.vs+' mL por latido)';
    if(op.alCambiar)op.alCambiar(niv,n,gasto(n));
  }
  var pausa=!!reducir;
  function pintaPausa(){bPausa.textContent=pausa?'Animar':'Pausar';bPausa.setAttribute('aria-pressed',pausa?'true':'false');bPausa.setAttribute('aria-label',pausa?'Reanudar la animación':'Pausar la animación');}
  bPausa.addEventListener('click',function(){pausa=!pausa;pintaPausa();});pintaPausa();
  function nivel(k){k=Math.max(0,Math.min(3,+k||0));if(k===niv&&t0)return;niv=k;textos_();}

  /* ── entrada ── */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.5,Math.min(2.6,arr.ph-(e.clientY-arr.y)*0.011));});
  function suelta(){arr=null;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.5,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.6,vista.ph+0.15);
    else if(k>='1'&&k<='4'){nivel(+k-1);}else if(k==='p'||k==='P'){pausa=!pausa;pintaPausa();}else return;
    e.preventDefault();auto=false;});

  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
      vista.R=Math.max(8.4,2.5/(0.325*(W/H)));}return true;}

  function bump(u){return u<=0||u>=1?0:Math.sin(Math.PI*u);}
  var vp=new T.Vector3(),cp=new T.Vector3(),estMostrado=-1,sonS=false,tEst=0,ARTS=['aorta','pulmTronco','pulmIzq','pulmDer'].map(function(c){return M[c];}).filter(Boolean);
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;t0=t/1000;
    var n=NIV[niv],k=1-Math.pow(0.01,dt);
    act.amp+=(n.amp-act.amp)*k;act.sis+=(n.sis-act.sis)*k;act.lpm+=(n.lpm-act.lpm)*k;
    var ritmo=1;
    if(!pausa)fase=(fase+dt*act.lpm/60)%1;
    /* ciclo: aurículas 0–0.12; ventrículos desde 0.14 durante «sis» del ciclo; el resto es diástole */
    var ua=bump(fase/0.12),uv=bump((fase-0.14)/act.sis),aA=0.07;
    late('AD',1-aA*ua);late('AI',1-aA*ua);
    var sv=1-act.amp*uv;
    late('VD',sv);late('VI',sv);late('PD',1-act.amp*0.9*uv);late('PI',1-act.amp*0.7*uv);
    /* las arterias brillan un poco cuando sale la sangre */
    for(var j=0;j<ARTS.length;j++)ARTS[j].mat.emissiveIntensity=0.5+0.9*uv;
    /* chip de fase: el texto se mantiene al menos 0,6 s para poder leerlo */
    var est=uv>0.02?2:ua>0.02?1:0;
    if(est!==estMostrado&&(t0-tEst>=0.6||estMostrado<0)){estMostrado=est;tEst=t0;
      var corto=act.lpm>=140||cont.clientWidth<520;
      cFase.textContent=est===2?(corto?'Sístole':'Sístole: los ventrículos expulsan la sangre'):est===1?(corto?'Diástole tardía':'Diástole tardía: las aurículas se contraen y terminan de llenar los ventrículos'):(corto?'Diástole':'Diástole: el corazón se relaja y se llena');
      cFase.className='c3-chip c3-s '+(est===2?'c3-sis':'c3-dia');}
    /* sonido: primer ruido al empezar la sístole, segundo al terminar */
    if((uv>0.02)!==sonS){sonS=uv>0.02;if(window.SON&&!pausa)SON.corazon(sonS?2:0);}

    if(auto&&!reducir&&!pausa)vista.th=0.55*Math.sin(t0*0.35);
    posCam();

    /* sangre: la vuelta completa tarda más en reposo; con el gasto cardiaco sube la velocidad */
        var gC=(act.lpm*(n.vs))/1000,vuelta=6*(4.9/gC);
    var pos=gp.getAttribute('position'),col=gp.getAttribute('color'),mod=0.8+0.5*uv;
    for(var i=0;i<NP;i++){var q=part[i],r=rutas[q.r];
      if(!pausa)q.s=(q.s+dt*mod*q.v/vuelta)%1;
      var u=enRuta(r,q.s,vp),o=sobre(r,u);
      pos.setXYZ(i,vp.x+q.dx,vp.y+q.dy,vp.z+q.dz);
      cTmp.copy(AZ).lerp(RO,o);col.setXYZ(i,cTmp.r,cTmp.g,cTmp.b);}
    pos.needsUpdate=true;col.needsUpdate=true;

    /* rótulos: se proyectan; los que quedan detrás del corazón se atenúan */
    var Wc=cont.clientWidth,Hc=cont.clientHeight,dc=cam.position.distanceTo(mira);
    for(i=0;i<rots.length;i++){var ro=rots[i];if(!ro.on)continue;var an=ro.fijo||(M[ro.k]&&M[ro.k].anc);if(!an){ro.e.style.display='none';continue;}
      cp.copy(an).project(cam);
      var d=cam.position.distanceTo(an);
      ro.e.style.left=((cp.x*0.5+0.5)*Wc)+'px';ro.e.style.top=((-cp.y*0.5+0.5)*Hc)+'px';
      ro.e.style.opacity=ruta<0&&d>dc+0.9?0.6:1;}
    separa(Wc,Hc);
    rend.render(scene,cam);
  }
  /* si dos rótulos se tocan, se apartan hacia arriba y hacia abajo; ninguno sale del recuadro */
  function separa(W,H){var L=rots.filter(function(r){return r.on&&r.e.style.display!=='none';}).map(function(r){return {e:r.e,x:parseFloat(r.e.style.left),y:parseFloat(r.e.style.top),w:r.e.offsetWidth/2+3,h:r.e.offsetHeight/2+3};}),v,a,b;
    L.forEach(function(q){q.x=Math.max(q.w,Math.min(W-q.w,q.x));});
    for(v=0;v<4;v++)for(a=0;a<L.length;a++)for(b=a+1;b<L.length;b++){var p=L[a],q=L[b],sx=p.w+q.w-Math.abs(p.x-q.x),sy=p.h+q.h-Math.abs(p.y-q.y);if(sx>0&&sy>0){if(sx<sy){var m=p.x<=q.x?1:-1;p.x-=m*sx/2;q.x+=m*sx/2;}else{m=p.y<=q.y?1:-1;p.y-=m*sy/2;q.y+=m*sy/2;}}}
    L.forEach(function(q){q.x=Math.max(q.w,Math.min(W-q.w,q.x));q.y=Math.max((ruta<0?86:50)+q.h,Math.min(base.offsetTop-4-q.h,q.y));q.e.style.left=q.x+'px';q.e.style.top=q.y+'px';});}
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  textos_();verRuta(-1);posCam();requestAnimationFrame(marco);
  return {ruta:verRuta,nivel:nivel,el:cont,actual:function(){return niv;}};
}

if(!document.getElementById('c3-css')){
  var st=document.createElement('style');st.id='c3-css';
  st.textContent=
  '.c3{position:relative;width:100%;height:min(66vh,540px);min-height:360px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.c3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.c3-cv:active{cursor:grabbing}.c3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.c3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25;z-index:2}'+
  '.c3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.c3-f{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.c3-base{position:absolute;left:10px;right:10px;bottom:8px;display:flex;flex-direction:column;gap:6px;pointer-events:none;z-index:2}'+
  '.c3-fila{display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:6px}'+
  '.c3-base .c3-chip{position:static;max-width:100%}'+
  '.c3-s{color:#0f172a;border:2px solid #0f172a;box-shadow:3px 3px 0 #0f172a;transition:background .1s}'+
  '.c3-sis{background:#ffb3a8}.c3-dia{background:#bfe3ff}'+
  '.c3-g{left:10px;top:50px;max-width:calc(100% - 20px);background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.c3-pausa{pointer-events:auto;font:700 12px Outfit,system-ui,sans-serif;min-height:32px;padding:3px 12px;border-radius:9px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;cursor:pointer}.c3-pausa:focus-visible{outline:3px solid #fff}'+
  '.c3-y{background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.c3-leyenda{display:flex;flex-wrap:wrap;gap:2px 12px;font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none}'+
  '.c3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '.c3-rot{position:absolute;transform:translate(-50%,-50%);pointer-events:none;font:700 14px Outfit,system-ui,sans-serif;padding:3px 9px;border-radius:7px;background:rgba(10,32,26,.82);color:#fff;border:1.5px solid #fff;line-height:1.2;max-width:170px;text-align:center;transition:opacity .15s;z-index:1}'+
  '.c3-rot small{display:block;font-weight:500;font-size:12px;color:#d5efe5}.c3-rot small{display:none}.c3-ruta .c3-rot small{display:block}.c3-ruta .c3-f,.c3-ruta .c3-g,.c3-ruta .c3-s{display:none}'+
  '.c3-p{border-color:#8fb2ff}.c3-r{border-color:#ff8f86}.c3-n{border-color:#ffc4cf}'+
  '@media(max-width:520px){.c3{height:min(52vh,360px);min-height:0}.c3-ruta .c3-rot small{display:none}.c3-rot{font-size:12.5px;padding:2px 6px}.c3-f{max-width:calc(100% - 175px)}.c3-y{display:none}}';
  document.head.appendChild(st);
}

window.CORAZON3D={montar:montar};
})();
