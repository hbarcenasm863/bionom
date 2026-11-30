/* BioNom · Desarrollo embrionario humano en 3D, con modelos hechos en Blender (herramientas/blender/embrion.py).
   Requiere vendor/three.min.js (r149) y embrion3d-datos.js.
   Uso: EMBRION3D.montar(elemento)   →  {etapa(i)}
   Quince etapas, del cigoto al feto de 40 semanas. Cada modelo está normalizado: el tamaño REAL va en el rótulo y en la barra de tamaño (escala logarítmica). */
(function(){
var T=window.THREE,D=window.EMBRION3D_DATOS;
if(!T||!D){window.EMBRION3D=null;return;}
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
var GEO={};
function geo(id,i){var k=id+'#'+i;if(GEO[k])return GEO[k];var p=D[id].partes[i],pos=new Int16Array(b64(p.p)),idx=new Uint16Array(b64(p.i)),f=new Float32Array(pos.length);
  for(var j=0;j<pos.length;j++)f[j]=pos[j]/8000;var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return(GEO[k]=g);}

/* [id, título, edad, tamaño en mm (cráneo-nalga o diámetro), tamaño en texto, texto, escala de cámara] */
var ETAPAS=[
 ['cigoto','Cigoto','Día 1 tras la fecundación (final de la semana 2 del embarazo)',0.12,'0,12 mm (un punto casi invisible a simple vista)','Una sola célula que tendrá 46 cromosomas: 23 del óvulo y 23 del espermatozoide. Los dos núcleos (pronúcleos) se acercan; sus cromosomas se juntarán al preparar la primera división. La zona pelúcida la protege mientras baja por la trompa de Falopio. Los cuerpos polares son restos de la división del óvulo.'],
 ['c2','2 células','Día 1,5 tras la fecundación',0.12,'≈ 0,12 mm (no crece: se divide)','Primera división por mitosis. Cada célula (blastómera) es más pequeña, pero el conjunto mide lo mismo que el cigoto: en esta etapa el embrión se parte sin aumentar de tamaño.'],
 ['c4','4 células','Día 2',0.12,'≈ 0,12 mm','Cuatro blastómeras. Todas pueden, por ahora, dar origen a cualquier tejido (son totipotentes: «pueden formar todo»).'],
 ['c8','8 células','Día 3',0.12,'≈ 0,12 mm','Ocho células, cada una con su núcleo. A partir de aquí se pegan unas a otras (compactación). Siguen dentro de la zona pelúcida y avanzan hacia el útero.'],
 ['morula','Mórula','Día 4',0.14,'≈ 0,14 mm','Una bolita maciza de 16 a 32 células, parecida a una mora. Las de afuera ya empiezan a diferenciarse de las de adentro.'],
 ['blastocisto','Blastocisto','Día 5 a 7 (semana 3 del embarazo)',0.2,'≈ 0,2 mm','En los humanos la blástula se llama <b>blastocisto</b>: una esfera hueca de unas 100 células. Tiene el <b>trofoblasto</b> (capa externa, formará la placenta), una <b>cavidad</b> con líquido y la <b>masa celular interna</b> (formará el embrión). Sale de la zona pelúcida y hacia el día 6 a 7 se implanta en el endometrio (la pared del útero).'],
 ['gastrula','Disco trilaminar (gástrula)','Días 15 a 19 tras la fecundación (semana 4 del embarazo)',0.5,'≈ 0,5 mm (estadios de Carnegie 7 y 8)','La gástrula: se forman las tres capas que originarán todos los órganos. <b>Ectodermo</b> (piel y sistema nervioso), <b>mesodermo</b> (músculos, huesos, corazón) y <b>endodermo</b> (intestino, pulmones, hígado). Arriba queda la cavidad amniótica y abajo el saco vitelino. Aquí las capas se dibujan separadas para verlas; en realidad están pegadas formando un disco.'],
 ['emb4','Embrión en C','Entre las semanas 4 y 5 tras la fecundación (semanas 6 a 7 del embarazo)',4,'≈ 3 a 5 mm (estadios de Carnegie 12 a 14; como una semilla de ajonjolí)','Cuerpo curvado en forma de C, con cola. Se ven los <b>somitas</b> (los bloques a lo largo de la espalda, que formarán vértebras y músculos), los <b>arcos faríngeos</b> junto a la cabeza (formarán cara y cuello) y las yemas de los brazos. Los ojos todavía son solo un engrosamiento (placoda óptica). El <b>tubo neural</b> (futuro cerebro y médula) ya se cerró y el <b>corazón</b> late.'],
 ['emb6','Embrión de 6 semanas (modelo aproximado)','6 semanas tras la fecundación (semana 8 del embarazo)',12,'≈ 10 a 14 mm (estadio de Carnegie 17; como un frijol pequeño)','<b>Este modelo NO muestra ojos ni paletas de las extremidades:</b> es una adaptación nuestra de la escultura anterior, más estirada, y no es un espécimen real. En un embrión real de esta edad los ojos ya tienen pigmento y las yemas de brazos y piernas forman paletas con los primeros dedos; la cola todavía se ve y desaparece hacia las 8 semanas. El corazón late unas 150 veces por minuto (más del doble que el de un adulto). Para ver estos detalles reales, consulta el Atlas 3D de Embriología (Amsterdam UMC), estadio de Carnegie 17.'],
 ['emb8','Fin del periodo de embrión','8 semanas tras la fecundación (semana 10 del embarazo)',30,'≈ 3 cm (estadio de Carnegie 23; como una uva)','Las estructuras principales ya están formadas y se ven los dedos. <i>Aquí cambia el estilo: este es un modelo esquemático de elaboración propia, no la escultura de las dos etapas anteriores.</i> A partir de aquí se llama <b>feto</b>. La cabeza es casi la mitad de la longitud cráneo-nalga.'],
 ['f12','Feto de 12 semanas','Semana 12 del embarazo',60,'≈ 6 cm · 14 g','Mueve brazos y piernas (la madre aún no lo siente) y sus órganos sexuales empiezan a distinguirse. Termina el primer trimestre.'],
 ['f20','Feto de 20 semanas','Semana 20 del embarazo',160,'≈ 16 cm · 300 g','La madre siente sus movimientos. Hacia estas semanas empieza a oír sonidos, como los latidos de su madre. Mitad del embarazo.'],
 ['f28','Feto de 28 semanas','Semana 28 del embarazo',250,'≈ 25 cm · 1 kg','Abre los ojos, y duerme y despierta en ciclos. Los pulmones siguen madurando. Comienza el tercer trimestre.'],
 ['f36','Feto de 36 semanas','Semana 36 del embarazo',320,'≈ 32 cm · 2,6 kg','Gana peso rápidamente (acumula grasa) y casi siempre se coloca cabeza abajo para el parto.'],
 ['f40','Listo para nacer','Semana 40 del embarazo',360,'≈ 36 cm · 3,4 kg','Ocupa casi todo el útero. Sus pulmones ya pueden respirar aire. Los tamaños son la longitud cráneo-nalga (sentado, de la cabeza a las nalgas); de la cabeza a los talones mide unos 50 cm, y su cabeza es cerca de ¼ de esa talla.']
];
var ESC={cigoto:1.4,c2:1.4,c4:1.4,c8:1.4,morula:1.4,blastocisto:1.4,gastrula:1.3,emb4:2.0,emb6:1.9,emb8:1.8,f12:1.6,f20:1.6,f28:1.6,f36:1.6,f40:1.6};
var CELULAS={cigoto:1,c2:1,c4:1,c8:1,morula:1,blastocisto:1,gastrula:1};

function montar(el){
  var cont=document.createElement('div');cont.className='e3-w';el.appendChild(cont);
  var vista=document.createElement('div');vista.className='e3-vista';cont.appendChild(vista);
  var cv=document.createElement('canvas');cv.className='e3-cv';cv.tabIndex=0;cv.setAttribute('role','img');
  cv.setAttribute('aria-label','Modelo 3D de una etapa del desarrollo embrionario humano. Arrastra o usa las flechas para girar.');vista.appendChild(cv);
  var ctl=document.createElement('div');ctl.className='e3-ctl';cont.appendChild(ctl);
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});rend.setClearColor(0,0);
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1.3,0.1,50);
  sc.add(new T.HemisphereLight(0xffffff,0x9aa8b8,1.0));var dl=new T.DirectionalLight(0xffffff,0.85);dl.position.set(3,5,6);sc.add(dl);var dl2=new T.DirectionalLight(0xffd9d0,0.35);dl2.position.set(-4,-2,-3);sc.add(dl2);
  var raiz=new T.Group();sc.add(raiz);
  var est={i:0,auto:true,envol:true,parte:null},vi={th:0.6,ph:1.35,R:6},sucio=true,visible=true,ult=0;

  /* ── controles ── */
  var titulo=document.createElement('h3');titulo.className='e3-tit';ctl.appendChild(titulo);
  var edad=document.createElement('div');edad.className='e3-edad';ctl.appendChild(edad);
  var rng=document.createElement('input');rng.type='range';rng.min=0;rng.max=ETAPAS.length-1;rng.value=0;rng.setAttribute('aria-label','Etapa del desarrollo');ctl.appendChild(rng);
  var nav=document.createElement('div');nav.className='e3-nav';ctl.appendChild(nav);
  function b(txt,tit,fn){var x=document.createElement('button');x.type='button';x.textContent=txt;x.setAttribute('aria-label',tit);x.title=tit;x.addEventListener('click',fn);return x;}
  nav.appendChild(b('◀ Anterior','Etapa anterior',function(){ir(est.i-1);}));nav.appendChild(b('Siguiente ▶','Etapa siguiente',function(){ir(est.i+1);}));
  var tam=document.createElement('div');tam.className='e3-tam';ctl.appendChild(tam);
  var barra=document.createElement('div');barra.className='e3-barra';barra.innerHTML='<div class="e3-bf"></div>';ctl.appendChild(barra);
  var txt=document.createElement('div');txt.className='e3-txt';txt.setAttribute('aria-live','polite');ctl.appendChild(txt);
  var partes=document.createElement('div');partes.className='e3-partes';ctl.appendChild(partes);
  var envBtn=b('Ocultar saco, cordón y placenta','Mostrar u ocultar las estructuras que rodean al embrión',function(){est.envol=!est.envol;envBtn.textContent=est.envol?'Ocultar saco, cordón y placenta':'Mostrar saco, cordón y placenta';armar();});envBtn.className='e3-env';ctl.appendChild(envBtn);
  rng.addEventListener('input',function(){ir(+rng.value);});

  var barraS=document.createElement('div');barraS.className='e3-bar';vista.appendChild(barraS);
  function bt(t,tit,fn){var x=document.createElement('button');x.type='button';x.textContent=t;x.title=tit;x.setAttribute('aria-label',tit);x.addEventListener('click',fn);barraS.appendChild(x);return x;}
  var bG=bt('⟳ Girar','Giro automático',function(){est.auto=!est.auto;bG.classList.toggle('on',est.auto);});bG.classList.add('on');
  bt('＋','Acercar',function(){vi.R=Math.max(2,vi.R/1.2);sucio=true;});bt('－','Alejar',function(){vi.R=Math.min(14,vi.R*1.2);sucio=true;});
  bt('⌂','Restablecer la vista',function(){vi.th=0.6;vi.ph=1.35;vi.R=base();sucio=true;});
  var tl=document.createElement('input');tl.type='range';tl.min=20;tl.max=290;tl.value=Math.round(vi.ph*100);tl.className='e3-tilt';tl.setAttribute('aria-label','Inclinación vertical (en pantallas táctiles)');tl.addEventListener('input',function(){vi.ph=tl.value/100;sucio=true;});barraS.appendChild(tl);
  var tip=document.createElement('div');tip.className='e3-tip';tip.hidden=true;vista.appendChild(tip);
  var pie=document.createElement('div');pie.className='e3-pie';pie.innerHTML='Modelos 3D de elaboración propia (Blender): proporciones didácticas, no son fotografías. El saco se dibuja mayor que en la realidad para ver al feto.';vista.appendChild(pie);

  function base(){var a=Math.max(0.3,vista.clientWidth/Math.max(1,vista.clientHeight||1));return 6.2*Math.max(1,1.2/a);}
  function limpiar(){while(raiz.children.length){var o=raiz.children[0];raiz.remove(o);o.traverse(function(x){if(x.material)x.material.dispose();});}}
  function armar(){
    limpiar();var e=ETAPAS[est.i],id=e[0],d=D[id];
    titulo.textContent=e[1];edad.textContent=e[2];tam.innerHTML='<b>Tamaño real:</b> '+e[4];txt.innerHTML=e[5];
    // barra de tamaño en escala logarítmica (0,1 mm … 400 mm)
    var f=(Math.log10(e[3])-Math.log10(0.1))/(Math.log10(400)-Math.log10(0.1));barra.firstChild.style.width=Math.max(3,Math.min(100,f*100))+'%';barra.setAttribute('title','Escala logarítmica: de 0,1 mm a 40 cm');
    rng.value=est.i;rng.setAttribute('aria-valuetext',e[1]+': '+e[2]);
    partes.innerHTML='';
    d.partes.forEach(function(p,k){
      var envo=/Saco|Cordón|Placenta|Cavidad amni|Saco vitelino/.test(p.n)&&!CELULAS[id];
      if(envo&&!est.envol)return;
      var m=new T.MeshStandardMaterial({color:p.c,roughness:p.r,transparent:p.a<1,opacity:p.a,side:T.DoubleSide,depthWrite:p.a>=1,emissive:new T.Color(p.c),emissiveIntensity:p.e||0.04});
      m.userData.a=p.a;var me=new T.Mesh(geo(id,k),m);me.renderOrder=p.a<1?3:1;me.userData={parte:p.n};raiz.add(me);
      var bt2=document.createElement('button');bt2.type='button';bt2.textContent=p.n;bt2.addEventListener('click',function(){est.parte=est.parte===p.n?null:p.n;resaltar();});partes.appendChild(bt2);
    });
    envBtn.hidden=!!CELULAS[id];envBtn.textContent=(id==='emb4'||id==='emb6')?(est.envol?'Ocultar saco':'Mostrar saco'):(est.envol?'Ocultar saco, cordón y placenta':'Mostrar saco, cordón y placenta');
    var cr=d.cred;pie.innerHTML=cr?cr.autor+' ('+cr.anio+'). <i>'+cr.titulo+'</i> ['+cr.tipo.charAt(0).toUpperCase()+cr.tipo.slice(1)+'; úsala como ilustración aproximada]. Sketchfab. <a href="'+cr.url+'" rel="noopener">'+cr.url+'</a>. Licencia <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">'+cr.lic+'</a>. Cambios: '+cr.cambios+'.':'Modelos 3D de elaboración propia (Blender): proporciones didácticas, no son fotografías. El saco se dibuja mayor que en la realidad para ver al feto.';
    raiz.scale.setScalar(ESC[id]||1);
    est.parte=null;sucio=true;
  }
  function resaltar(){
    var n=est.parte;raiz.children.forEach(function(me){var m=me.material,on=n&&me.userData.parte===n;m.emissiveIntensity=on?0.5:0.04;m.opacity=n?(on?Math.max(m.userData.a,0.95):Math.min(m.userData.a,0.18)):m.userData.a;});
    [].forEach.call(partes.children,function(x){x.classList.toggle('on',x.textContent===n);});sucio=true;
  }
  function ir(i){est.i=Math.max(0,Math.min(ETAPAS.length-1,i));vi.ph=ETAPAS[est.i][0]==='gastrula'?0.8:1.35;armar();}

  var ptrs=new Map(),arr=null,p0=0,R0=0,tac=false;
  function pos(){var s=Math.sin(vi.ph);cam.position.set(vi.R*s*Math.sin(vi.th),vi.R*Math.cos(vi.ph),vi.R*s*Math.cos(vi.th));cam.lookAt(0,0,0);}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});tac=e.pointerType==='touch';
    if(ptrs.size===1)arr={x:e.clientX,y:e.clientY,th:vi.th,ph:vi.ph};else if(ptrs.size===2){var q=Array.from(ptrs.values());p0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);R0=vi.R;arr=null;}
    est.auto=false;bG.classList.remove('on');});
  cv.addEventListener('pointermove',function(e){if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){var q=Array.from(ptrs.values()),d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(p0){vi.R=Math.max(2,Math.min(14,R0*p0/d));sucio=true;}return;}
    if(!arr)return;vi.th=arr.th-(e.clientX-arr.x)*0.009;if(!tac)vi.ph=Math.max(0.2,Math.min(2.9,arr.ph-(e.clientY-arr.y)*0.009));sucio=true;});
  function fin(e){ptrs.delete(e.pointerId);if(ptrs.size===1){var q=Array.from(ptrs.values())[0];arr={x:q.x,y:q.y,th:vi.th,ph:vi.ph};}else arr=null;}
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();vi.R=Math.max(2,Math.min(14,vi.R*(e.deltaY>0?1.1:1/1.1)));sucio=true;},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key,h=true;if(k==='ArrowLeft')vi.th-=.15;else if(k==='ArrowRight')vi.th+=.15;else if(k==='ArrowUp')vi.ph=Math.max(.2,vi.ph-.12);else if(k==='ArrowDown')vi.ph=Math.min(2.9,vi.ph+.12);else if(k==='+'||k==='=')vi.R=Math.max(2,vi.R/1.15);else if(k==='-')vi.R=Math.min(14,vi.R*1.15);else h=false;if(h){e.preventDefault();est.auto=false;bG.classList.remove('on');sucio=true;}});
  var redu=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(redu){est.auto=false;bG.classList.remove('on');}
  var dim=false;
  function marco(ts){
    if(!cont.isConnected)return;requestAnimationFrame(marco);if(!visible||document.hidden)return;
    var W=vista.clientWidth,H=vista.clientHeight;if(!W||!H)return;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;}
    if(!dim){dim=true;vi.R=base();}
    var dt=Math.min(0.05,(ts-ult)/1000||0.016);ult=ts;
    if(est.auto&&!redu){vi.th+=dt*0.25;sucio=true;}
    if(!sucio)return;sucio=false;pos();rend.render(sc,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  armar();requestAnimationFrame(marco);
  return {etapa:ir,n:ETAPAS.length};
}

if(!document.getElementById('e3-css')){
  var st=document.createElement('style');st.id='e3-css';
  st.textContent='.e3-w{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px;align-items:start}@media(max-width:820px){.e3-w{grid-template-columns:1fr}}'+
  '.e3-vista{position:relative;height:min(64vh,520px);min-height:340px;background:radial-gradient(circle at 50% 40%,#fff,#e6e3f0 80%);border:1px solid #cbd5e1;border-radius:14px;overflow:hidden}'+
  '.e3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.e3-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.e3-bar{position:absolute;top:8px;left:8px;display:flex;gap:5px}.e3-bar button{font:600 12px Outfit,system-ui,sans-serif;padding:5px 10px;min-height:44px;min-width:44px;border-radius:8px;border:1px solid #94a3b8;background:rgba(255,255,255,.93);color:#0f172a;cursor:pointer}.e3-bar button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.e3-tilt{display:none}@media(pointer:coarse){.e3-tilt{display:block;width:110px;min-height:44px}}'+
  '.e3-pie{position:absolute;left:8px;bottom:8px;max-width:92%;max-height:46%;overflow:auto;font:500 13px Outfit,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.88);border-radius:8px;padding:4px 9px;pointer-events:auto}'+
  '.e3-tip{position:absolute;pointer-events:none;background:#0f172a;color:#fff;font:600 12px Outfit,system-ui,sans-serif;padding:4px 8px;border-radius:6px}'+
  '.e3-ctl{display:flex;flex-direction:column;gap:9px}.e3-tit{margin:0;font-size:1.3rem}.e3-edad{font:700 .85rem "JetBrains Mono",monospace;color:#9a4b0f}'+
  '.e3-ctl input[type=range]{width:100%;min-height:32px}.e3-nav{display:flex;gap:8px}.e3-nav button,.e3-env,.e3-partes button{font:600 .88rem Outfit,system-ui,sans-serif;padding:8px 12px;min-height:44px;border-radius:10px;border:1.5px solid #94a3b8;background:#fff;color:#0f172a;cursor:pointer}'+
  '.e3-partes{display:flex;flex-wrap:wrap;gap:6px}.e3-partes button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.e3-tam{font-size:.95rem}.e3-barra{height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden}.e3-bf{height:100%;background:linear-gradient(90deg,#f59e0b,#e11d48);border-radius:999px;transition:width .3s}'+
  '.e3-txt{font-size:.95rem;line-height:1.55;background:#fdf6f3;border:1px solid #f0d9d0;border-left:5px solid #c2410c;border-radius:10px;padding:10px 12px;color:#1f2937}';
  document.head.appendChild(st);
}
window.EMBRION3D={montar:montar};
})();
