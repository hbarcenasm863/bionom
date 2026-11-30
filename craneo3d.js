/* BioNom · Cráneos de homininos en 3D (escaneos y reconstrucciones de terceros, licencia CC BY; créditos en homi3d-datos.js).
   Requiere vendor/three.min.js (r149) y homi3d-datos.js (generado por herramientas/blender/homininos.py).
   Uso: CRANEO3D.montar(elemento,{ids:['sahel',…],nombres:[…],alElegir:fn(i)}) → {elegir(i)}
   Todos los cráneos se muestran del MISMO tamaño (20 cm de largo máximo): el tamaño real del cerebro está en la tarjeta y en la comparación de volúmenes. */
(function(){
var T=window.THREE,D=window.HOMI3D_DATOS;if(!T||!D){window.CRANEO3D=null;return;}
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
var GEO={};
function geo(id){if(GEO[id])return GEO[id];var p=D[id],pos=new Int16Array(b64(p.p)),idx=new Uint16Array(b64(p.i)),f=new Float32Array(pos.length);for(var i=0;i<pos.length;i++)f[i]=pos[i]/1000;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return(GEO[id]=g);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function montar(el,op){
  var ids=op.ids,cont=document.createElement('div');cont.className='c3d-w';el.appendChild(cont);
  var vista=document.createElement('div');vista.className='c3d-vista';cont.appendChild(vista);
  var cv=document.createElement('canvas');cv.className='c3d-cv';cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','Cráneo en 3D. Arrastra o usa las flechas para girar, más y menos para acercar.');vista.appendChild(cv);
  var barra=document.createElement('div');barra.className='c3d-bar';vista.appendChild(barra);
  function bt(t,tit,fn){var b=document.createElement('button');b.type='button';b.textContent=t;b.title=tit;b.setAttribute('aria-label',tit);b.addEventListener('click',fn);barra.appendChild(b);return b;}
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});rend.setClearColor(0,0);
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1.4,0.1,200);
  sc.add(new T.HemisphereLight(0xffffff,0x8e9bb0,0.55));var dl=new T.DirectionalLight(0xffffff,0.55);dl.position.set(20,-30,40);sc.add(dl);var dl2=new T.DirectionalLight(0xffe9d0,0.35);dl2.position.set(-20,30,-10);sc.add(dl2);
  var mat=new T.MeshStandardMaterial({color:'#e9dfc8',roughness:0.7,metalness:0,side:T.DoubleSide});
  var mesh=new T.Mesh(geo(ids[0]),mat);sc.add(mesh);
  var cred=document.createElement('div');cred.className='c3d-cred';cont.appendChild(cred);
  var vi={th:-1.1,ph:1.4,R:44},auto=true,sucio=true,visible=true,ult=0,sel=0;
  var bG=bt('⟳ Girar','Giro automático',function(){auto=!auto;bG.classList.toggle('on',auto);bG.setAttribute('aria-pressed',auto);});bG.setAttribute('aria-pressed','true');bG.classList.add('on');
  bt('＋','Acercar',function(){vi.R=Math.max(20,vi.R/1.2);sucio=true;});bt('－','Alejar',function(){vi.R=Math.min(90,vi.R*1.2);sucio=true;});
  bt('⌂','Restablecer la vista',function(){vi.th=-1.1;vi.ph=1.4;vi.R=44;sucio=true;});
  var tl=document.createElement('input');tl.type='range';tl.min=20;tl.max=290;tl.value=Math.round(vi.ph*100);tl.className='c3d-tilt';tl.setAttribute('aria-label','Inclinación vertical (en pantallas táctiles)');tl.addEventListener('input',function(){vi.ph=tl.value/100;sucio=true;});barra.appendChild(tl);
  function elegir(i,aviso){
    sel=i;var p=D[ids[i]];mesh.geometry=geo(ids[i]);
    cred.innerHTML='<b>'+esc(op.nombres[i])+'</b> · '+esc(p.autor)+(p.anio?' ('+esc(p.anio)+')':' (s. f.)')+'. <i>'+esc(p.titulo)+'</i> [Modelo 3D]. Sketchfab. <a href="'+esc(p.url)+'" rel="noopener">'+esc(p.url)+'</a>. Licencia <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">'+esc(p.lic)+'</a>. Simplificado y reorientado con Blender; mostrado al mismo tamaño que los demás.';
    cv.setAttribute('aria-label','Cráneo de '+op.nombres[i]+' en 3D. Arrastra o usa las flechas para girar, más y menos para acercar.');
    sucio=true;if(aviso&&op.alElegir)op.alElegir(i);
  }
  var ptrs=new Map(),arr=null,p0=0,R0=0,tac=false;
  function pos(){var s=Math.sin(vi.ph);cam.position.set(vi.R*s*Math.cos(vi.th),vi.R*s*Math.sin(vi.th),vi.R*Math.cos(vi.ph));cam.up.set(0,0,1);cam.lookAt(0,0,0);}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});tac=e.pointerType==='touch';
    if(ptrs.size===1)arr={x:e.clientX,y:e.clientY,th:vi.th,ph:vi.ph};else if(ptrs.size===2){var q=Array.from(ptrs.values());p0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);R0=vi.R;arr=null;}auto=false;bG.classList.remove('on');});
  cv.addEventListener('pointermove',function(e){if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){var q=Array.from(ptrs.values()),d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(p0){vi.R=Math.max(20,Math.min(90,R0*p0/d));sucio=true;}return;}
    if(!arr)return;vi.th=arr.th-(e.clientX-arr.x)*0.009;if(!tac)vi.ph=Math.max(0.2,Math.min(2.9,arr.ph-(e.clientY-arr.y)*0.009));sucio=true;});
  function fin(e){ptrs.delete(e.pointerId);if(ptrs.size===1){var q=Array.from(ptrs.values())[0];arr={x:q.x,y:q.y,th:vi.th,ph:vi.ph};}else arr=null;}
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();vi.R=Math.max(20,Math.min(90,vi.R*(e.deltaY>0?1.1:1/1.1)));sucio=true;},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key,h=true;if(k==='ArrowLeft')vi.th-=.15;else if(k==='ArrowRight')vi.th+=.15;else if(k==='ArrowUp')vi.ph=Math.max(.2,vi.ph-.12);else if(k==='ArrowDown')vi.ph=Math.min(2.9,vi.ph+.12);else if(k==='+'||k==='=')vi.R=Math.max(20,vi.R/1.15);else if(k==='-')vi.R=Math.min(90,vi.R*1.15);else h=false;if(h){e.preventDefault();auto=false;bG.classList.remove('on');sucio=true;}});
  var redu=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(redu){auto=false;bG.classList.remove('on');}
  function marco(ts){
    if(!cont.isConnected)return;requestAnimationFrame(marco);if(!visible||document.hidden)return;
    var W=vista.clientWidth,H=vista.clientHeight;if(!W||!H)return;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;}
    var dt=Math.min(0.05,(ts-ult)/1000||0.016);ult=ts;if(auto&&!redu){vi.th+=dt*0.3;sucio=true;}
    if(!sucio)return;sucio=false;pos();rend.render(sc,cam);}
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  elegir(0,false);requestAnimationFrame(marco);
  return {elegir:function(i){elegir(i,false);}};
}
if(!document.getElementById('c3d-css')){
  var st=document.createElement('style');st.id='c3d-css';
  st.textContent='.c3d-vista{position:relative;height:min(52vh,420px);min-height:280px;background:radial-gradient(circle at 50% 40%,#fff,#e6e3f0 80%);border:1px solid #cbd5e1;border-radius:14px;overflow:hidden}'+
  '.c3d-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.c3d-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.c3d-bar{position:absolute;top:8px;left:8px;display:flex;gap:5px}.c3d-bar button{font:600 12px Outfit,system-ui,sans-serif;padding:5px 10px;min-height:44px;min-width:44px;border-radius:8px;border:1px solid #94a3b8;background:rgba(255,255,255,.93);color:#0f172a;cursor:pointer}.c3d-bar button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.c3d-tilt{display:none}@media(pointer:coarse){.c3d-tilt{display:block;width:110px;min-height:44px}}'+
  '.c3d-cred{margin-top:8px;font-size:.85rem;line-height:1.5;color:#334155}.c3d-cred a{color:#0e7490}';
  document.head.appendChild(st);
}
window.CRANEO3D={montar:montar};
})();
