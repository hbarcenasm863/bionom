/* BioNom · Volumen del cerebro de nuestros antepasados, en 3D (comparación de volúmenes reales).
   Requiere vendor/three.min.js (r149). Uso: HOMI3D.montar(elemento,{datos:[[nombre,cm3,…]…],alElegir:fn(i)}) → {elegir(i)}
   Cada esfera tiene el MISMO VOLUMEN que el cerebro de la especie (V = 4/3·π·r³): es una comparación de tamaño, no la forma real del cerebro.
   El cubo de 10 cm de lado es 1 litro (1000 cm³). El chimpancé actual (≈ 400 cm³) se muestra como referencia, no como antepasado. */
(function(){
var T=window.THREE;if(!T){window.HOMI3D=null;return;}
function rad(v){return Math.cbrt(3*v/(4*Math.PI));}
function montar(el,op){
  var D=op.datos,ref={n:'Chimpancé actual (referencia)',v:400};
  var cont=document.createElement('div');cont.className='h3-w';el.appendChild(cont);
  var vista=document.createElement('div');vista.className='h3-vista';cont.appendChild(vista);
  var cv=document.createElement('canvas');cv.className='h3-cv';cv.tabIndex=0;cv.setAttribute('role','img');
  cv.setAttribute('aria-label','Esferas con el mismo volumen que el cerebro de cada especie, junto a un cubo de un litro. Arrastra para girar.');vista.appendChild(cv);
  var fila=document.createElement('div');fila.className='h3-fila';cont.appendChild(fila);
  var info=document.createElement('div');info.className='h3-info';info.setAttribute('aria-live','polite');cont.appendChild(info);
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});rend.setClearColor(0,0);
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,2,0.1,500);
  sc.add(new T.HemisphereLight(0xffffff,0x9aa8b8,1.0));var dl=new T.DirectionalLight(0xffffff,0.8);dl.position.set(20,40,60);sc.add(dl);
  var grupo=new T.Group();sc.add(grupo);
  var lista=[ref].concat(D.map(function(h){return {n:h[0],v:h[3]};}));
  // cubo de 1 litro
  var cubo=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(10,10,10)),new T.LineBasicMaterial({color:0x334155}));
  var xs=[],x=0,i;
  var esf=[],etq=[];
  var xcub=-17;cubo.position.set(xcub,0,0);grupo.add(cubo);
  var tc=document.createElement('span');tc.className='h3-etq';tc.textContent='1 litro (1000 cm³)';vista.appendChild(tc);etq.push({el:tc,p:new T.Vector3(xcub,-6.5,0)});
  lista.forEach(function(h,k){
    var r=rad(h.v),px=k*19;
    var m=new T.Mesh(new T.SphereGeometry(r,40,24),new T.MeshStandardMaterial({color:k===0?'#9ca3af':'#e58fa3',roughness:0.45,transparent:true,opacity:0.88}));
    m.position.set(px,0,0);m.userData.i=k;grupo.add(m);esf.push(m);
    var s=document.createElement('button');s.type='button';s.className='h3-btn';s.dataset.i=k;s.innerHTML='<b>'+(k===0?'Chimpancé (ref.)':h.n.replace(' («Lucy»)','').replace('Australopithecus','A.').replace('Homo ','H. '))+'</b><br>'+h.v+' cm³';fila.appendChild(s);etq.push({el:s,k:k});
  });
  var sel=1,th=0.35,ph=1.4,R=120,auto=true,sucio=true,visible=true,ult=0;
  function elegir(i,aviso){
    sel=i+1;esf.forEach(function(m,k){m.material.emissive=new T.Color(k===sel?'#ff6b8a':'#000000');m.material.emissiveIntensity=k===sel?0.35:0;});
    etq.forEach(function(e){if(e.k!==undefined){e.el.classList.toggle('on',e.k===sel);e.el.setAttribute('aria-pressed',e.k===sel);}});
    var h=lista[sel];info.innerHTML='<b>'+h.n+'</b>: volumen ≈ '+h.v+' cm³ → una esfera de radio ≈ '+rad(h.v).toFixed(1).replace('.',',')+' cm. '+(sel>0?'Es '+(h.v/400).toFixed(1).replace('.',',')+' veces el cerebro de un chimpancé actual.':'Referencia: los cerebros de los chimpancés actuales miden cerca de 400 cm³; no son antepasados nuestros.');
    sucio=true;if(aviso&&op.alElegir)op.alElegir(i);
  }
  function pos(){var s=Math.sin(ph);cam.position.set(R*s*Math.sin(th),R*Math.cos(ph)*0.4+2,R*s*Math.cos(th));cam.lookAt(54,-2,0);}
  var arr=null;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,th:th,moved:0};auto=false;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;var d=e.clientX-arr.x;arr.moved=Math.max(arr.moved,Math.abs(d));th=arr.th-d*0.006;th=Math.max(-1.2,Math.min(1.2,th));sucio=true;});
  cv.addEventListener('pointerup',function(e){var mv=arr&&arr.moved;arr=null;if(mv>5)return;
    var b=cv.getBoundingClientRect(),rc=new T.Raycaster(),nd=new T.Vector2((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);rc.setFromCamera(nd,cam);
    var h=rc.intersectObjects(esf,false)[0];if(h&&h.object.userData.i>0)elegir(h.object.userData.i-1,true);});
  cv.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){th=Math.max(-1.2,th-.12);sucio=true;}else if(e.key==='ArrowRight'){th=Math.min(1.2,th+.12);sucio=true;}});
  fila.addEventListener('click',function(e){var t=e.target.closest('button');if(t&&t.dataset.i>0)elegir(+t.dataset.i-1,true);else if(t&&t.dataset.i==='0')elegir(-1,false);});
  var dim=false,v3=new T.Vector3();
  function marco(ts){
    if(!cont.isConnected)return;requestAnimationFrame(marco);if(!visible||document.hidden)return;
    var W=vista.clientWidth,H=vista.clientHeight;if(!W||!H)return;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;}
    if(!dim){dim=true;R=Math.max(150,200/Math.max(0.5,Math.min(2.4,W/H)))*(W<560?1.2:1);}
    if(!sucio)return;sucio=false;pos();rend.render(sc,cam);
    etq.forEach(function(e){if(!e.p)return;v3.copy(e.p);grupo.localToWorld(v3);v3.project(cam);e.el.style.left=((v3.x+1)/2*W)+'px';e.el.style.top=((1-v3.y)/2*H)+'px';});
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  elegir(0,false);requestAnimationFrame(marco);
  return {elegir:function(i){elegir(i,false);}};
}
if(!document.getElementById('h3-css')){
  var st=document.createElement('style');st.id='h3-css';
  st.textContent='.h3-fila{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:8px}.h3-btn{min-height:44px;padding:4px 8px;border:1.5px solid #94a3b8;border-radius:10px;background:#fff;color:#0f172a;font:600 .8rem Outfit,system-ui,sans-serif;cursor:pointer;line-height:1.25}.h3-btn.on{background:#0f172a;color:#fff;border-color:#0f172a}.h3-vista{position:relative;height:min(46vh,360px);min-height:240px;background:radial-gradient(circle at 50% 40%,#fff,#e7e3f0 80%);border:1px solid #cbd5e1;border-radius:14px;overflow:hidden}'+
  '.h3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.h3-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.h3-etq{position:absolute;transform:translate(-50%,0);font:600 12.5px Outfit,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.9);border:1px solid #94a3b8;border-radius:7px;padding:3px 7px;white-space:nowrap;cursor:pointer;min-height:24px}.h3-etq.on{background:#0f172a;color:#fff}'+
  '.h3-info{margin-top:8px;font-size:.95rem;line-height:1.5;background:#fdf6f3;border:1px solid #f0d9d0;border-left:5px solid #c2410c;border-radius:10px;padding:10px 12px}';
  document.head.appendChild(st);
}
window.HOMI3D={montar:montar};
})();
