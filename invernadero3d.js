/* BioNom · «Ficha viva»: el efecto invernadero en 3D.
   Requiere three.min.js (r149) e invernadero3d-datos.js (generado por herramientas/blender/invernadero.py).
   Uso:  var v = INVERNADERO3D.montar(elemento, {nivel:2, alCambiar:function(k,n){…}});   v.nivel(0..4)
   Niveles de CO₂: 0 preindustrial (~280 ppm) · 1 ~350 · 2 actual (~420) · 3 ~550 · 4 ~700.
   - Se gira con el dedo (en el celular solo de lado, para no bloquear el desplazamiento) o con las flechas; las teclas 1 a 5 cambian el nivel.
   - Luz visible del Sol (amarillo) entra; la superficie emite infrarrojo (naranja) que sale; con más gas, más infrarrojo se devuelve (rojo).
   - Las cifras de temperatura son valores didácticos aproximados, coherentes con los informes del IPCC; no son predicciones exactas. */
(function(){
var T=window.THREE,D=window.INVERNADERO3D_DATOS;
if(!T||!D){window.INVERNADERO3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function pos16(s){var q=new Int16Array(b64(s)),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;return f;}

var NIV=[
 {ppm:280,dt:0,  dts:'+0',  frac:0.30,gas:10,nom:'preindustrial',txt:'Nivel natural: el efecto invernadero ya mantiene la Tierra en unos 15 °C.'},
 {ppm:350,dt:0.5,dts:'+0,5',frac:0.38,gas:16,nom:'finales del siglo XX',txt:'Un poco más de gas: se devuelve un poco más de infrarrojo.'},
 {ppm:420,dt:1.2,dts:'+1,2',frac:0.46,gas:24,nom:'actual',txt:'Nivel actual: el planeta ya se calentó cerca de 1,2 °C.'},
 {ppm:550,dt:2.5,dts:'+2,5',frac:0.56,gas:38,nom:'escenario medio',txt:'Escenario si seguimos aumentando las emisiones.'},
 {ppm:700,dt:4,  dts:'+4',  frac:0.66,gas:56,nom:'escenario alto',txt:'Escenario alto: calentamiento con daños muy graves.'}
];

function montar(cont,op){
  op=op||{};
  cont.classList.add('g3');
  var cv=document.createElement('canvas');cv.className='g3-cv';cv.tabIndex=0;
  cv.setAttribute('role','img');cv.setAttribute('aria-label','La Tierra con su atmósfera en 3D. Arrastra para girarla; cambia el CO2 para ver cuánto infrarrojo se devuelve. Teclas 1 a 5 cambian el nivel.');
  cont.appendChild(cv);
  function chip(cl,t){var e=document.createElement('div');e.className='g3-chip '+cl;if(t)e.innerHTML=t;cont.appendChild(e);return e;}
  var cCo2=chip('g3-co2'),cSol=chip('g3-sol','Luz solar entra'),cIr=chip('g3-ir','Infrarrojo sale'),cDev=chip('g3-dev','Parte se devuelve'),cTem=chip('g3-tem'),cAyu=chip('g3-y','arrastra para girar');
  cTem.innerHTML='<span>Temperatura</span><span class="g3-barra"><i></i></span><b></b><small>aprox., valores didácticos</small>';
  var barra=cTem.querySelector('i'),valor=cTem.querySelector('b');

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
  scene.add(new T.HemisphereLight(0xcfe8ff,0x16352c,0.55));
  var luz=new T.DirectionalLight(0xfff1c2,1.25);luz.position.set(-5,1.5,1.5);scene.add(luz);

  /* ── Tierra (mallas de Blender) ── */
  var tp=pos16(D.t),ti=new Uint16Array(b64(D.ti)),tm=new Uint8Array(b64(D.tm)),nT=tm.length;
  var tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setIndex(new T.BufferAttribute(ti,1));
  var col=new Float32Array(nT*3),colA=new T.BufferAttribute(col,3);tg.setAttribute('color',colA);
  function pinta(w){for(var i=0;i<nT;i++){var tier=tm[i];
    var r=tier?0.30+0.30*w:0.07,g=tier?0.58-0.22*w:0.33-0.04*w,b=tier?0.27-0.07*w:0.62-0.12*w;col[i*3]=r;col[i*3+1]=g;col[i*3+2]=b;}
    colA.needsUpdate=true;}
  pinta(0);tg.computeVertexNormals();
  var tmat=new T.MeshStandardMaterial({vertexColors:true,roughness:0.85,metalness:0,emissive:0xff4a10,emissiveIntensity:0});
  var tierra=new T.Mesh(tg,tmat);scene.add(tierra);
  var ag=new T.BufferGeometry();ag.setAttribute('position',new T.BufferAttribute(pos16(D.a),3));ag.setIndex(new T.BufferAttribute(new Uint16Array(b64(D.ai)),1));ag.computeVertexNormals();
  var amat=new T.MeshBasicMaterial({color:0x7fc8ff,transparent:true,opacity:0.12,depthWrite:false,side:T.FrontSide});
  var atm=new T.Mesh(ag,amat);atm.scale.setScalar(1.35);scene.add(atm);

  /* ── partículas ── */
  var rnd=Math.random;
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);
  gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);var redondo=new T.CanvasTexture(cc);
  function puntos(n,col,tam,op_,vc){
    var gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    if(vc)gg.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));
    var m=new T.PointsMaterial({color:col,size:tam,sizeAttenuation:true,transparent:true,opacity:op_,depthWrite:false,map:redondo,alphaTest:0.02,vertexColors:!!vc});
    var p=new T.Points(gg,m);p.frustumCulled=false;scene.add(p);return p;}
  function unit(){var u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);return [s*Math.cos(a),u,s*Math.sin(a)];}

  /* luz visible: sale de la izquierda (el Sol) y llega a la cara iluminada */
  var NS=64,sol=[];
  function nuevoRayo(r){var a=rnd()*Math.PI*2,rho=0.93*Math.sqrt(rnd());r.y=rho*Math.sin(a);r.z=rho*Math.cos(a);r.xs=-Math.sqrt(Math.max(0.0001,1-rho*rho))-0.01;r.s=0;r.v=0.34+rnd()*0.12;}
  for(var i=0;i<NS;i++){var r={};nuevoRayo(r);r.s=rnd();sol.push(r);}
  var pSol=puntos(NS,0xffe14d,0.11,1);

  /* infrarrojo: sube desde la superficie; una parte rebota en la atmósfera y baja, el resto escapa */
  var NI=110,ir=[];
  function nuevoIR(w,frac){w.d=unit();var o=unit();w.o=[o[0]*0.55,o[1]*0.55,o[2]*0.55];w.ret=rnd()<frac;w.s=0;w.v=0.20+rnd()*0.08;}
  for(i=0;i<NI;i++){var w={};nuevoIR(w,0.4);w.s=rnd();ir.push(w);}
  var pIR=puntos(NI,0xffffff,0.10,1,true);
  var C_SALE=[1,0.58,0.16],C_DEV=[1,0.27,0.27];

  /* moléculas de gas de efecto invernadero (puntos claros en la atmósfera) */
  var NG=56,gas=[];for(i=0;i<NG;i++){var d=unit(),r=1.08+rnd()*0.22;gas.push([d[0]*r,d[1]*r,d[2]*r]);}
  var pGas=puntos(NG,0xe8f4ff,0.085,0.95);
  var ga=pGas.geometry.getAttribute('position');for(i=0;i<NG;i++)ga.setXYZ(i,gas[i][0],gas[i][1],gas[i][2]);ga.needsUpdate=true;

  /* ── estado y cámara ── */
  var niv=op.nivel===undefined?2:op.nivel,a={w:0,fr:0.46,gas:24};
  var vista={th:0.1,ph:1.35,R:5.6},auto=true,visible=true,ultimo=0,t0=0;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir)auto=false;
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0,0);}

  function textos_(){
    var n=NIV[niv];
    cCo2.innerHTML='CO₂: <b>'+n.ppm+' ppm</b> · '+n.nom;
    valor.textContent=n.dts+' °C';
    barra.style.width=(6+n.dt/4*94)+'%';
    cDev.style.opacity=niv===0?0.85:1;
    if(op.alCambiar)op.alCambiar(niv,n);
  }
  function nivel(k){k=Math.max(0,Math.min(4,Math.round(+k||0)));if(k===niv&&t0)return;niv=k;textos_();}

  /* ── entrada ── */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.4,Math.min(2.75,arr.ph-(e.clientY-arr.y)*0.011));});
  function suelta(){arr=null;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.4,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.75,vista.ph+0.15);
    else if(k>='1'&&k<='5'){nivel(+k-1);}else return;e.preventDefault();auto=false;});

  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}return true;}

  var tmpc=new T.Color();
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;t0=t/1000;
    var n=NIV[niv],k=1-Math.pow(0.004,dt),calor=n.dt/4;
    a.w+=(calor-a.w)*k;a.fr+=(n.frac-a.fr)*k;a.gas+=(n.gas-a.gas)*k;
    /* color de la Tierra y de la atmósfera según el calentamiento */
    tmpc.setRGB(0.50+0.50*a.w,0.78-0.17*a.w,1.0-0.57*a.w);amat.color.copy(tmpc);amat.opacity=0.10+0.12*a.w;
    tmat.emissiveIntensity=0.10*a.w;
    {var w=Math.round(a.w*20)/20;if(w!==pinta.u){pinta.u=w;pinta(w);}}
    if(auto&&!reducir){vista.th=0.1+0.45*Math.sin(t0*0.22);}
    tierra.rotation.y=reducir?0:t0*0.05;
    posCam();
    /* luz visible */
    var ps=pSol.geometry.getAttribute('position');
    for(var i=0;i<NS;i++){var r=sol[i];r.s+=dt*r.v;if(r.s>1)nuevoRayo(r);
      ps.setXYZ(i,-3.4+(r.xs+3.4)*r.s,r.y,r.z);}
    ps.needsUpdate=true;
    /* infrarrojo */
    var pi_=pIR.geometry.getAttribute('position'),ci=pIR.geometry.getAttribute('color');
    for(i=0;i<NI;i++){var q=ir[i];q.s+=dt*q.v;if(q.s>1)nuevoIR(q,a.fr);
      var s=q.s,rr,dx=q.d[0],dy=q.d[1],dz=q.d[2],c=C_SALE;
      if(q.ret){rr=1.02+0.33*Math.sin(Math.PI*s);var m=Math.max(0,s-0.5)*2;dx+=q.o[0]*m;dy+=q.o[1]*m;dz+=q.o[2]*m;if(s>0.5)c=C_DEV;}
      else rr=1.02+1.15*s;
      var l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;pi_.setXYZ(i,dx/l*rr,dy/l*rr,dz/l*rr);ci.setXYZ(i,c[0],c[1],c[2]);}
    pi_.needsUpdate=true;ci.needsUpdate=true;
    pGas.geometry.setDrawRange(0,Math.round(a.gas));pGas.rotation.y=t0*0.04;
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  textos_();posCam();requestAnimationFrame(marco);
  return {nivel:nivel,el:cont,actual:function(){return niv;},datos:NIV};
}

if(!document.getElementById('g3-css')){
  var st=document.createElement('style');st.id='g3-css';
  st.textContent=
  '.g3{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.g3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.g3-cv:active{cursor:grabbing}.g3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.g3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.g3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.g3-y{right:10px;bottom:10px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.g3-co2{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.g3-sol{left:10px;top:30%;background:#3a3208;color:#fff3a8;border:1.5px solid #ffe14d}'+
  '.g3-ir{right:10px;top:40%;background:#3a1d08;color:#ffd0a0;border:1.5px solid #ff9429}'+
  '.g3-dev{right:10px;top:calc(40% + 40px);background:#3a0e0e;color:#ffc4c4;border:1.5px solid #ff4545}'+
  '.g3-tem{left:10px;bottom:10px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;max-width:calc(100% - 150px);background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.g3-barra{display:inline-block;width:70px;height:9px;border-radius:5px;background:#1d4a3d;overflow:hidden;vertical-align:middle}'+
  '.g3-barra i{display:block;height:100%;width:6%;background:linear-gradient(90deg,#ffd45c,#ff4545);transition:width .5s}'+
  '.g3-tem small{flex-basis:100%;font-weight:600;font-size:10.5px;color:#cfe8dc}'+
  '@media(max-width:520px){.g3{height:min(58vh,420px);min-height:300px}.g3-co2{max-width:calc(100% - 150px)}.g3-sol{top:24%}.g3-ir{top:34%}.g3-dev{top:calc(34% + 36px)}.g3-chip{padding:4px 8px}}';
  document.head.appendChild(st);
}

window.INVERNADERO3D={montar:montar};
})();
