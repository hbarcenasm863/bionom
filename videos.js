/* Videos cortos con pregunta previa, subtítulos, chequeos y transcripción.
   El mismo archivo en IonNom, ChromaNom y BioNom; cada sitio pone sus datos en videos-datos.js (window.VIDEOS_DATOS).
   Uso: <div data-video="clave"></div>
   Cada video: {tit, src, sub, img, seg, antes:{q,o}, saltos:[[texto,segundo]], chk:[{q,o:[[opción,explicación]…]}], trans:[[escena,qué se ve,voz]…]}
   En chk la PRIMERA opción es la correcta: el sitio las baraja. El video no arranca solo y se descarga al tocarlo. */
(function(){
'use strict';
var CSS='.vd{margin:12px 0;color:var(--tx,#0d2d42)}.vd video{display:block;width:100%;aspect-ratio:16/9;border-radius:12px;background:#0d2d42}'
+'.vd video::cue{font-family:Outfit,sans-serif}.vd-q{border:1.5px solid var(--brd,#cbd5e1);border-radius:12px;background:var(--surf,#fff);padding:12px 14px;margin:12px 0}'
+'.vd-q p{font-weight:700;font-size:.95rem;line-height:1.45;margin:0 0 8px}.vd-ops{display:grid;gap:8px}'
+'.vd button{font:inherit;font-size:.9rem;line-height:1.4;text-align:left;min-height:44px;padding:9px 13px;border:1.5px solid var(--brd,#cbd5e1);border-radius:10px;background:var(--surf2,#f8fafc);color:inherit;cursor:pointer}'
+'.vd button:hover{border-color:currentColor}.vd button:focus-visible{outline:3px solid #0072B2;outline-offset:2px}.vd button.sel{border-color:currentColor;border-width:2.5px;font-weight:700}'
+'.vd-r{font-size:.9rem;line-height:1.5;margin-top:8px}.vd-r:empty{display:none}.vd-ia{font-size:.8rem;line-height:1.4;margin-top:6px}.vd-s{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.vd-s span{align-self:center;font-size:.86rem;font-weight:700}'
+'.vd details{border:1.5px solid var(--brd,#cbd5e1);border-radius:12px;padding:4px 14px;font-size:.9rem;line-height:1.55}.vd summary{cursor:pointer;font-weight:700;padding:9px 0}.vd details p{margin:0 0 10px}'
+'@media print{.vd video,.vd-s{display:none}}';
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function mezclar(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function pregunta(titulo,q,ops,alTocar){
  var c=el('div','vd-q'),g=el('div','vd-ops'),r=el('div','vd-r');r.setAttribute('role','status');c.appendChild(el('p','',titulo+q));
  ops.forEach(function(o){var b=el('button','',o[0]);b.type='button';b.setAttribute('aria-pressed','false');
    b.onclick=function(){g.querySelectorAll('button').forEach(function(x){x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});r.innerHTML=alTocar(o);};g.appendChild(b);});
  c.appendChild(g);c.appendChild(r);return c;}
function montar(caja){
  var D=(window.VIDEOS_DATOS||{})[caja.getAttribute('data-video')];if(!D||caja.dataset.listo)return;caja.dataset.listo='1';caja.classList.add('vd');
  if(D.antes)caja.appendChild(pregunta('🤔 Antes de ver: ',D.antes.q,D.antes.o.map(function(t){return[t];}),function(){return 'Guarda tu idea y compruébala con el video.';}));
  var v=el('video');v.controls=true;v.preload='none';v.setAttribute('playsinline','');v.poster=D.img;v.src=D.src;v.setAttribute('aria-label','Video: '+D.tit);
  var t=el('track');t.kind='subtitles';t.srclang='es';t.label='Español';t.src=D.sub;t['default']=true;v.appendChild(t);
  v.addEventListener('play',function(){if(window.speechSynthesis)window.speechSynthesis.cancel();document.querySelectorAll('.vd video').forEach(function(o){if(o!==v)o.pause();});});
  var av=el('div','vd-r');av.setAttribute('role','status');v.addEventListener('error',function(){av.innerHTML='El video necesita internet. Mientras tanto, abre la transcripción de abajo.';});
  caja.appendChild(v);caja.appendChild(el('div','vd-ia','🔊 La voz de este video fue generada con inteligencia artificial.'));caja.appendChild(av);
  if(D.saltos){var s=el('div','vd-s','<span>Ir a:</span>');D.saltos.forEach(function(x){var b=el('button','',x[0]);b.type='button';b.onclick=function(){
    function ir(){v.currentTime=x[1];}if(v.readyState>0)ir();else v.addEventListener('loadedmetadata',ir,{once:true});var p=v.play();if(p&&p.catch)p.catch(function(){});};s.appendChild(b);});caja.appendChild(s);}
  D.chk.forEach(function(k,i){caja.appendChild(pregunta('Chequeo '+(i+1)+'. ',k.q,mezclar(k.o.map(function(o,j){return[o[0],o[1],j===0];})),function(o){return(o[2]?'✅ ':'❌ ')+o[1];}));});
  var d=el('details','','<summary>Transcripción del video ('+Math.round(D.seg)+' segundos)</summary>');
  D.trans.forEach(function(x){d.appendChild(el('p','','<strong>'+x[0]+'.</strong> <em>'+x[1]+'</em> «'+x[2]+'»'));});caja.appendChild(d);}
function iniciar(){if(!document.getElementById('vd-css')){var s=el('style');s.id='vd-css';s.textContent=CSS;document.head.appendChild(s);}document.querySelectorAll('[data-video]').forEach(montar);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
