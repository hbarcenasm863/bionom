/* BioNom · «Ficha viva»: la fotosíntesis en un cloroplasto en 3D.
   Requiere three.min.js (r149) y fotosintesis3d-datos.js (generado por herramientas/blender/fotosintesis.py).
   Uso:  var v = FOTOSINTESIS3D.montar(elemento);   v.luz(0..4)   v.co2(0..4)
   - Se gira con el dedo (en el celular solo de lado, para no bloquear el desplazamiento de la página); flechas giran; + y - cambian la luz.
   - La escena reacciona: sin luz (o sin CO2) no pasa nada; con más luz entran más partículas y salen más burbujas de O2.
   - Cada «lote» respeta la ecuación 6 CO2 + 6 H2O → C6H12O6 + 6 O2: entran 6 CO2 y 6 H2O, se forma 1 glucosa y salen 6 O2.
   Las formas son didácticas, no a escala real. */
(function(){
var T=window.THREE,D=window.FOTOSINTESIS3D_DATOS;
if(!T||!D){window.FOTOSINTESIS3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function geo(m){var q=new Int16Array(b64(m.p)),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(new Uint16Array(b64(m.i)),1));g.computeVertexNormals();return g;}

var NIVL=['sin luz','luz muy débil','luz media','luz fuerte','luz muy fuerte'];
var NIVC=['sin CO₂','poco CO₂','CO₂ medio','mucho CO₂','CO₂ al máximo'];
var CAP=160;

function montar(cont,op){
  op=op||{};
  cont.classList.add('f3');
  var cv=document.createElement('canvas');cv.className='f3-cv';cv.tabIndex=0;
  cv.setAttribute('role','img');cv.setAttribute('aria-label','Cloroplasto en 3D haciendo fotosíntesis. Arrastra para girarlo; con las flechas lo giras y con más y menos cambias la luz.');
  cont.appendChild(cv);
  function chip(cl,txt){var e=document.createElement('div');e.className='f3-chip '+cl;if(txt)e.innerHTML=txt;cont.appendChild(e);return e;}
  var chL=chip('f3-l','Luz'),chC=chip('f3-c','CO₂ entra'),chH=chip('f3-h','H₂O entra'),chO=chip('f3-o','O₂ sale'),chG=chip('f3-g','Glucosa: 0');
  var cEst=chip('f3-e'),cEq=chip('f3-q','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂'),cAyu=chip('f3-y','arrastra para girar');
  var proy=[[chL,new T.Vector3(-2.7,2.7,0)],[chC,new T.Vector3(-3.3,0.25,0)],[chH,new T.Vector3(0.1,-2.55,0)],[chO,new T.Vector3(1.9,2.75,0)],[chG,new T.Vector3(-0.3,-0.85,0.85)]];

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luzD=new T.DirectionalLight(0xfff2c4,1.1);luzD.position.set(-3,4,4);scene.add(luzD);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.4);luz2.position.set(3,-1,-2);scene.add(luz2);
  var raiz=new T.Group();scene.add(raiz);

  /* cloroplasto: membrana doble (dos cáscaras transparentes), estroma, granas y tubos */
  var gEnv=geo(D.env);
  var mEnvE=new T.MeshStandardMaterial({color:0x6fe0a0,transparent:true,opacity:0.16,roughness:0.3,depthWrite:false,side:T.DoubleSide});
  var envE=new T.Mesh(gEnv,mEnvE);raiz.add(envE);
  var envI=new T.Mesh(gEnv,new T.MeshStandardMaterial({color:0xb6f08a,transparent:true,opacity:0.14,roughness:0.3,depthWrite:false,side:T.DoubleSide}));envI.scale.setScalar(0.93);raiz.add(envI);
  var mGr=new T.MeshStandardMaterial({color:0x2e9a5a,roughness:0.45,emissive:0x0a3b1a,emissiveIntensity:0.4});
  var gd=geo(D.disco),NI=0;D.grana.forEach(function(g){NI+=g[3];});
  var inst=new T.InstancedMesh(gd,mGr,NI),m4=new T.Matrix4(),q0=new T.Quaternion(),k=0;
  D.grana.forEach(function(g){for(var i=0;i<g[3];i++){var y=g[1]+(i-(g[3]-1)/2)*0.062;
    m4.compose(new T.Vector3(g[0],y,g[2]),q0,new T.Vector3(0.17,0.034,0.17));inst.setMatrixAt(k++,m4);}});
  raiz.add(inst);
  var lam=new T.Mesh(geo(D.lam),new T.MeshStandardMaterial({color:0x58c47f,roughness:0.5,emissive:0x0a3b1a,emissiveIntensity:0.3}));raiz.add(lam);

  /* sol y rayos */
  var sol=new T.Mesh(new T.SphereGeometry(0.34,24,16),new T.MeshBasicMaterial({color:0xffd45c}));sol.position.set(-2.7,3.3,0);scene.add(sol);
  var rayos=[],mRayo=new T.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:0,depthWrite:false});
  for(var r=0;r<5;r++){var a=new T.Vector3(-2.7,3.3,0),b=new T.Vector3(-1.2+r*0.55,0.6-r*0.05,(r-2)*0.3),d=b.clone().sub(a),L=d.length();
    var cy=new T.Mesh(new T.CylinderGeometry(0.035,0.035,L,6),mRayo);cy.position.copy(a.clone().add(b).multiplyScalar(0.5));
    cy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());scene.add(cy);rayos.push(cy);}

  /* partículas: CO2 (blanco), H2O (azul), O2 (rojo claro), glucosa (amarillo) */
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);var redondo=new T.CanvasTexture(cc);
  function puntos(col,tam,n){var gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    var m=new T.PointsMaterial({color:col,size:tam,sizeAttenuation:true,transparent:true,opacity:0.95,depthWrite:false,map:redondo,alphaTest:0.02});
    var p=new T.Points(gg,m);p.frustumCulled=false;scene.add(p);return p;}
  var pC=puntos(0xf2f2f2,0.17,CAP),pH=puntos(0x7fd0ff,0.17,CAP),pO=puntos(0xff9a9a,0.26,CAP),pG=puntos(0xffd45c,0.24,60);

  var rnd=Math.random,luz=op.luz===undefined?2:op.luz,co2=op.co2===undefined?3:op.co2;
  var parts=[],lotes=[],GL=[],nGlu=0,nO2=0,nCO2=0,nH2O=0,acum=0,Tt=0,sucio=true;
  function V(x,y,z){return new T.Vector3(x,y,z);}
  function lote(){
    var fin=Tt+3.0,i;
    for(i=0;i<6;i++){var d=rnd()*0.7;
      parts.push({k:0,t:Tt+d,dur:2.3,a:V(-4.2+rnd()*0.6,(rnd()-.5)*1.6,(rnd()-.5)*1.6),b:V((rnd()-.5)*1.4,-0.1-rnd()*0.15,(rnd()-.5)*0.9)});
      parts.push({k:1,t:Tt+d,dur:2.3,a:V((rnd()-.5)*2.2,-3.3-rnd()*0.4,(rnd()-.5)*1.4),b:V((rnd()-.5)*1.4,0.05+rnd()*0.1,(rnd()-.5)*0.9)});}
    lotes.push(fin);
  }
  function resuelve(){
    nCO2+=6;nH2O+=6;nGlu++;nO2+=6;
    if(GL.length<40)GL.push(V((rnd()-.5)*2.4,-0.55-rnd()*0.25,(rnd()-.5)*1.0));
    for(var i=0;i<6;i++){var g=D.grana[Math.floor(rnd()*D.grana.length)];
      parts.push({k:2,t:Tt+rnd()*0.6,dur:2.6,a:V(g[0],g[1]+0.35,g[2]),b:V(g[0]*1.2+(rnd()-.5)*1.4,3.4+rnd()*0.3,(rnd()-.5)*1.6),w:rnd()*6.28});}
    chG.innerHTML='Glucosa: <b>'+nGlu+'</b>';
    cEst.innerHTML=texto();if(op.alCambiar)op.alCambiar({lotes:nGlu,co2:nCO2,h2o:nH2O,glucosa:nGlu,o2:nO2});
  }
  function texto(){
    var e=(luz===0?'Sin luz: la fotosíntesis se detiene':(co2===0?'Sin CO₂: la fotosíntesis se detiene':NIVL[luz]+' · '+NIVC[co2]));
    return e+(nGlu?' · usados '+nCO2+' CO₂ y '+nH2O+' H₂O → '+nGlu+' glucosa y '+nO2+' O₂':'');
  }
  function fijar(){cEst.innerHTML=texto();sucio=true;}
  function setLuz(v){luz=Math.max(0,Math.min(4,Math.round(+v||0)));fijar();}
  function setCo2(v){co2=Math.max(0,Math.min(4,Math.round(+v||0)));fijar();}

  var vista={th:0.35,ph:1.35,R:8.6},auto=true,visible=true,ultimo=0,tFrame=0;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir)auto=false;
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0.1,0);}

  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.5,Math.min(2.6,arr.ph-(e.clientY-arr.y)*0.011));sucio=true;});
  function suelta(){arr=null;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var kk=e.key;
    if(kk==='ArrowLeft')vista.th-=0.2;else if(kk==='ArrowRight')vista.th+=0.2;else if(kk==='ArrowUp')vista.ph=Math.max(0.5,vista.ph-0.15);else if(kk==='ArrowDown')vista.ph=Math.min(2.6,vista.ph+0.15);
    else if(kk==='+'||kk==='='){setLuz(luz+1);if(op.alCambiar)op.alCambiar({luz:luz});}else if(kk==='-'){setLuz(luz-1);if(op.alCambiar)op.alCambiar({luz:luz});}else return;
    e.preventDefault();auto=false;sucio=true;});

  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}return true;}

  var tmp=new T.Vector3();
  function ubica(){var W=cont.clientWidth,H=cont.clientHeight;
    proy.forEach(function(p){tmp.copy(p[1]).project(cam);var x=(tmp.x*0.5+0.5)*W,y=(-tmp.y*0.5+0.5)*H,w=p[0].offsetWidth,h=p[0].offsetHeight;
      x=Math.max(4,Math.min(W-w-4,x-w/2));y=Math.max(46,Math.min(H-h-44,y-h/2));p[0].style.transform='translate('+x+'px,'+y+'px)';});}
  function suave(u){return u*u*(3-2*u);}

  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;tFrame=t/1000;Tt+=dt;
    /* tasa de lotes por segundo: 0 sin luz o sin CO2; sube con las dos */
    var tasa=(luz>0&&co2>0)?0.13*luz*(0.35+0.65*co2/4):0;
    if(tasa>0&&parts.length<CAP-30){acum+=dt*tasa;while(acum>=1){acum-=1;lote();}}
    while(lotes.length&&lotes[0]<=Tt){lotes.shift();resuelve();}
    var kk=luz/4,pulso=reducir?1:0.85+0.15*Math.sin(tFrame*3);
    mRayo.opacity=kk*0.32*pulso;rayos.forEach(function(c){c.visible=luz>0;});
    sol.scale.setScalar(0.7+0.5*kk);sol.material.color.setRGB(1,0.72+0.2*kk,0.25+0.15*kk);
    mGr.emissiveIntensity=0.2+0.9*kk*pulso;mGr.emissive.setRGB(0.08+0.1*kk,0.3+0.3*kk,0.1);
    if(auto&&!reducir)vista.th=0.35+0.5*Math.sin(tFrame*0.25);
    posCam();
    /* partículas */
    var P=[pC,pH,pO],n=[0,0,0],arrs=[pC.geometry.getAttribute('position'),pH.geometry.getAttribute('position'),pO.geometry.getAttribute('position')];
    var vivas=[];
    for(var i=0;i<parts.length;i++){var p=parts[i],u=(Tt-p.t)/p.dur;
      if(u>=1)continue;vivas.push(p);if(u<0)continue;
      var s=suave(u),x=p.a.x+(p.b.x-p.a.x)*s,y=p.a.y+(p.b.y-p.a.y)*s,z=p.a.z+(p.b.z-p.a.z)*s;
      if(p.k===2){x+=0.10*Math.sin(tFrame*3+p.w+u*6);z+=0.08*Math.cos(tFrame*2.5+p.w);}
      arrs[p.k].setXYZ(n[p.k]++,x,y,z);}
    parts=vivas;
    for(i=0;i<3;i++){arrs[i].needsUpdate=true;P[i].geometry.setDrawRange(0,n[i]);}
    var ag=pG.geometry.getAttribute('position');for(i=0;i<GL.length;i++)ag.setXYZ(i,GL[i].x,GL[i].y,GL[i].z);ag.needsUpdate=true;pG.geometry.setDrawRange(0,GL.length);
    rend.render(scene,cam);ubica();
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  fijar();posCam();requestAnimationFrame(marco);
  return {luz:setLuz,co2:setCo2,el:cont,estado:function(){return {luz:luz,co2:co2,lotes:nGlu,co2Usado:nCO2,h2oUsado:nH2O,glucosa:nGlu,o2:nO2};}};
}

if(!document.getElementById('g3-css')){
  var st=document.createElement('style');st.id='g3-css';
  st.textContent=
  '.g3,.f3{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.g3-cv,.f3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.g3-cv:active,.f3-cv:active{cursor:grabbing}.g3-cv:focus-visible,.f3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.g3-chip,.f3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.g3 .btn-pantalla,.f3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.g3-a{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.g3-c{left:10px;bottom:44px;background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.g3-t{right:10px;top:64px;color:#0f172a;border:2px solid #0f172a;box-shadow:3px 3px 0 #0f172a;text-transform:uppercase;letter-spacing:.04em}'+
  '.g3-y{right:10px;bottom:10px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.g3-leyenda{position:absolute;left:10px;bottom:10px;display:flex;gap:12px;font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none}'+
  '.g3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '@media(max-width:520px){.g3,.f3{height:min(58vh,420px);min-height:300px}}';
  document.head.appendChild(st);
}
if(!document.getElementById('f3-css')){
  var s2=document.createElement('style');s2.id='f3-css';
  s2.textContent=
  '.f3-chip{left:0;top:0;white-space:nowrap}'+
  '.f3-l{background:#3a2f06;color:#fff3c4;border:1.5px solid #ffd45c}.f3-c{background:#1b2a2a;color:#f2f2f2;border:1.5px solid #d5d5d5}'+
  '.f3-h{background:#0e2f45;color:#d9f0ff;border:1.5px solid #7fd0ff}.f3-o{background:#451616;color:#ffe0e0;border:1.5px solid #ff9a9a}'+
  '.f3-g{background:#3a2f06;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.f3-e{left:10px!important;top:12px!important;white-space:normal;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.f3-q{left:10px!important;bottom:10px!important;top:auto!important;background:#0f2f27;color:#fff;border:1.5px solid #5bd1a8;font-size:clamp(12px,2.2vw,15px)}'+
  '.f3-y{right:10px;left:auto;top:auto;bottom:12px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '@media(max-width:520px){.f3-y{display:none}.f3-q{max-width:calc(100% - 20px)}}';
  document.head.appendChild(s2);
}
window.FOTOSINTESIS3D={montar:montar};
})();
