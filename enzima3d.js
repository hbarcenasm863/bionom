/* BioNom · «Ficha viva»: una enzima, su sustrato y cómo el pH y la temperatura cambian su forma.
   Requiere three.min.js (r149) y enzima3d-datos.js (generado por herramientas/blender/enzima.py).
   Uso:  var v = ENZIMA3D.montar(elemento,{alCambiar:fn});   v.poner('ph'|'temp', 'pepsina'|'amilasa'|'tripsina', valor)
   - Se gira con el dedo (en el celular solo de lado, para no bloquear el desplazamiento de la página).
   - La enzima nunca se consume: sale igual que entró. El sustrato se parte en dos productos con una molécula de agua (hidrólisis).
   - Fuera del pH o la temperatura óptimos la enzima pierde su forma, el sitio activo se deforma y el sustrato ya no encaja.
   Las formas y las enzimas son ilustrativas, no a escala real. */
(function(){
var T=window.THREE,D=window.ENZIMA3D_DATOS;
if(!T||!D){window.ENZIMA3D=null;return;}

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function forma(k){var q=new Int16Array(b64(D[k])),f=new Float32Array(q.length);for(var i=0;i<q.length;i++)f[i]=q[i]/D.esc;return f;}
function normales(pos,idx){var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return g.getAttribute('normal').array.slice();}

/* enzimas ilustrativas: pH óptimo, anchura de su campana y pH desde el que se desnaturaliza (hi: por encima; lo: por debajo).
   Lejos del óptimo la enzima casi no funciona porque cambian las cargas del sitio activo; eso NO es estar desnaturalizada. */
var ENZ={
 pepsina:{n:'Pepsina',lugar:'estómago',opt:2,w:1.2,hi:7,sus:'proteína',pro:'péptidos',p1:'péptido'},
 amilasa:{n:'Amilasa salival',lugar:'boca',opt:6.9,w:1.3,lo:4,sus:'almidón',pro:'cadenas más cortas (y al final maltosa)',p1:'cadena corta'},
 tripsina:{n:'Tripsina',lugar:'intestino delgado',opt:8,w:1.2,sus:'proteína',pro:'péptidos',p1:'péptido'}
};
function calcula(modo,enz,v){
  var a,d,e=ENZ[enz]||ENZ.pepsina;
  if(modo==='temp'){
    var rate=Math.min(1,Math.pow(2,(v-37)/10)),den=sm((v-45)/10);   /* empieza a deformarse hacia 45 °C y a 55 °C ya está desnaturalizada */
    a=rate*(1-den);d=den;
  }else{
    a=Math.exp(-Math.pow((v-e.opt)/e.w,2));d=(1-a)*0.35+0.65*Math.max(e.hi?sm((v-e.hi+0.5)/1):0,e.lo?sm((e.lo+0.5-v)/1):0);
  }
  return {a:a,d:d};
}
/* palabra del estado: la misma en la ficha y en nutricion.html */
function estado_(modo,c){return c.d>0.6?'desnaturalizada':modo==='temp'?(c.d>0.15?'pierde su forma':c.a>0.6?'funciona bien':'trabaja lento'):c.a>0.7?'funciona bien':c.a>0.1?'trabaja más lento':'casi no funciona';}
function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}

function montar(cont,op){
  op=op||{};
  cont.classList.add('g3-caja');
  var cv=document.createElement('canvas');cv.className='g3-cv';cv.tabIndex=0;
  cv.setAttribute('role','group');cv.setAttribute('aria-roledescription','modelo 3D interactivo');cv.setAttribute('aria-label','Enzima en 3D con su sitio activo y su sustrato. Arrastra para girarla; cambia el pH o la temperatura para ver cómo pierde su forma.');
  cont.appendChild(cv);
  function chip(cl,tx){var e=document.createElement('div');e.className='g3-chip '+cl;if(tx)e.textContent=tx;cont.appendChild(e);return e;}
  var cInfo=chip('g3-c e3-info'),cAyu=chip('g3-y');cAyu.textContent='arrastra para girar';
  var bPausa=document.createElement('button');bPausa.type='button';bPausa.className='e3-pausa';bPausa.textContent='\u23F8 Pausar';bPausa.setAttribute('aria-pressed','false');cont.appendChild(bPausa);
  var an={enz:chip('e3-an e3-enz','Enzima'),sit:chip('e3-an e3-sit','Sitio activo'),sus:chip('e3-an e3-sus','Sustrato'),pro:chip('e3-an e3-pro','Producto'),des:chip('e3-an e3-des','Desnaturalizada'),h:chip('e3-an e3-h','+H'),oh:chip('e3-an e3-oh','+OH')};
  var pie=document.createElement('div');pie.className='g3-leyenda';
  pie.innerHTML='<span><i style="background:#ffc83d"></i>sustrato (2 mitades)</span><span><i style="background:#f2f06a"></i>producto</span><span><i style="background:#7fd0ff"></i>agua</span><span><i style="background:#8c95ff"></i>enzima</span><span><i style="background:#b59a7a"></i>desnaturalizada: pierde su forma</span>';cont.appendChild(pie);

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,50);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luz=new T.DirectionalLight(0xffffff,1.15);luz.position.set(2.5,3,4);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.5);luz2.position.set(-3,-1,-2);scene.add(luz2);

  /* enzima: una malla con dos formas (nativa y desnaturalizada) */
  var idx=new Uint16Array(b64(D.i)),p0=forma('e0'),p1=forma('e1');
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p0,3));g.setIndex(new T.BufferAttribute(idx,1));
  var n0=normales(p0,idx),n1=normales(p1,idx);g.setAttribute('normal',new T.BufferAttribute(n0.slice(),3));
  var dp=new Float32Array(p0.length),dn=new Float32Array(p0.length);for(var i=0;i<p0.length;i++){dp[i]=p1[i]-p0[i];dn[i]=n1[i]-n0[i];}
  g.morphAttributes.position=[new T.BufferAttribute(dp,3)];g.morphAttributes.normal=[new T.BufferAttribute(dn,3)];g.morphTargetsRelative=true;
  var mat=new T.MeshStandardMaterial({color:0x8c95ff,roughness:0.4,metalness:0.02,emissive:0x1c2060,emissiveIntensity:0.5,side:T.DoubleSide});
  var enzima=new T.Mesh(g,mat);enzima.morphTargetInfluences=[0];scene.add(enzima);

  /* sustrato: dos mitades unidas por un enlace; producto: las dos mitades separadas */
  var mi=new Uint16Array(b64(D.mi)),mp=forma('m'),gm=new T.BufferGeometry();
  gm.setAttribute('position',new T.BufferAttribute(mp,3));gm.setIndex(new T.BufferAttribute(mi,1));gm.computeVertexNormals();
  function mitad(c){var m=new T.Mesh(gm,new T.MeshStandardMaterial({color:c,roughness:0.35,emissive:c,emissiveIntensity:0.18}));scene.add(m);return m;}
  var hA=mitad(0xffc83d),hB=mitad(0xff8a3d);
  var enlace=new T.Mesh(new T.CylinderGeometry(0.05,0.05,0.26,12),new T.MeshStandardMaterial({color:0xffffff,roughness:0.5}));scene.add(enlace);
  var geoA=new T.SphereGeometry(0.1,16,12),matA=new T.MeshStandardMaterial({color:0x7fd0ff,emissive:0x2a7fb0,emissiveIntensity:0.5});
  var aguaM=new T.Mesh(geoA,matA);aguaM.scale.setScalar(1.5);scene.add(aguaM);               // H₂O entera
  var aguaH=new T.Mesh(geoA,matA);aguaH.scale.setScalar(0.7);scene.add(aguaH);              // H
  var aguaO=new T.Mesh(geoA,matA);aguaO.scale.setScalar(1.0);scene.add(aguaO);              // OH
  var cA0=new T.Color(0xffc83d),cB0=new T.Color(0xff8a3d),cA1=new T.Color(0xf2f06a),cB1=new T.Color(0xff5d8f);

  /* partículas del fondo: se agitan más con el calor */
  var NP=46,rnd=Math.random,part=[];
  for(i=0;i<NP;i++){var u=rnd()*2-1,a=rnd()*6.283,s=Math.sqrt(1-u*u),r=2.2+rnd()*1.3;part.push({x:s*Math.cos(a)*r,y:u*r,z:s*Math.sin(a)*r,ph:rnd()*6.28});}
  var cc=document.createElement('canvas');cc.width=cc.height=32;var x2=cc.getContext('2d'),gr=x2.createRadialGradient(16,16,2,16,16,15);gr.addColorStop(0,'#fff');gr.addColorStop(0.7,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,32,32);var redondo=new T.CanvasTexture(cc);
  var gp=new T.BufferGeometry();gp.setAttribute('position',new T.BufferAttribute(new Float32Array(NP*3),3));
  var pts=new T.Points(gp,new T.PointsMaterial({color:0x7fd0ff,size:0.12,sizeAttenuation:true,transparent:true,opacity:0.8,depthWrite:false,map:redondo,alphaTest:0.02}));pts.frustumCulled=false;scene.add(pts);

  /* estado */
  var modo=op.modo||'ph',enz=op.enz||'pepsina',val=op.valor===undefined?2:op.valor,est=calcula(modo,enz,val),dAct=est.d,aAct=est.a;
  var vista={th:1.15,ph:1.35,R:5.6},auto=true,visible=true,ultimo=0,t0=0,tt=0,fase=0,calor=0,pausa=false;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir){auto=false;bPausa.hidden=true;}
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0,0);}

  function textos_(){
    var e=ENZ[enz],nom=modo==='temp'?'Enzima digestiva':e.n+' · '+e.lugar;
    var dd=est.d,pct=Math.round(est.a*100),forma_=estado_(modo,est);
    cInfo.innerHTML=nom+'<br>'+(modo==='temp'?val+' °C':'pH '+String(val).replace('.',','))+' · '+forma_+' · velocidad <b>'+pct+' %</b>';
    an.sus.textContent=modo==='temp'?'Sustrato':'Sustrato: '+e.sus;an.pro.textContent=modo==='temp'?'Productos':'Producto: '+e.p1;
    if(op.alCambiar)op.alCambiar({act:est.a,d:est.d,enz:e,modo:modo,valor:val,forma:forma_});
  }
  function poner(m,e,v){modo=m||modo;enz=e||enz;val=+v;est=calcula(modo,enz,val);textos_();}

  /* entrada */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.35,Math.min(2.8,arr.ph-(e.clientY-arr.y)*0.011));});
  function suelta(){arr=null;}
  bPausa.addEventListener('click',function(){pausa=!pausa;bPausa.textContent=pausa?'\u25B6 Seguir':'\u23F8 Pausar';bPausa.setAttribute('aria-pressed',pausa?'true':'false');});
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.35,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.8,vista.ph+0.15);else return;e.preventDefault();auto=false;});

  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}return true;}

  var v3=new T.Vector3(),tmp=new T.Vector3(),pos=new T.Vector3(),pA=new T.Vector3(),pB=new T.Vector3(),WB=new T.Vector3(0.66,0,0.1);
  function ancla(el,x,y,z,mostrar){
    if(!mostrar){el.style.display='none';return;}
    el.style.display='block';v3.set(x,y,z).project(cam);var W=cont.clientWidth,H=cont.clientHeight;
    var px=(v3.x*0.5+0.5)*W,py=(-v3.y*0.5+0.5)*H;
    var mw=el.offsetWidth/2+5||46;px=Math.max(mw,Math.min(W-mw,px));py=Math.max(W<520?100:70,Math.min(H-(W<520?70:52),py));
    el.style.left=px+'px';el.style.top=py+'px';
  }
  function ease(x){return x*x*(3-2*x);}
  var S0=new T.Vector3(2.5,0.9,0.7),LIGA=new T.Vector3(0.6,0,0),SA=new T.Vector3(2.4,1.5,0.5),SB=new T.Vector3(2.3,-1.4,-0.6),AG0=new T.Vector3(1.7,0.2,1.7);

  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;t0=t/1000;
    var k=1-Math.pow(0.003,dt);dAct+=(est.d-dAct)*k;aAct+=(est.a-aAct)*k;
    enzima.morphTargetInfluences[0]=dAct;
    /* color: azul-violeta nativa → pardo grisáceo desnaturalizada */
    mat.color.setRGB(0.55-0.08*dAct,0.58-0.2*dAct,1.0-0.75*dAct);mat.emissive.setRGB(0.11-0.01*dAct,0.13-0.05*dAct,0.38-0.33*dAct);
    var ajusta=dAct<0.6&&aAct>0.05;                                        // ¿todavía encaja el sustrato? (si la velocidad es casi 0, se acerca y se va)
    if(!pausa&&!reducir){tt+=dt;fase=(fase+dt*(0.06+0.5*aAct))%1;}
    var u=reducir?0.4:fase;
    calor=modo==='temp'?Math.max(0,Math.min(1,val/70)):0.35;
    enzima.scale.setScalar(1+(ajusta&&u>0.3&&u<0.55?0.03*Math.sin((u-0.3)/0.25*Math.PI):0));
    if(auto&&!reducir&&!pausa)vista.th=1.15+0.55*Math.sin(tt*0.28);
    posCam();

    var enl=true,agua=false,split=false,prod=false,col=0,sepA=0.2;
    if(ajusta){
      if(u<0.3)pos.lerpVectors(S0,LIGA,ease(u/0.3));else pos.copy(LIGA);
      if(u<0.55){pA.set(pos.x,pos.y+sepA,pos.z);pB.set(pos.x,pos.y-sepA,pos.z);
        if(u>0.35&&u<0.5){agua=true;aguaM.position.lerpVectors(AG0,WB,ease((u-0.35)/0.15));}
        if(u>=0.5){enl=false;split=true;}
      }else{
        var q=ease((u-0.55)/0.45);enl=false;prod=true;split=true;col=Math.min(1,(u-0.55)/0.1);
        pA.set(LIGA.x,LIGA.y+sepA,LIGA.z).lerp(SA,q);pB.set(LIGA.x,LIGA.y-sepA,LIGA.z).lerp(SB,q);
      }
    }else{                                                      // no encaja: se acerca, rebota y se aleja
      var f=0.5*Math.sin(Math.PI*u),r_=0.05*Math.sin(tt*6);
      pos.lerpVectors(S0,LIGA,f);pos.y+=r_;pA.set(pos.x,pos.y+sepA,pos.z);pB.set(pos.x,pos.y-sepA,pos.z);
    }
    hA.position.copy(pA);hB.position.copy(pB);
    hA.material.color.copy(cA0).lerp(cA1,col);hA.material.emissive.copy(hA.material.color);
    hB.material.color.copy(cB0).lerp(cB1,col);hB.material.emissive.copy(hB.material.color);
    enlace.visible=enl;enlace.position.set((pA.x+pB.x)/2,(pA.y+pB.y)/2,(pA.z+pB.z)/2);
    aguaM.visible=agua;aguaH.visible=aguaO.visible=split;
    if(split){                                                  // el agua se parte: H se queda con un producto y OH con el otro
      var w2=ease(Math.min(1,(u-0.5)/0.1));
      tmp.set(pA.x+0.02,pA.y+0.24,pA.z+0.12);aguaH.position.lerpVectors(WB,tmp,w2);
      tmp.set(pB.x+0.02,pB.y-0.26,pB.z+0.12);aguaO.position.lerpVectors(WB,tmp,w2);
    }
    /* partículas */
    var a=gp.getAttribute('position'),amp=(reducir||pausa)?0:0.03+0.16*calor;
    for(i=0;i<NP;i++){var p=part[i];a.setXYZ(i,p.x+amp*Math.sin(tt*(3+calor*9)+p.ph),p.y+amp*Math.cos(tt*(2.6+calor*9)+p.ph*1.3),p.z+amp*Math.sin(tt*(3.4+calor*8)+p.ph*.7));}
    a.needsUpdate=true;

    /* chips flotantes */
    var des=dAct>0.6;
    ancla(an.enz,-0.8,-0.45,0.5,!des);
    ancla(an.des,-0.7,0.1,0.5,des);
    ancla(an.sit,0.75,-0.55,0.0,!des);
    ancla(an.sus,pos.x+0.05,pos.y+0.5,pos.z,ajusta?u<0.55:true);
    ancla(an.pro,(pA.x+pB.x)/2,(pA.y+pB.y)/2+0.55,(pA.z+pB.z)/2,prod&&u>0.7);
    ancla(an.h,pA.x,pA.y+0.45,pA.z,prod&&u>0.62);
    ancla(an.oh,pB.x,pB.y-0.45,pB.z,prod&&u>0.62);
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  textos_();posCam();requestAnimationFrame(marco);
  return {poner:poner,el:cont,estado:function(){return est;}};
}

if(!document.getElementById('e3g-css')){
  var st=document.createElement('style');st.id='e3g-css';
  st.textContent=
  '.g3-caja{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.g3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.g3-cv:active{cursor:grabbing}.g3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.g3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.g3-caja .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.g3-c{left:10px;background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.g3-y{right:12px;bottom:52px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.g3-leyenda{position:absolute;left:10px;bottom:8px;display:flex;flex-wrap:wrap;gap:2px 12px;max-width:calc(100% - 120px);font:600 11px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none}'+
  '.g3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '.e3-pausa{position:absolute;right:10px;bottom:8px;z-index:3;min-height:36px;padding:3px 10px;font:700 12px Outfit,system-ui,sans-serif;background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8;border-radius:9px;cursor:pointer}'+
  '.e3-pausa:focus-visible{outline:3px solid #fff}'+
  '.e3-an{position:absolute;display:none;transform:translate(-50%,-50%);font:700 clamp(11px,1.9vw,13px) Outfit,system-ui,sans-serif;padding:3px 9px;border-radius:9px;pointer-events:none;white-space:nowrap;border:2px solid #0f172a;color:#0f172a}'+
  '.e3-enz{background:#c3c8ff}.e3-sit{background:#fff3c4}.e3-sus{background:#ffd58a}.e3-pro{background:#f2f06a}.e3-des{background:#ffb3c7}.e3-h,.e3-oh{background:#bfeaff}'+
  '.g3-caja .e3-info{max-width:calc(100% - 175px);top:12px;bottom:auto}'+
  '@media(max-width:520px){.g3-caja{height:min(50vh,340px);min-height:280px}.g3-y{display:none}}';
  document.head.appendChild(st);
}
window.ENZIMA3D={montar:montar};
})();
