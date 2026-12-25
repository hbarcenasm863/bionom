/* Sonidos del laboratorio 3D (IonNom y ChromaNom, el mismo archivo). Se fabrican en el navegador con
   WebAudio: no hay archivos de audio que descargar.
   LAB3D.son('explosion',{f:1}) suena una vez; LAB3D.fondo('clave','burbujas',.6) deja un sonido continuo
   (nivel 0 lo apaga). LAB3D.sonido(true|false) lo prende o lo apaga y lo recuerda. */
(function(){
'use strict';
var L=window.LAB3D;if(!L)return;
var C=null,sal=null,ruido=null,fondos={},on=true;
try{on=localStorage.getItem('lab_sonido')!=='0';}catch(e){}
function ctx(){
  if(C||!on||L.mudo)return C;
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  try{C=new A();}catch(e){return null;}
  sal=C.createDynamicsCompressor();sal.threshold.value=-10;sal.ratio.value=8;var g=C.createGain();g.gain.value=.8;sal.connect(g);g.connect(C.destination);
  var n=C.sampleRate*2;ruido=C.createBuffer(1,n,C.sampleRate);var d=ruido.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  return C;}
/* los navegadores solo dejan sonar después de que la persona toca la página */
['pointerdown','keydown'].forEach(function(e){document.addEventListener(e,function(){var c=ctx();if(c&&c.state==='suspended')c.resume();},true);});
document.addEventListener('visibilitychange',function(){if(C){if(document.hidden)C.suspend();else if(on)C.resume();}});
function R(tipo,f,q,v,t,a,d,f2){ /* ruido filtrado con ataque y caída */
  var s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=ruido;s.loop=true;b.type=tipo;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d);b.Q.value=q;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);s.connect(b);b.connect(g);g.connect(sal);s.start(t,Math.random());s.stop(t+a+d+.05);}
function T(f,f2,v,t,a,d,o){var s=C.createOscillator(),g=C.createGain();s.type=o||'sine';s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);s.connect(g);g.connect(sal);s.start(t);s.stop(t+a+d+.05);}
var S={
  explosion:function(t,o){var f=o.f||1;R('highpass',1800,.5,.9*f,t,.002,.07);R('lowpass',2600,.6,1.5*f,t,.004,.5+.35*f,90);T(130,28,1.3*f,t,.004,.45+.25*f);R('lowpass',420,.7,.55*f,t+.12,.05,1.3*f+.3,60);
    for(var i=0;i<6;i++)R('bandpass',900+Math.random()*2600,3,.10*f,t+.25+Math.random()*.7,.002,.05);},
  pop:function(t,o){var f=o.f||1;R('bandpass',900,.8,.8*f,t,.002,.09,260);T(420,90,.7*f,t,.002,.11);},
  silbido:function(t){R('bandpass',2400,9,.35,t,.02,.35,900);T(1400,500,.12,t,.02,.3);R('lowpass',900,.7,.6,t+.3,.003,.12,120);},
  enciende:function(t){R('bandpass',700,.7,.38,t,.05,.4,1700);R('highpass',3500,.6,.12,t,.01,.18);},
  fosforo:function(t){R('highpass',2600,.7,.34,t,.02,.35);R('bandpass',900,.7,.2,t+.1,.05,.35);},
  vierte:function(t,o){var d=o.d||1.2;R('bandpass',900,1.2,.16,t,.12,d,2100);for(var i=0;i<d*11;i++){var q=t+.1+Math.random()*d,f=480+Math.random()*700;T(f,f*1.7,.05,q,.004,.06);}},
  gota:function(t){T(700,1500,.14,t,.004,.07);},
  cae:function(t){T(520,170,.22,t,.003,.09);R('bandpass',1500,1,.22,t,.004,.13,600);},
  polvo:function(t){R('highpass',3200,.5,.07,t,.1,.7);},
  vidrio:function(t){T(2300,2250,.06,t,.002,.22);T(3700,3650,.03,t,.002,.16);},
  chispa:function(t){for(var i=0;i<9;i++)R('bandpass',2500+Math.random()*3500,2,.22,t+Math.random()*.7,.002,.03);},
  bien:function(t){T(660,660,.09,t,.01,.12);T(880,880,.09,t+.12,.01,.2);}
};
L.son=function(n,o){if(!on||L.mudo||L.veloz>3||!S[n])return;var c=ctx();if(!c||c.state!=='running'){if(c&&c.state==='suspended')c.resume().then(function(){if(c.state==='running')S[n](c.currentTime+.01,o||{});}).catch(function(){});return;}S[n](c.currentTime+.005,o||{});};
/* sonidos continuos: burbujas, hervor, llama, siseo */
function hazFondo(tipo){var g=C.createGain(),s=C.createBufferSource(),b=C.createBiquadFilter(),m=C.createOscillator(),mg=C.createGain();g.gain.value=.0001;s.buffer=ruido;s.loop=true;
  var K={burbujas:['bandpass',1500,1.1,.17,9],siseo:['highpass',3400,.6,.17,5],llama:['lowpass',420,.6,.42,6],hervor:['lowpass',620,1.2,.42,11]}[tipo]||['bandpass',1200,1,.15,8];
  b.type=K[0];b.frequency.value=K[1];b.Q.value=K[2];m.type='triangle';m.frequency.value=K[4];mg.gain.value=K[1]*.32;m.connect(mg);mg.connect(b.frequency);s.connect(b);b.connect(g);g.connect(sal);s.start();m.start();
  var id=null;if(tipo==='burbujas'||tipo==='hervor')id=setInterval(function(){if(C.state==='running'&&!document.hidden){var f=350+Math.random()*(tipo==='hervor'?350:900),t=C.currentTime;for(var i=0;i<2;i++)T(f,f*1.8,.05*(F.v||0),t+Math.random()*.09,.003,.05);}},75);
  var F={g:g,k:K[3],v:0,para:function(){clearInterval(id);try{s.stop(C.currentTime+.4);m.stop(C.currentTime+.4);}catch(e){}}};return F;}
L.fondo=function(clave,tipo,v){var f=fondos[clave];
  if(!(v>0)){if(f){f.g.gain.setTargetAtTime(.0001,C.currentTime,.12);f.para();delete fondos[clave];}return;}
  if(!on||L.mudo||L.veloz>3)return;var c=ctx();if(!c)return;if(!f)f=fondos[clave]=hazFondo(tipo);f.v=Math.min(1,v);f.g.gain.setTargetAtTime(f.k*f.v,C.currentTime,.12);};
L.calla=function(){for(var k in fondos)L.fondo(k,null,0);};
L.sonido=function(v){if(v===undefined)return on;on=!!v;try{localStorage.setItem('lab_sonido',on?'1':'0');}catch(e){}if(!on){L.calla();if(C)C.suspend();}else{var c=ctx();if(c)c.resume();}return on;};
/* botón 🔊 / 🔇 */
L.botonSonido=function(){var b=document.createElement('button');b.type='button';b.className='l3-b';function p(){b.textContent=on?'🔊 Sonido':'🔇 Sin sonido';b.setAttribute('aria-pressed',on);}b.onclick=function(){L.sonido(!on);p();if(on)L.son('pop');};p();return b;};
})();
