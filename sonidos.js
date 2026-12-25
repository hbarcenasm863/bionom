/* ── Sonidos de las simulaciones (versión 2.139) ──────────────────────────────
   Todos se fabrican en el momento con Web Audio: no hay archivos que descargar y
   sirven sin internet. Suenan bajito y solo después de una acción del estudiante;
   se callan si se está escuchando la narración o si la página queda oculta.
   Ninguna información depende solo del sonido: siempre hay texto o dibujo.
   - El botón 🔊/🔇 sale en cada simulación (al lado contrario de «Pantalla
     completa») y la elección se recuerda en este equipo (bionom_sonido).
   - Para que un control suene distinto se agrega a CLIC o a DESLIZA: no hay que
     tocar la página. Lo que no esté allí suena con un toque suave, y las
     respuestas que empiezan por ✅, ❌ o 🎉 suenan solas.
   - Otros archivos pueden llamar window.SON&&SON.toca('vidrio').
   ─────────────────────────────────────────────────────────────────────────── */
(function(){
var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
var CLAVE='bionom_sonido',si=true;try{si=localStorage.getItem(CLAVE)!=='no';}catch(e){}
var ctx=null,sal=null,blanco=null,ultimo=0;

function abrir(){
  if(!ctx){try{ctx=new AC();}catch(e){return false;}
    var lim=ctx.createDynamicsCompressor();sal=ctx.createGain();sal.gain.value=1.5;sal.connect(lim);lim.connect(ctx.destination);
    blanco=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);var d=blanco.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  if(ctx.state!=='running'&&ctx.resume){var p=ctx.resume();if(p&&p.catch)p.catch(function(){});}
  return true;
}
function env(g,t,v,dur,sube){g.gain.value=.0001;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(sube||.006));g.gain.exponentialRampToValueAtTime(.0001,t+dur);}
/* tono que va de f0 a f1; ini = cuándo empieza (segundos) */
function tono(f0,f1,dur,v,tipo,ini,sube){var t=ctx.currentTime+(ini||0),o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo||'sine';
  o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);env(g,t,v,dur,sube);o.connect(g);g.connect(sal);o.start(t);o.stop(t+dur+.03);}
/* ruido filtrado: vidrio, chispas, agua, hojas */
function ruido(filtro,f0,f1,dur,v,ini,q,sube){var t=ctx.currentTime+(ini||0),s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();
  s.buffer=blanco;s.loop=true;b.type=filtro;b.Q.value=q||1;b.frequency.setValueAtTime(f0,t);if(f1!==f0)b.frequency.exponentialRampToValueAtTime(f1,t+dur);
  env(g,t,v,dur,sube);s.connect(b);b.connect(g);g.connect(sal);s.start(t,Math.random()*.5);s.stop(t+dur+.03);}
function az(a,b){return a+Math.random()*(b-a);}

var S={
  toque:function(){tono(520,430,.06,.16,'sine');},
  paso:function(){tono(390,520,.09,.15,'sine');},
  control:function(x){tono(300+500*x,300+500*x,.04,.1,'triangle');},
  bien:function(){tono(660,660,.13,.2,'sine');tono(990,990,.2,.18,'sine',.1);},
  mal:function(){tono(250,205,.2,.2,'triangle');},
  logro:function(){[523,659,784,1047].forEach(function(f,i){tono(f,f,i===3?.4:.16,.18,'triangle',i*.1);});},
  perilla:function(){ruido('bandpass',2600,2600,.018,.3,0,4);},
  objetivo:function(){ruido('bandpass',1500,1500,.03,.45,0,3);tono(180,120,.07,.25,'sine',.02);},
  interruptor:function(){ruido('highpass',2500,2500,.02,.3);tono(240,150,.05,.18,'square',.01);},
  vidrio:function(){ruido('highpass',3000,5200,.22,.4);for(var i=0;i<9;i++){var f=az(2200,6200);tono(f,f*.98,az(.08,.3),.1,'sine',i*.028+az(0,.03),.002);}},
  foto:function(){ruido('bandpass',3200,3200,.03,.4,0,2);ruido('bandpass',2200,2200,.04,.35,.09,2);},
  gota:function(){tono(480,1250,.09,.22,'sine');},
  burbujas:function(){for(var i=0;i<6;i++){var f=az(260,560);tono(f,f*2.1,.07,.16,'sine',i*.075+az(0,.04));}},
  agua:function(){ruido('lowpass',500,1300,.55,.3,0,1,.18);S.gota();},
  chispa:function(){for(var i=0;i<5;i++)ruido('highpass',az(1800,4200),az(2500,6000),az(.015,.05),.35,i*.045+az(0,.03),1,.002);tono(110,85,.24,.07,'sawtooth');},
  nervio:function(){tono(220,1500,.16,.1,'sawtooth',0,.02);ruido('highpass',3500,3500,.03,.15,.14);},
  pico:function(){ruido('bandpass',1300,900,.03,.6,0,3);tono(300,130,.06,.3,'triangle');},
  dado:function(){for(var i=0;i<5;i++)ruido('bandpass',az(1100,2400),az(900,1500),.03,.4,i*.06,4);},
  rana:function(){for(var k=0;k<2;k++)for(var i=0;i<5;i++)tono(620-i*14,520-i*14,.035,.13,'sawtooth',k*.36+i*.045);},
  corte:function(){ruido('highpass',2600,4600,.05,.35);ruido('highpass',3200,5400,.05,.3,.09);},
  aleteo:function(){for(var i=0;i<9;i++)tono(185+i%2*14,178,.05,.09,'sawtooth',i*.045,.015);},
  latido1:function(){tono(72,44,.15,.95,'sine',0,.012);tono(140,70,.07,.25,'triangle');},
  latido2:function(){tono(98,62,.1,.6,'sine',0,.01);tono(190,100,.05,.18,'triangle');},
  latido:function(){S.latido1();setTimeout(function(){if(si&&ctx)S.latido2();},300);}
};
function callado(){return !si||document.hidden||(window.speechSynthesis&&speechSynthesis.speaking);}
function toca(n,x){if(callado()||!S[n]||!abrir())return;ultimo=Date.now();try{S[n](x);}catch(e){}}

/* ── qué suena con cada botón o parte del dibujo (la primera que coincida) ── */
function pasos(p){return '.pasos[data-alcambiar='+p+'] ';}
var CLIC=[
  ['.pol','pico'],['#bosque','pico'],
  ['#an-1,#r-dia,#lev-go,[data-tr],#dif-reset','burbujas'],['#dif-atp','chispa'],
  [pasos('pasoPapa')+'[data-c]','gota'],
  ['#lab-re button,#lab-al button,#an-2,#mu-ins','gota'],['#mu-del,#mu-falci','corte'],
  ['#cor-b button','latido'],
  ['[data-sim],#dz-go,#sim-auto,#mf-gir,#q-rei,#maz-go','dado'],['#q-lan','pico'],['#cr-go','rana'],
  ['#pol-m [data-s=abeja]','aleteo'],['#pol-m [data-s=colibri]','aleteo'],
  ['[data-tab=c-agua],#nef-a button,[data-n=nina],[data-n=nino]','agua'],
  [pasos('pasoNeurona')+'button','nervio'],
  [pasos('pasoSinapsis')+'button','burbujas'],
  [pasos('pasoNefrona')+'button','agua'],
  ['.pasos button,.chip,[data-p],[data-cap],[data-d],[data-a]','paso']
];
/* ── controles deslizantes: el resto suena con un tono que sube con el valor ── */
var DESLIZA={sal:'gota',mil:'chispa','lev-az':'gota',rad:'latido1'};

/* botones que no deben sonar: pantalla completa, sonido, narración, campos de texto */
var MUDO='.btn-pantalla,.btn-son,.narr-btn,.fe-bar,.concl-bt,a,textarea,input,select,label,summary';
var ZONA='[data-pantalla],.chequeo,.card,.sec,.flip,#microlab';
function tono_de(t){t=t.replace(/^\s+/,'');return /^(🎉|🏆)/.test(t)?'logro':/^(✅|¡Correcto|¡Muy bien)/.test(t)?'bien':/^(❌|Todavía no)/.test(t)?'mal':'';}
/* solo mira los avisos que cambian con ese mismo toque */
function mirar(fin){
  if(!window.MutationObserver){setTimeout(function(){fin('');},25);return;}
  var o=new MutationObserver(function(){});o.observe(document.body,{childList:true,characterData:true,subtree:true});
  setTimeout(function(){var r='';o.takeRecords().forEach(function(m){
      if(r==='logro')return;var e=m.target.nodeType===1?m.target:m.target.parentNode;if(!e||!e.closest)return;
      if(e.closest('.flota-exp,#microlab,button'))return;
      var x=tono_de((e.textContent||'').slice(0,40));if(x&&(x==='logro'||!r))r=x;});
    o.disconnect();fin(r);},25);
}
document.addEventListener('click',function(ev){
  var t=ev.target;if(!t.closest||!si)return;
  var b=t.closest('button,.zona,.per,.sec-c,.reg,.flip,.ficha,[role=button],[data-r],[data-i],#bosque');
  if(!b||t.closest(MUDO)||!b.closest(ZONA)||b.disabled)return;
  var antes=ultimo,esp='';
  for(var i=0;i<CLIC.length&&!esp;i++)if(b.matches(CLIC[i][0]))esp=CLIC[i][1];
  abrir();
  mirar(function(r){if(ultimo!==antes)return;                       /* la simulación ya hizo su propio sonido */
    toca(r==='logro'?r:(esp&&esp!=='paso')?esp:(r||esp||'toque'));});
},true);
var tD=0;
document.addEventListener('input',function(ev){var e=ev.target;if(!si||e.type!=='range'||Date.now()-tD<90)return;tD=Date.now();
  var x=(e.value-e.min)/((e.max-e.min)||1);toca(DESLIZA[e.id]||'control',x);},true);

/* ── corazón en 3D: lo llama corazon3d.js en cada fase; suena unos segundos después de tocar la ficha ── */
var tCor=0;
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#c3-wrap'))tCor=Date.now();},true);
document.addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('#c3-wrap'))tCor=Date.now();},true);
function corazon(fase){if(Date.now()-tCor<12000)toca(fase===2?'latido1':'latido2');}

/* ── botón ── */
var B=[];
function pintar(){B.forEach(function(b){var txt=b.classList.contains('con-texto');b.innerHTML=(si?'🔊':'🔇')+(txt?' Sonido: '+(si?'sí':'no'):'');
  b.setAttribute('aria-label','Sonido de las simulaciones');b.setAttribute('aria-pressed',si?'true':'false');b.title=si?'Quitar los sonidos':'Poner los sonidos';});}
function boton(donde,antes,conTexto){var b=document.createElement('button');b.type='button';b.className='cn-btn btn-son'+(conTexto?' con-texto':'');
  b.onclick=function(e){e.stopPropagation();si=!si;try{localStorage.setItem(CLAVE,si?'si':'no');}catch(x){}pintar();if(si)toca('bien');};
  donde.insertBefore(b,antes||null);B.push(b);pintar();return b;}
function montar(){document.querySelectorAll('[data-pantalla].con-pantalla:not([data-son])').forEach(function(C){
  C.setAttribute('data-son','');if(C.classList.contains('tor3')||C.querySelector(':scope>.btn-son'))return;
  var p=C.querySelector(':scope>.btn-pantalla');if(p)boton(C,p);});}
document.addEventListener('visibilitychange',function(){if(ctx&&document.hidden&&ctx.suspend)ctx.suspend();});
window.SON={toca:toca,corazon:corazon,boton:boton,montar:montar,activo:function(){return si;},nombres:Object.keys(S)};
montar();
})();
