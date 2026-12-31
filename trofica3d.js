/* BioNom · «Ficha viva»: red trófica y pirámide de energía en 3D.
   Requiere three.min.js (r149) y trofica3d-datos.js (generado por herramientas/blender/trofica.py).
   Uso:  var v = TROFICA3D.montar(elemento,{alCambiar:fn});   v.perturbar(0..3)
     0 equilibrio · 1 sin depredador tope · 2 sin productor · 3 contaminante que se bioacumula
   - Se gira con el dedo (en el celular solo de lado) y con las flechas; las teclas 1 a 4 cambian la perturbación.
   - MODELO SIMPLIFICADO: las poblaciones suben o bajan con reglas cualitativas; no son cálculos reales.
   - Regla del 10 %: de 10 000 kJ de los productores pasan 1 000, 100 y 10; el resto sale como calor o queda en restos y heces. */
(function(){
var T=window.THREE,D=window.TROFICA3D_DATOS;
if(!T||!D){window.TROFICA3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function geo(o){
  var q=new Int16Array(b64(o.p)),p=new Float32Array(q.length),c8=new Uint8Array(b64(o.c)),c=new Float32Array(c8.length);
  for(var i=0;i<q.length;i++)p[i]=q[i]/D.esc;for(i=0;i<c8.length;i++)c[i]=c8[i]/255;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));
  g.computeVertexNormals();return g;}

var NOM=['Productor','Consumidor primario','Consumidor secundario','Consumidor terciario'];
var COL_N=['pasto','saltamontes','rana','serpiente'];
var MAXN=[17,10,6,1];                    // espacios disponibles por nivel
/* perturbaciones: cuántos individuos se ven por nivel, qué fracción de energía entra, contaminante */
var ESC=[
 {n:'Equilibrio',        cuenta:[12,7,4,1],  e:1, cont:0},
 {n:'Sin la serpiente',cuenta:[14,4,6,0],  e:1, cont:0},
 {n:'Sin productor',      cuenta:[0,2,1,1],   e:0, cont:0},
 {n:'Contaminante',       cuenta:[11,6,3,1],  e:1, cont:1}
];
var BASE=[10000,1000,100,10];
function fmt(n){n=Math.round(n);return n<10000?String(n):String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}

function montar(cont,op){
  op=op||{};
  cont.classList.add('t3');
  var cv=document.createElement('canvas');cv.className='g3-cv';cv.tabIndex=0;
  cv.setAttribute('role','group');cv.setAttribute('aria-roledescription','modelo 3D interactivo');cv.setAttribute('aria-label','Pirámide trófica en 3D con pasto, saltamontes, rana y serpiente. Arrastra o usa las flechas para girarla; las teclas 1 a 4 cambian la perturbación.');
  cont.appendChild(cv);
  function chip(cl,txt){var e=document.createElement('div');e.className='g3-chip '+cl;if(txt)e.innerHTML=txt;cont.appendChild(e);return e;}
  var cMod=chip('g3-a'),cNiv=[],cP=chip('t3-p','Energía que pasa: <b>10 %</b>'),cC=chip('t3-c','Se pierde: <b>90 %</b> (calor y restos)'),cAyu=chip('g3-y');
  cAyu.textContent='arrastra para girar · teclas 1 a 4 · flechas';
  for(var i=0;i<4;i++)cNiv.push(chip('t3-n t3-n'+i));
  var bp=document.createElement('button');bp.type='button';bp.className='t3-pausa';bp.setAttribute('aria-pressed','false');bp.textContent='Pausar';cont.appendChild(bp);
  var pie=document.createElement('div');pie.className='g3-leyenda';
  pie.innerHTML='<span><i style="background:#ffe14a"></i>pasa<b class="t3-pc"> 10 %</b></span><span><i style="background:#ff7a45"></i>calor y restos<b class="t3-pc"> 90 %</b></span><span class="t3-lc"><i style="background:#c27bff"></i>contaminante</span>';cont.appendChild(pie);
  var lc=pie.querySelector('.t3-lc');

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.8));
  var luz=new T.DirectionalLight(0xffffff,0.85);luz.position.set(3,6,4);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.4);luz2.position.set(-4,2,-3);scene.add(luz2);

  /* terreno en cuatro capas */
  var H=D.alto,SZ=0.74,tope=[];   // cada capa se estira en vertical (SZ) para que los rótulos de los niveles no se amontonen
  var matC=new T.MeshStandardMaterial({vertexColors:true,roughness:0.9,metalness:0});
  D.capas.forEach(function(o,k){var m=new T.Mesh(geo(o),matC);m.scale.y=SZ/H;m.position.y=k*SZ;scene.add(m);tope.push((k+1)*SZ);});

  /* individuos de cada nivel */
  var G=COL_N.map(function(n){return geo(D[n]);});
  var ESCALA=[0.90,0.85,0.95,0.78];
  var ind=[[],[],[],[]],mats=[];
  function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);}
  for(var k=0;k<4;k++){
    var mat=new T.MeshStandardMaterial({vertexColors:true,roughness:0.7,metalness:0,emissive:0x000000});mats.push(mat);
    var R=D.radios[k];
    for(var j=0;j<MAXN[k];j++){
      var m=new T.Mesh(G[k],mat),x,z;
      if(k===3){x=j?0.42:0;z=j?0.3:0;}
      else{var ri=D.radios[k+1]+0.25,re=R-0.2,a=j*2.39996+k,r=Math.sqrt(ri*ri+(re*re-ri*ri)*rnd(j*3+k+1));x=Math.cos(a)*r;z=Math.sin(a)*r;}
      m.position.set(x,tope[k]-0.02,z);m.rotation.y=k===0?rnd(j+k)*6.28:a_(j,k);
      m.scale.setScalar(0.001);m.visible=false;scene.add(m);
      ind[k].push({m:m,s:0,ph:rnd(j*3+k)*6.28,x:x,z:z});
    }
  }
  function a_(j,k){return rnd(j*7+k*13)*6.28;}

  /* partículas: calor (sube), energía que pasa (viaja al nivel de arriba) y contaminante */
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);
  gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);
  var redondo=new T.CanvasTexture(cc);
  function puntos(n,col,tam,opa){
    var gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    var p=new T.Points(gg,new T.PointsMaterial({color:col,size:tam,sizeAttenuation:true,transparent:true,opacity:opa,depthWrite:false,map:redondo,alphaTest:0.02}));
    p.frustumCulled=false;scene.add(p);return p;}
  var NC=18,NPAS=2,CONT=[2,5,9,16];                     // calor 18 por nivel, pasa 2 por nivel (9 a 1 = 90 % y 10 %)
  var calor=[],pasa=[],ncon=CONT.reduce(function(a,b){return a+b;},0),cons=[];
  for(k=0;k<4;k++){
    for(j=0;j<NC;j++){var aa=rnd(j+k*50)*6.28,rr=Math.sqrt(rnd(j*5+k))*(D.radios[k]-0.3);calor.push({k:k,x:Math.cos(aa)*rr,z:Math.sin(aa)*rr,t:rnd(j*9+k),v:0.25+rnd(j+k*3)*0.2});}
    if(k<3)for(j=0;j<NPAS;j++)pasa.push({k:k,t:(j+rnd(k))/NPAS,ph:rnd(k*4+j)*6.28});
    for(j=0;j<CONT[k];j++){aa=rnd(j*3+k*70)*6.28;rr=Math.sqrt(rnd(j*11+k))*(D.radios[k]-0.3);cons.push({k:k,x:Math.cos(aa)*rr,z:Math.sin(aa)*rr,ph:rnd(j+k*9)*6.28});}
  }
  var pCal=puntos(calor.length,0xff7a45,0.13,0.9),pPas=puntos(pasa.length,0xffe14a,0.30,1),pCon=puntos(ncon,0xc27bff,0.17,0.95);

  /* estado */
  var est=op.perturbacion||0,ef=1,cf=0,pausa=false,tm=0,vista={th:0.7,ph:1.12,R:10.5},auto=true,visible=true,ultimo=0,t0=0;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir)auto=false;
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),1.6+vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,1.4,0);}

  function energias(){var e=ESC[est],v=BASE.map(function(b){return b*e.e;});if(est===1)v[3]=0;return v;}
  bp.addEventListener('click',function(){pausa=!pausa;bp.setAttribute('aria-pressed',pausa?'true':'false');bp.textContent=pausa?'Reanudar':'Pausar';});
  function textos(){
    var e=ESC[est],en=energias();
    cMod.innerHTML='Modelo simplificado · <b>'+e.n+'</b>';
    for(var i=0;i<4;i++){
      var x=(cont.clientWidth<520?NOM[i].replace('Consumidor t','T').replace('Consumidor s','S').replace('Consumidor p','P'):NOM[i])+' · '+fmt(en[i])+' kJ';
      if(est===3)x+=' · ×'+[1,10,100,1000][i];
      cNiv[i].innerHTML=x;
    }
    lc.style.display=est===3?'':'none';cP.style.display=cC.style.display=ESC[est].e>0?'':'none';pie.querySelectorAll('.t3-pc').forEach(function(b){b.hidden=!(ESC[est].e>0);});
    if(op.alCambiar)op.alCambiar(est,e,en);
  }
  function perturbar(k){k=Math.max(0,Math.min(3,+k||0));if(k===est&&t0)return;est=k;textos();}

  /* entrada */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.55,Math.min(1.75,arr.ph-(e.clientY-arr.y)*0.009));});
  function suelta(){arr=null;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;
    else if(k==='ArrowUp')vista.ph=Math.max(0.55,vista.ph-0.12);else if(k==='ArrowDown')vista.ph=Math.min(1.75,vista.ph+0.12);
    else if(k>='1'&&k<='4')perturbar(+k-1);else return;e.preventDefault();auto=false;});

  function tamano(){var W=cont.clientWidth,Hh=cont.clientHeight;if(!W||!Hh)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(Hh*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,Hh,false);cam.aspect=W/Hh;
      vista.R=W/Hh<0.9?16.5:10.5;cam.updateProjectionMatrix();}return true;}

  var v3=new T.Vector3(),tint=new T.Color(),VIOL=new T.Color(0.62,0.35,0.95);
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;t0=t/1000;var dm=(pausa||reducir)?0:dt;tm+=dm;
    var e=ESC[est],kk=1-Math.pow(0.02,dt);
    ef+=(e.e-ef)*kk;cf+=(e.cont-cf)*kk;
    if(auto&&!reducir&&!pausa)vista.th+=dt*0.22;posCam();
    for(var k=0;k<4;k++){
      var n=e.cuenta[k];
      tint.setRGB(1,1,1).lerp(VIOL,cf*[0.05,0.25,0.55,0.85][k]);mats[k].color.copy(tint);
      mats[k].emissive.setRGB(0.28*cf*[0,0.1,0.4,0.9][k],0,0.5*cf*[0,0.1,0.4,0.9][k]);
      for(var j=0;j<MAXN[k];j++){
        var o=ind[k][j],obj=o.s;o.s+=((j<n?1:0)-o.s)*kk;
        var vis=o.s>0.02;o.m.visible=vis;if(!vis)continue;
        o.m.scale.setScalar(ESCALA[k]*o.s);
        if(reducir)continue;
        var w=Math.sin(tm*(k===0?1.3:2.2)+o.ph);
        if(k===0)o.m.rotation.z=w*0.06;else if(k<3)o.m.position.y=tope[k]-0.02+Math.max(0,w)*(k===1?0.07:0.03);
      }
    }
    /* calor: sube y se apaga al llegar arriba; la cantidad depende de la energía que entra */
    var a=pCal.geometry.getAttribute('position');
    for(var i=0;i<calor.length;i++){var c=calor[i];c.t=(c.t+dm*c.v)%1;
      var on=ef>0.05&&(c.k<3||ESC[est].cuenta[3]>0);
      a.setXYZ(i,on?c.x:0,on?tope[c.k]+0.15+c.t*1.5:-9,on?c.z:0);}
    a.needsUpdate=true;
    /* energía que pasa: viaja del centro de un nivel al de arriba */
    var b=pPas.geometry.getAttribute('position');
    for(i=0;i<pasa.length;i++){var p=pasa[i];p.t=(p.t+dm*0.22)%1;
      var on2=ef>0.05&&(p.k<2||ESC[est].cuenta[3]>0);
      var u=p.t,y=tope[p.k]+0.25+u*(tope[p.k+1]-tope[p.k]+0.35)+Math.sin(u*3.14)*0.5;
      b.setXYZ(i,on2?Math.sin(p.ph+u*4)*0.3*(1-u):0,on2?y:-9,on2?Math.cos(p.ph+u*4)*0.3*(1-u):0);}
    b.needsUpdate=true;
    var d=pCon.geometry.getAttribute('position');
    for(i=0;i<cons.length;i++){var q=cons[i],on3=cf>0.3;
      d.setXYZ(i,on3?q.x+Math.sin(tm+q.ph)*0.08:0,on3?tope[q.k]+0.25+(Math.sin(tm*1.3+q.ph)+1)*0.25:-9,on3?q.z+Math.cos(tm+q.ph)*0.08:0);}
    d.needsUpdate=true;
    /* rótulos de cada nivel, a la altura de su capa */
    var W=cont.clientWidth,Hh=cont.clientHeight;
    for(k=0;k<4;k++){v3.set(0,tope[k]-0.3,0).project(cam);cNiv[k].style.top=Math.round((1-v3.y)/2*Hh-14)+'px';}
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  textos();posCam();requestAnimationFrame(marco);
  return {perturbar:perturbar,el:cont,actual:function(){return est;}};
}

if(!document.getElementById('t3g-css')){
  var st=document.createElement('style');st.id='t3g-css';
  st.textContent=
  '.t3{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.t3 .g3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.t3 .g3-cv:active{cursor:grabbing}.t3 .g3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.t3 .g3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.t3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.t3 .g3-a{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.t3 .g3-y{right:10px;bottom:10px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0;max-width:60%;text-align:right}'+
  '.t3 .g3-leyenda{position:absolute;left:10px;bottom:10px;display:flex;gap:12px;font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none;flex-wrap:wrap;max-width:48%}'+
  '.t3 .g3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '.t3 .t3-n{left:10px;top:0;background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c;max-width:none;white-space:nowrap;font-size:clamp(11px,1.7vw,13px)}'+
  '.t3 .t3-p{right:10px;top:56px;background:#fff3a8;color:#0f172a;border:2px solid #0f172a;box-shadow:3px 3px 0 #0f172a}'+
  '.t3 .t3-c{right:10px;top:96px;background:#ffd2bd;color:#0f172a;border:2px solid #0f172a;box-shadow:3px 3px 0 #0f172a}'+
  '.t3 .t3-pausa{position:absolute;right:10px;bottom:34px;z-index:3;min-height:40px;padding:4px 12px;border-radius:9px;border:2px solid #0f172a;background:#fff;color:#0f172a;font:700 13px Outfit,system-ui,sans-serif;cursor:pointer}'+
  '@media(max-width:520px){.t3{height:min(52vh,360px);min-height:300px}.t3 .g3-a{max-width:calc(100% - 175px)}.t3 .g3-leyenda{bottom:36px;max-width:60%;background:#0a2a22;padding:3px 7px;border-radius:7px}.t3 .g3-y{max-width:100%}.t3 .t3-n{padding:3px 7px;font-size:11px}.t3 .t3-p,.t3 .t3-c{display:none!important}}@media(min-width:521px){.t3 .t3-pc{display:none}}.t3 .t3-pc[hidden]{display:none}';
  document.head.appendChild(st);
}

window.TROFICA3D={montar:montar};
})();
