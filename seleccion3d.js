/* BioNom · «Ficha viva»: la selección natural en las polillas del abedul, en 3D.
   Requiere three.min.js (r149) y seleccion3d-datos.js (generado por herramientas/blender/seleccion.py).
   Uso:  var v = SELECCION3D.montar(elemento, {ambiente:0, gen:0, alCambiar:fn});
         v.ambiente(0|1)   0 = tronco claro y limpio · 1 = tronco oscurecido por el hollín
         v.gen(0..10)      generación que se muestra
   Modelo (didáctico y determinista): población de 40 polillas; al empezar hay 36 claras y 4 oscuras (variación heredable).
   Cada generación el ave se come más a las visibles: sobreviven el 40 % de las visibles y el 80 % de las camufladas.
   Los sobrevivientes se reproducen y la población vuelve a 40; las crías salen del color de sus padres.
   Ninguna polilla cambia de color durante su vida: lo que cambia es cuántas hay de cada tipo.
   SELECCION3D.simular(ambiente, gen) funciona sin WebGL (para el respaldo de texto). */
(function(){
var N=40,CLARAS0=36,S_VIS=0.4,S_CAM=0.8,GMAX=10;

/* ── el modelo ── */
function simular(amb,gen){
  var fl=CLARAS0/N,hist=[],tabla=[];
  for(var g=0;g<=gen;g++){
    var cl=Math.round(N*fl);tabla.push({g:g,claras:cl,oscuras:N-cl});
    var sc=amb===0?S_CAM:S_VIS,so=amb===0?S_VIS:S_CAM;      // amb 0: la clara se camufla; amb 1: la oscura
    fl=fl*sc/(fl*sc+(1-fl)*so);
  }
  return tabla;
}
window.SELECCION3D={simular:simular,N:N,SV:S_VIS,SC:S_CAM,montar:null};

var T=window.THREE,D=window.SELECCION3D_DATOS;
if(!T||!D)return;

function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function parte(d){
  var q=new Int16Array(b64(d.p).buffer),pos=new Float32Array(q.length);for(var i=0;i<q.length;i++)pos[i]=q[i]/D.esc;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.setIndex(new T.BufferAttribute(new Uint16Array(b64(d.i).buffer),1));g.computeVertexNormals();
  g.userData.a=d.a?b64(d.a):null;return g;
}
function pintar(g,f){var a=g.userData.a,n=a.length,c=new Float32Array(n*3);for(var i=0;i<n;i++){var r=f(a[i]/255);c[i*3]=r[0];c[i*3+1]=r[1];c[i*3+2]=r[2];}
  g.setAttribute('color',new T.BufferAttribute(c,3));return g;}
function mezcla(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function rgb(h){return [(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];}
function suave(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}

var COLOR_CHIP={dis:'#c9b6ff',her:'#ffd45c',pre:'#ff9aa2',cam:'#5bd1a8'};

function montar(cont,op){
  op=op||{};
  cont.classList.add('g3','sel3');
  var cv=document.createElement('canvas');cv.className='g3-cv';cv.tabIndex=0;
  cv.setAttribute('role','group');cv.setAttribute('aria-roledescription','modelo 3D interactivo');cv.setAttribute('aria-label','Tronco de abedul en 3D con polillas claras y oscuras y un ave que las caza. Arrastra o usa las flechas del teclado para girarlo; cambia el tronco y las generaciones para ver cómo cambia la población.');
  cont.appendChild(cv);
  function chip(cl,txt){var e=document.createElement('div');e.className='g3-chip '+cl;if(txt)e.textContent=txt;cont.appendChild(e);return e;}
  var cCont=chip('g3-a'),cTasa=chip('g3-c'),cAyu=chip('g3-y','arrastra para girar'),cHer=chip('sl-her');
  cTasa.innerHTML='sobrevive: <b>visible 40 %</b> · <b>camuflada 80 %</b><br>los sobrevivientes se reproducen: la población vuelve a 40';
  cHer.innerHTML='<b>Herencia:</b> las crías heredan el color de sus padres (modelo simplificado: un solo gen)';
  var bP=document.createElement('button');bP.type='button';bP.className='sel3-pausa';bP.setAttribute('aria-pressed','false');bP.textContent='\u23F8 Pausar';cont.appendChild(bP);
  var ch={dis:chip('sl-ch sl-dis','Variación'),cam:chip('sl-ch sl-cam','Se camufla'),pre:chip('sl-ch sl-pre','Presión de selección'),caz:chip('sl-ch sl-caz','Es cazada')};
  var pie=document.createElement('div');pie.className='g3-leyenda';
  pie.innerHTML='<span><i style="background:#eeeade"></i>clara</span><span><i style="background:#2a2623;border:1px solid #9aa"></i>oscura</span>';cont.appendChild(pie);

  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rend.setClearColor(0x000000,0);
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
  scene.add(new T.HemisphereLight(0xffffff,0x1d3b32,0.95));
  var luz=new T.DirectionalLight(0xffffff,1.1);luz.position.set(2.5,3,4);scene.add(luz);
  var luz2=new T.DirectionalLight(0x9fe0ff,0.4);luz2.position.set(-3,-1,-2);scene.add(luz2);

  /* ── tronco: sus colores cambian con el ambiente (0 limpio … 1 hollín) ── */
  var gTr=parte(D.tronco),CL={base:rgb(0xece8dc),raya:rgb(0x2a2420)},SU={base:rgb(0x2b2927),raya:rgb(0x0c0b0a)};
  function colorTronco(e){
    var b=mezcla(CL.base,SU.base,e),r=mezcla(CL.raya,SU.raya,e);
    pintar(gTr,function(t){var d=suave((t-0.7)/0.2),s=0.82+0.35*t*(t<0.7?1:0);var c=mezcla([b[0]*s,b[1]*s,b[2]*s],r,d);return c;});
  }
  var tronco=new T.Mesh(gTr,new T.MeshStandardMaterial({vertexColors:true,roughness:0.9,metalness:0,side:T.DoubleSide}));scene.add(tronco);

  /* ── polillas (dos formas) ── */
  var gAlas=parte(D.alas),gCuerpo=parte(D.cuerpo),gAnt=parte(D.antenas);
  var CLARA={b:rgb(0xf1eee2),m:rgb(0x3b362f)},OSCURA={b:rgb(0x2a2623),m:rgb(0x8a8378)};
  function alas(f){var g=gAlas.clone();g.userData.a=gAlas.userData.a;return pintar(g,function(t){var d=suave((t-0.5)/0.25)*(f===CLARA?0.85:0.55);return mezcla(f.b,f.m,d);});}
  var gAl=[alas(CLARA),alas(OSCURA)];
  var mAl=new T.MeshStandardMaterial({vertexColors:true,roughness:0.85,side:T.DoubleSide});
  var mCu=[new T.MeshStandardMaterial({color:0x7d756a,roughness:0.9}),new T.MeshStandardMaterial({color:0x14110f,roughness:0.9})];
  var mAn=new T.MeshStandardMaterial({color:0x5a4a3a,roughness:0.8});
  var polillas=[],R=1.0,POOL=[],LIBRES=[];
  for(var k=0;k<2*N;k++)POOL.push({th:k*2.39996,y:-1.7+3.4*(((k*13+5)%(2*N))/(2*N-1))});
  for(k=N;k<2*N;k++)LIBRES.push(k);
  var orden=[];for(var i=0;i<N;i++)orden.push(i);
  var sd=7;function aleat(){sd=(sd*16807)%2147483647;return sd/2147483647;}
  for(i=N-1;i>0;i--){var j=Math.floor(aleat()*(i+1)),t=orden[i];orden[i]=orden[j];orden[j]=t;}
  for(i=0;i<N;i++){
    var gr=new T.Group(),al=new T.Mesh(gAl[0],mAl),cu=new T.Mesh(gCuerpo,mCu[0]),an=new T.Mesh(gAnt,mAn);
    gr.add(al,cu,an);
    var th=POOL[i].th,yy=POOL[i].y;
    gr.position.set(Math.sin(th)*(R+0.015),yy,Math.cos(th)*(R+0.015));
    gr.rotation.set(0,th,0,'YXZ');gr.rotateZ((aleat()-.5)*0.9);               // la polilla apoya su espalda hacia afuera (+Z local)
    gr.scale.setScalar(0.34);
    scene.add(gr);
    polillas.push({g:gr,al:al,cu:cu,pos:i,rango:orden[i],oscura:false,nac:-9,th:th,y:yy,nx:Math.sin(th),nz:Math.cos(th)});
  }

  /* ── el ave (formas sencillas) ── */
  var ave=new T.Group(),mP=new T.MeshStandardMaterial({color:0x7a4e33,roughness:0.8}),mPe=new T.MeshStandardMaterial({color:0xe8803a,roughness:0.8});
  function esf(m,sx,sy,sz,x,y,z){var s=new T.Mesh(new T.SphereGeometry(1,16,10),m);s.scale.set(sx,sy,sz);s.position.set(x,y,z);ave.add(s);return s;}
  esf(mP,0.2,0.17,0.34,0,0,0);esf(mPe,0.16,0.12,0.2,0,-0.05,0.1);esf(mP,0.12,0.12,0.12,0,0.1,0.3);
  var pico=new T.Mesh(new T.ConeGeometry(0.04,0.14,8),new T.MeshStandardMaterial({color:0xffc83a}));pico.rotation.x=Math.PI/2;pico.position.set(0,0.09,0.42);ave.add(pico);
  var cola=new T.Mesh(new T.BoxGeometry(0.1,0.02,0.24),mP);cola.position.set(0,0.02,-0.38);ave.add(cola);
  var alaA=new T.Mesh(new T.BoxGeometry(0.42,0.02,0.22),mP),alaB=alaA.clone();alaA.position.set(0.3,0.03,0);alaB.position.set(-0.3,0.03,0);
  var pA=new T.Group(),pB=new T.Group();pA.add(alaA);pB.add(alaB);alaA.position.set(0.21,0,0);alaB.position.set(-0.21,0,0);pA.position.set(0.1,0.05,0);pB.position.set(-0.1,0.05,0);ave.add(pA,pB);
  ave.scale.setScalar(0.85);scene.add(ave);
  var anillo=new T.Mesh(new T.RingGeometry(0.9,1.1,32),new T.MeshBasicMaterial({color:0xff4d55,side:T.DoubleSide,transparent:true,opacity:0.0,depthTest:false}));anillo.renderOrder=9;scene.add(anillo);

  /* ── estado ── */
  var amb=op.ambiente===undefined?0:op.ambiente,gen=op.gen||0,env=amb,tab=null,est=null;
  var vista={th:0.7,ph:1.38,R:7.4},auto=true,visible=true,t0=0,treal=0,ultimo=0,pausa=false;
  var reducir=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(reducir){auto=false;pausa=true;bP.textContent='\u25B6 Seguir';bP.setAttribute('aria-pressed','true');}
  bP.addEventListener('click',function(){pausa=!pausa;bP.textContent=pausa?'\u25B6 Seguir':'\u23F8 Pausar';bP.setAttribute('aria-pressed',pausa?'true':'false');});
  var objetivo=-1,ciclo=-1,PESO=new Array(N);
  function posCam(){var s=Math.sin(vista.ph);cam.position.set(vista.R*s*Math.sin(vista.th),vista.R*Math.cos(vista.ph),vista.R*s*Math.cos(vista.th));cam.lookAt(0,0,0);}
  function actualizar(){
    tab=simular(amb,gen);var f=tab[gen];
    for(var i=0;i<N;i++){var p=polillas[i],osc=p.rango<f.oscuras;
      if(osc!==p.oscura){                       // es otra polilla (una cría): aparece en otro sitio del tronco, no cambia de color en el mismo lugar
        LIBRES.push(p.pos);p.pos=LIBRES.shift();var q=POOL[p.pos];
        p.th=q.th;p.y=q.y;p.nx=Math.sin(q.th);p.nz=Math.cos(q.th);
        p.g.position.set(p.nx*(R+0.015),q.y,p.nz*(R+0.015));p.g.rotation.set(0,q.th,0,'YXZ');p.g.rotateZ(((p.pos*37)%11/11-.5)*0.9);
        p.oscura=osc;p.al.geometry=gAl[osc?1:0];p.cu.material=mCu[osc?1:0];p.nac=treal;p.g.scale.setScalar(0.001);}}
    est={ambiente:amb,gen:gen,claras:f.claras,oscuras:f.oscuras,total:N,tabla:tab,sv:S_VIS,sc:S_CAM};
    cCont.innerHTML='<b>Generación '+gen+'</b> · claras <b>'+f.claras+'</b> · oscuras <b>'+f.oscuras+'</b> (de '+N+')';
    if(op.alCambiar)op.alCambiar(est);
  }
  function ambiente(a){a=a?1:0;if(a===amb)return;amb=a;actualizar();}
  function generacion(g){g=Math.max(0,Math.min(GMAX,Math.round(+g||0)));if(g===gen&&tab)return;gen=g;actualizar(false);}
  function camuflada(p){return amb===0?!p.oscura:p.oscura;}

  /* ── entrada ── */
  var arr=null,tactil=false;
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);arr={x:e.clientX,y:e.clientY,th:vista.th,ph:vista.ph};tactil=e.pointerType==='touch';auto=false;cAyu.hidden=true;});
  cv.addEventListener('pointermove',function(e){if(!arr)return;vista.th=arr.th-(e.clientX-arr.x)*0.011;if(!tactil)vista.ph=Math.max(0.5,Math.min(2.6,arr.ph-(e.clientY-arr.y)*0.011));});
  function suelta(){arr=null;}
  cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
  cv.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowLeft')vista.th-=0.2;else if(k==='ArrowRight')vista.th+=0.2;else if(k==='ArrowUp')vista.ph=Math.max(0.5,vista.ph-0.15);else if(k==='ArrowDown')vista.ph=Math.min(2.6,vista.ph+0.15);else return;e.preventDefault();auto=false;});
  function tamano(){var W=cont.clientWidth,H=cont.clientHeight;if(!W||!H)return false;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}return true;}

  var v3=new T.Vector3();
  function ancla(el,x,y,z,ok,dx,dy){
    if(!ok){el.style.opacity=0;return;}
    v3.set(x,y,z).project(cam);var W=cont.clientWidth,H=cont.clientHeight;
    var px=(v3.x*0.5+0.5)*W+(dx||8),py=(-v3.y*0.5+0.5)*H+(dy||-8);
    var w=el.offsetWidth||90;px=Math.max(6,Math.min(W-w-6,px));py=Math.max(52,Math.min(H-70,py));
    el.style.transform='translate('+px.toFixed(0)+'px,'+py.toFixed(0)+'px) translateY(-100%)';el.style.opacity=1;
  }
  function frente(p){var cx=cam.position.x,cz=cam.position.z,l=Math.hypot(cx,cz)||1;return (p.nx*cx+p.nz*cz)/l>0.45;}  // se ve de frente

  var cic=7;                                   // segundos por «picotazo» del ave
  function marco(t){
    if(!cont.isConnected)return;
    requestAnimationFrame(marco);
    if(!visible||document.hidden||!tamano())return;
    var dt=Math.min(0.05,(t-ultimo)/1000||0.016);ultimo=t;treal=t/1000;if(!pausa)t0+=dt;
    if(auto&&!pausa)vista.th+=dt*0.16;
    posCam();
    env+=(amb-env)*(1-Math.pow(0.01,dt));
    if(Math.abs(env-amb)<0.002)env=amb;
    if(Math.abs(env-(marco.ult===undefined?-9:marco.ult))>0.004){colorTronco(env);marco.ult=env;}
    for(var i=0;i<N;i++){var p=polillas[i],k=suave((treal-p.nac)/(reducir?0.01:0.6));var e=k<1?0.34*(0.3+0.7*(1-Math.pow(1-k,3))+0.15*Math.sin(k*3.14)):0.34;p.g.scale.setScalar(e);}
    /* ── ave: cada ciclo escoge una polilla (las visibles tres veces más que las camufladas) y la picotea ── */
    var c=Math.floor(t0/cic),u=(t0/cic)%1;
    if(c!==ciclo||objetivo<0){ciclo=c;var tot=0;for(i=0;i<N;i++){PESO[i]=camuflada(polillas[i])?1:3;tot+=PESO[i];}
      var r=((c*7919+13)%1000)/1000*tot,acc=0;objetivo=0;for(i=0;i<N;i++){acc+=PESO[i];if(r<=acc){objetivo=i;break;}}}
    var ob=polillas[objetivo],ang=ob.th+(u-0.72)*2.6,rad=2.5,yo=ob.y+0.7+0.25*Math.sin(u*6.28);
    var ox=Math.sin(ang)*rad,oz=Math.cos(ang)*rad;
    var px_=Math.sin(ob.th)*(R+0.5),pz_=Math.cos(ob.th)*(R+0.5),py_=ob.y;
    var wv=suave((u-0.45)/0.27)*(1-suave((u-0.9)/0.1));
    ave.position.set(ox+(px_-ox)*wv,yo+(py_-yo)*wv,oz+(pz_-oz)*wv);
    var la=ang+0.4;v3.set(Math.sin(la)*rad+(px_-Math.sin(la)*rad)*wv,yo+(py_-yo)*wv,Math.cos(la)*rad+(pz_-Math.cos(la)*rad)*wv);
    ave.lookAt(v3);
    var aleteo=wv>0.9?0.2:Math.sin(t0*14)*0.7;pA.rotation.z=aleteo;pB.rotation.z=-aleteo;
    var golpe=u>0.74&&u<0.92;
    anillo.position.set(Math.sin(ob.th)*(R+0.03),ob.y,Math.cos(ob.th)*(R+0.03));anillo.rotation.set(0,ob.th,0);
    anillo.scale.setScalar(0.3+0.05*Math.sin(t0*12));anillo.material.opacity=golpe?(camuflada(ob)?0.0:0.95):0;
    /* ── chips ancladas ── */
    var mejorC=-1,mejorD=-1,sc=-9,sd_=-9,minoria=est&&est.claras<est.oscuras?0:1;   // minoría: 0 = claras, 1 = oscuras
    for(i=0;i<N;i++){p=polillas[i];if(i===objetivo)continue;var fr=(p.nx*cam.position.x+p.nz*cam.position.z)/Math.hypot(cam.position.x,cam.position.z);
      if(camuflada(p)&&fr>sc&&p.oscura===(est.oscuras>est.claras)){sc=fr;mejorC=i;}
    }
    for(i=0;i<N;i++){p=polillas[i];if(i===objetivo||i===mejorC)continue;fr=(p.nx*cam.position.x+p.nz*cam.position.z)/Math.hypot(cam.position.x,cam.position.z);
      if((minoria===1?p.oscura:!p.oscura)&&fr>sd_){sd_=fr;mejorD=i;}}
    if(mejorC<0){for(i=0;i<N;i++){p=polillas[i];fr=(p.nx*cam.position.x+p.nz*cam.position.z)/Math.hypot(cam.position.x,cam.position.z);if(i!==objetivo&&camuflada(p)&&fr>sc){sc=fr;mejorC=i;}}}
    if(mejorC>=0)ancla(ch.cam,polillas[mejorC].g.position.x,polillas[mejorC].g.position.y,polillas[mejorC].g.position.z,sc>0.5);else ancla(ch.cam,0,0,0,false);
    if(mejorD>=0&&((minoria===1?est.oscuras:est.claras)>0))ancla(ch.dis,polillas[mejorD].g.position.x,polillas[mejorD].g.position.y,polillas[mejorD].g.position.z,sd_>0.5,8,-6);else ancla(ch.dis,0,0,0,false);
    if(auto&&!pausa&&mejorD>=0&&sd_<0.5){var df=Math.atan2(Math.sin(polillas[mejorD].th-vista.th),Math.cos(polillas[mejorD].th-vista.th));vista.th+=df*dt*0.9;}
    ancla(ch.pre,ave.position.x,ave.position.y,ave.position.z,true,10,-14);
    ancla(ch.caz,ob.g.position.x,ob.g.position.y,ob.g.position.z,golpe&&!camuflada(ob)&&frente(ob),8,-10);
    rend.render(scene,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(cont);
  colorTronco(env);actualizar();posCam();requestAnimationFrame(marco);
  return {ambiente:ambiente,gen:generacion,el:cont,estado:function(){return est;}};
}

if(!document.getElementById('sel3-css')){
  var st=document.createElement('style');st.id='sel3-css';
  st.textContent=
  '.sel3{position:relative;width:100%;height:min(62vh,500px);min-height:340px;border-radius:18px;overflow:hidden;border:2.5px solid #0f172a;box-shadow:5px 5px 0 #0f172a;scroll-margin-top:150px;'+
  'background:radial-gradient(circle at 50% 42%,#1f6b52 0,#124434 48%,#0a2a22 100%)}'+
  '.sel3 .g3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.sel3 .g3-cv:active{cursor:grabbing}.sel3 .g3-cv:focus-visible{outline:3px solid #fff;outline-offset:-4px}'+
  '.sel3 .g3-chip{position:absolute;font:700 clamp(11px,1.9vw,14px) Outfit,system-ui,sans-serif;padding:5px 11px;border-radius:9px;pointer-events:none;max-width:70%;line-height:1.25}'+
  '.sel3 .btn-pantalla{position:absolute;right:10px;top:10px;margin:0;z-index:3;min-height:40px;padding:4px 10px;font-size:.78rem}'+
  '.sel3 .g3-a{left:10px;top:12px;max-width:calc(100% - 190px);background:#0f2f27;color:#e8fff6;border:1.5px solid #5bd1a8}'+
  '.sel3 .g3-c{left:10px;bottom:44px;background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.sel3 .g3-y{right:10px;bottom:52px;background:transparent;color:#a9d8c6;font-weight:600;font-size:12px;padding:0}'+
  '.sel3 .g3-leyenda{position:absolute;left:10px;bottom:10px;display:flex;gap:12px;font:600 12px Outfit,system-ui,sans-serif;color:#d5efe5;pointer-events:none}'+
  '.sel3 .g3-leyenda i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
  '.sel3 .sl-ch{left:0;top:0;white-space:nowrap;transition:opacity .2s;opacity:0;font-size:clamp(11px,1.7vw,13px);padding:3px 9px;border-width:1.5px;border-style:solid;background:#0f2f27}'+
  '.sel3 .sl-dis{color:#e6dcff;border-color:#c9b6ff}.sel3 .sl-cam{color:#d4fff0;border-color:#5bd1a8}.sel3 .sl-pre{color:#ffe0e3;border-color:#ff9aa2}'+
  '.sel3 .sl-caz{background:#ff4d55;color:#fff;border-color:#fff}'+
  '.sel3 .sl-her{left:10px;bottom:98px;max-width:calc(100% - 20px);background:#0f2f27;color:#fff3c4;border:1.5px solid #ffd45c}'+
  '.sel3 .sel3-pausa{position:absolute;right:10px;bottom:10px;z-index:3;min-height:40px;padding:4px 12px;border-radius:9px;border:1.5px solid #5bd1a8;background:#0f2f27;color:#e8fff6;font:700 12px Outfit,system-ui,sans-serif;cursor:pointer}'+
  '.sel3 .sel3-pausa:focus-visible{outline:3px solid #fff}'+
  '@media(max-width:520px){.sel3{height:min(52vh,360px);min-height:300px}.sel3 .sl-her,.sel3 .g3-c,.sel3 .g3-y{display:none}.sel3 .g3-a{max-width:calc(100% - 175px);font-size:11px}}';
  document.head.appendChild(st);
}
window.SELECCION3D.montar=montar;
})();
