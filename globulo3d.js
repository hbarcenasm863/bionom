/* BioNom · «Ficha viva»: el glóbulo rojo y la ósmosis en 3D.
   Requiere three.min.js (r149) y globulo3d-datos.js (generado por herramientas/blender/globulo.py).
   Uso:  var v = GLOBULO3D.montar(elemento, {textos:SAL});   v.nivel(0..4)   (0 agua destilada … 2 suero 0,9 % … 4 agua de mar)
   - Se gira con el dedo (en el celular solo de lado, para no bloquear el desplazamiento de la página).
   - Cada nivel cambia: la forma de la célula (disco, hinchada, arrugada), las partículas de sal de afuera,
     el agua que entra o sale (puntos azules) y los rótulos. Las formas son didácticas, no a escala real. */
(function(){
var T=window.THREE,D=window.GLOBULO3D_DATOS;
if(!T||!D){window.GLOBULO3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function forma(k){var q=new Int16Array(b64(D[k])),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;return f;}
function normales(pos,idx){var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return g.getAttribute('normal').array.slice();}

/* niveles: 0 agua destilada · 1 poca sal · 2 isotónico · 3 bastante sal · 4 agua de mar */
var NIV=[
 {h:1.00,c:0,esc:1.12,sal:0, agua:1.0,  conc:'0 %',  tipo:'hipotónico',cel:'a punto de reventar (lisis)'},
 {h:0.62,c:0,esc:1.03,sal:14,agua:0.6,  conc:'0,3 %',tipo:'hipotónico',cel:'hinchado'},
 {h:0,   c:0,esc:1,   sal:40,agua:0,    conc:'0,9 %',tipo:'isotónico', cel:'forma normal (disco bicóncavo)'},
 {h:0,   c:0.62,esc:1,sal:95,agua:-0.6, conc:'3 %',  tipo:'hipertónico',cel:'arrugado (crenado)'},
 {h:0,   c:1.00,esc:1,sal:140,agua:-1.0,conc:'3,5 %',tipo:'hipertónico',cel:'muy arrugado'}
];
var COLOR={'hipotónico':'#8fd3ff','isotónico':'#b6f08a','hipertónico':'#ffb3c7'};

function montar(cont,op){
  op=op||{};
  var textos=op.textos||window.SAL||null;
  cont.classList.add('g3-caja');
  var cv=document.createElement('canvas');cv.className='g3-cv';cv.tabIndex=0;
  cv.setAttribute('role','img');cv.setAttribute('aria-label','Glóbulo rojo en 3D. Arrastra para girarlo; cambia la sal del agua para ver cómo reacciona.');
  cont.appendChild(cv);
  function chip(cl){var e=document.createElement('div');e.className='g3-chip '+cl;cont.appendChild(e);return e;}
  var cAfuera=chip('g3-a'),cCel=chip('g3-c'),cTip=chip('g3-t'),cAyu=chip('g3-y');
  cAyu.textContent='arrastra para girar';
  var pie=document.createElement('div');pie.className='g3-leyenda';
  pie.innerHTML='<span><i style="background:#7fd0ff"></i>agua</span><span><i style="background:#fff"></i>sal</span>';cont.appendChild(pie);

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,50);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luz=new T.DirectionalLight(0xffffff,1.15);luz.position.set(2.5,3,4);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.5);luz2.position.set(-3,-1,-2);scene.add(luz2);

  /* ── la célula: una malla con dos formas «morph» (hinchada y arrugada) ── */
  var idx=new Uint16Array(b64(D.i)),p0=forma('normal'),p1=forma('hinchado'),p2=forma('crenado');
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p0,3));g.setIndex(new T.BufferAttribute(idx,1));
  g.setAttribute('normal',new T.BufferAttribute(normales(p0,idx),3));
  function delta(p,q,nq,n0){var d=new Float32Array(p.length),dn=new Float32Array(p.length);for(var i=0;i<p.length;i++){d[i]=q[i]-p[i];dn[i]=nq[i]-n0[i];}return [new T.BufferAttribute(d,3),new T.BufferAttribute(dn,3)];}
  var n0=g.getAttribute('normal').array,n1=normales(p1,idx),n2=normales(p2,idx),d1=delta(p0,p1,n1,n0),d2=delta(p0,p2,n2,n0);
  g.morphAttributes.position=[d1[0],d2[0]];g.morphAttributes.normal=[d1[1],d2[1]];g.morphTargetsRelative=true;
  var mat=new T.MeshStandardMaterial({color:0xe0383a,roughness:0.32,metalness:0.02,emissive:0x4a0707,emissiveIntensity:0.55,side:T.DoubleSide});
  var cel=new T.Mesh(g,mat);cel.morphTargetInfluences=[0,0];scene.add(cel);
  var halo=new T.Mesh(new T.SphereGeometry(1.2,32,16),new T.MeshBasicMaterial({color:0x9fe0ff,transparent:true,opacity:0.06,depthWrite:false}));scene.add(halo);

  /* ── partículas: sal (afuera, fija casi quieta) y agua (cruza la membrana) ── */
  var NS=150,NA=70,rnd=Math.random;
  function dirAl(){var u=rnd()*2-1,a=rnd()*Math.PI*2,s=Math.sqrt(1-u*u);return [s*Math.cos(a),u,s*Math.sin(a)];}
  var sal=[],agua=[];
  for(var i=0;i<NS;i++){var d=dirAl(),r=1.55+rnd()*1.35;sal.push({d:d,r:r,w:(rnd()-.5)*0.25,ph:rnd()*6.28});}
  for(i=0;i<NA;i++)agua.push({d:dirAl(),t:rnd(),v:0.55+rnd()*0.35,sg:rnd()<.5?1:-1});
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);var redondo=new T.CanvasTexture(cc);
  function puntos(n,col,tam,op){
    var gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    var m=new T.PointsMaterial({color:col,size:tam,sizeAttenuation:true,transparent:true,opacity:op,depthWrite:false,map:redondo,alphaTest:0.02});
    var p=new T.Points(gg,m);p.frustumCulled=false;scene.add(p);return p;}
  var pSal=puntos(NS,0xffffff,0.10,0.95),pAgua=puntos(NA,0x7fd0ff,0.16,0.95);

  /* ── estado y cámara ── */
  var niv=op.nivel===undefined?2:op.nivel,act={h:0,c:0,esc:1,sal:40,agua:0};
  var vista={th:0.95,ph:1.25,R:5.4},auto=true,interac=false,visible=true,sucio=true,ultimo=0,t0=0;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir)auto=false;
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0,0);}

  function textos_(){
    var n=NIV[niv],s=textos&&textos[niv];
    cAfuera.innerHTML='afuera <b>'+n.conc+'</b> de sal · medio '+n.tipo;
    cCel.innerHTML='glóbulo rojo: '+(s&&s.gr?s.gr[0].replace(/^[^\wÁÉÍÓÚáéíóúñ]+/,'').toLowerCase():n.cel);
    cTip.textContent=n.tipo;cTip.style.background=COLOR[n.tipo];
    if(op.alCambiar)op.alCambiar(niv,n);
  }
  function nivel(k){k=Math.max(0,Math.min(4,+k||0));if(k===niv&&t0)return;niv=k;textos_();sucio=true;}

  /* ── entrada: arrastrar gira (en táctil solo de lado) ── */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;interac=true;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.35,Math.min(2.8,arr.ph-(e.clientY-arr.y)*0.011));sucio=true;});
  function suelta(){arr=null;interac=false;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.35,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.8,vista.ph+0.15);else return;e.preventDefault();auto=false;sucio=true;});

  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}return true;}

  var tmp=new T.Vector3();
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;t0=t/1000;
    var n=NIV[niv],k=1-Math.pow(0.002,dt);
    act.h+=(n.h-act.h)*k;act.c+=(n.c-act.c)*k;act.esc+=(n.esc-act.esc)*k;act.agua+=(n.agua-act.agua)*k;
    cel.morphTargetInfluences[0]=act.h;cel.morphTargetInfluences[1]=act.c;
    var lat=n.h>=1?1+0.03*Math.sin(t0*9):1;                               // a punto de reventar: tiembla
    cel.scale.setScalar(act.esc*lat);halo.scale.setScalar(act.esc*1.05);
    mat.color.setRGB(0.88-0.10*act.c+0.06*act.h,0.22+0.22*act.h,0.23+0.16*act.h-0.06*act.c);
    if(auto&&!reducir)vista.th+=dt*0.28;
    cel.rotation.y=0;posCam();
    /* sal de afuera: cuántas se ven depende de la concentración */
    var ns=Math.round(NS*n.sal/140),a=pSal.geometry.getAttribute('position');
    for(var i=0;i<NS;i++){var s=sal[i],vis=i<ns,r=vis?s.r:0.001,ph=t0*s.w+s.ph;
      var x=s.d[0]*Math.cos(ph)-s.d[2]*Math.sin(ph),z=s.d[0]*Math.sin(ph)+s.d[2]*Math.cos(ph);
      a.setXYZ(i,x*r,s.d[1]*r,z*r);}
    a.needsUpdate=true;pSal.geometry.setDrawRange(0,NS);
    /* agua: hacia adentro si afuera hay poca sal; hacia afuera si hay mucha; igual en las dos direcciones si es isotónico */
    var aw=pAgua.geometry.getAttribute('position'),rc=0.95*act.esc,fl=act.agua;
    for(i=0;i<NA;i++){var w=agua[i];w.t+=dt*w.v*0.5;if(w.t>1)w.t-=1;
      var dir=Math.abs(fl)<0.05?w.sg:(fl>0?1:-1),act_=Math.abs(fl)<0.05?0.55:Math.min(1,Math.abs(fl)*1.1)*(i<NA*Math.min(1,Math.abs(fl)+0.35)?1:0.0);
      var q=dir>0?1-w.t:w.t,rr=rc+0.15+q*(2.1-rc);
      if(act_===0){aw.setXYZ(i,0,0,0);continue;}
      aw.setXYZ(i,w.d[0]*rr,w.d[1]*rr,w.d[2]*rr);}
    aw.needsUpdate=true;
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  textos_();posCam();requestAnimationFrame(marco);
  return {nivel:nivel,el:cont,actual:function(){return niv;}};
}

if(!document.getElementById('g3-css')){
  var st=document.createElement('style');st.id='g3-css';
  st.textContent=
  '.g3-caja{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.g3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.g3-cv:active{cursor:grabbing}.g3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.g3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.g3-caja .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.g3-a{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.g3-c{left:10px;bottom:44px;background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.g3-t{right:10px;top:64px;color:#0f172a;border:2px solid #0f172a;box-shadow:3px 3px 0 #0f172a;text-transform:uppercase;letter-spacing:.04em}'+
  '.g3-y{right:10px;bottom:10px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.g3-leyenda{position:absolute;left:10px;bottom:10px;display:flex;gap:12px;font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none}'+
  '.g3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '@media(max-width:520px){.g3-caja{height:min(58vh,420px);min-height:300px}}';
  document.head.appendChild(st);
}

window.GLOBULO3D={montar:montar};
})();
