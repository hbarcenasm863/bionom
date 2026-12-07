/* ════════════════════════════════════════════════════════════════════════
   bienvenida.js — Ventana de bienvenida con el paso a paso (versión 2.112).
   Pedido de un colega docente: la portada necesita una bienvenida que guíe;
   al bajar del mapa todo se sentía confuso y cargado.
   - Se abre sola la primera vez que se entra (se recuerda en este dispositivo
     con bionom_bienvenida) y se puede abrir otra vez con el botón «¿Cómo
     empiezo?» (#btn-bienvenida) o con ?bienvenida=1 en el enlace.
   - 5 pasos: bienvenida · tu nivel (guarda bionom_nivel_juego, el mismo que usa
     el Juego) · el mapa · la ruta y las tarjetas · practicar.
   - Accesible: role=dialog, foco atrapado, Esc cierra, flechas del teclado
     avanzan y retroceden, y el foco vuelve al botón que la abrió.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var LLAVE='bionom_bienvenida';
function visto(){try{return localStorage.getItem(LLAVE)==='1';}catch(e){return false;}}
function marcar(){try{localStorage.setItem(LLAVE,'1');}catch(e){}}
function nivelGuardado(){try{var n=+localStorage.getItem('bionom_nivel_juego');return n>=1&&n<=3?n:0;}catch(e){return 0;}}
function guardarNivel(n){try{localStorage.setItem('bionom_nivel_juego',String(n));}catch(e){}}

var st=document.createElement('style');
st.textContent=[
'.bv-fondo{position:fixed;inset:0;z-index:400;background:rgba(10,30,20,.62);display:flex;align-items:center;justify-content:center;padding:14px;animation:bvf .2s ease}',
'@keyframes bvf{from{opacity:0}to{opacity:1}}',
'.bv-caja{width:min(560px,100%);max-height:calc(100dvh - 28px);overflow:auto;background:#fff;border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.35);display:flex;flex-direction:column;animation:bvc .25s cubic-bezier(.2,1.1,.4,1)}',
'@keyframes bvc{from{transform:translateY(14px) scale(.97);opacity:0}to{transform:none;opacity:1}}',
'@media(prefers-reduced-motion:reduce){.bv-fondo,.bv-caja{animation:none}}',
'.bv-cab{display:flex;align-items:center;justify-content:space-between;padding:12px 14px 0 20px;gap:10px}',
'.bv-paso{font:700 .78rem var(--cn-mono,monospace);color:var(--cn-brand,#15803d);letter-spacing:.08em;text-transform:uppercase}',
'.bv-x{border:0;background:#f1f5f2;border-radius:50%;width:38px;height:38px;font-size:1.1rem;cursor:pointer;color:#33503f}',
'.bv-x:hover{background:#e1efe5}',
'.bv-cuerpo{padding:6px 22px 8px;min-height:300px}',
'.bv-ico{font-size:3.2rem;line-height:1;margin:6px 0 4px}',
'.bv-cuerpo h2{font-family:var(--cn-serif,Fraunces,serif);font-weight:800;font-size:1.55rem;line-height:1.2;color:var(--cn-brand-d,#14532d);margin:4px 0 8px}',
'.bv-cuerpo p{margin:0 0 10px;font-size:1.02rem;line-height:1.5;color:var(--cn-tx,#10261a)}',
'.bv-cuerpo ul{margin:0 0 10px;padding-left:1.2em}.bv-cuerpo li{margin:0 0 5px;line-height:1.45}',
'.bv-niv{display:grid;gap:8px;margin:10px 0}',
'.bv-niv button{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:14px;border:2px solid var(--cn-brd,#d6e4da);background:#fff;font:inherit;cursor:pointer;color:var(--cn-tx,#10261a)}',
'.bv-niv button:hover{border-color:var(--cn-brand,#15803d)}',
'.bv-niv button[aria-pressed=true]{border-color:var(--cn-brand,#15803d);background:var(--cn-brand-l,#e7f6ec)}',
'.bv-niv .e{font-size:1.7rem}.bv-niv b{display:block;color:var(--cn-brand-d,#14532d)}.bv-niv small{color:var(--cn-dim,#587363)}',
'.bv-doc{font-size:.92rem;color:var(--cn-dim,#587363)}.bv-doc a{color:var(--cn-brand-d,#14532d);font-weight:700}',
'.bv-tira{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;justify-content:center;font-size:1.6rem;margin:10px 0;padding:10px;border-radius:14px;background:linear-gradient(90deg,#f4eefc,#eaf5fc,#fff6ec,#eef9ef)}',
'.bv-tira i{font-style:normal;font-size:1rem;color:#6b8577}',
'.bv-mini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}',
'.bv-mini span{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border:1.5px solid var(--cn-brd,#d6e4da);border-radius:12px;font-size:.78rem;font-weight:700;color:var(--cn-brand-d,#14532d);text-align:center;background:#f9fcfa}',
'.bv-mini span b{font-size:1.5rem}',
'.bv-pie{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px 16px;border-top:1px solid var(--cn-brd,#d6e4da)}',
'.bv-pts{display:flex;gap:6px}.bv-pts i{width:9px;height:9px;border-radius:50%;background:#cfe1d5}.bv-pts i.on{background:var(--cn-brand,#15803d);transform:scale(1.25)}',
'.bv-btn{min-height:44px;padding:8px 18px;border-radius:999px;border:2px solid var(--cn-brd,#d6e4da);background:#fff;color:var(--cn-brand-d,#14532d);font:700 .95rem inherit;font-family:inherit;cursor:pointer}',
'.bv-btn:hover:not(:disabled){border-color:var(--cn-brand,#15803d)}.bv-btn:disabled{visibility:hidden}',
'.bv-btn.pri{background:var(--cn-brand,#15803d);border-color:var(--cn-brand,#15803d);color:#fff}.bv-btn.pri:hover{background:var(--cn-brand-d,#14532d)}',
'.bv-saltar{border:0;background:none;color:var(--cn-dim,#587363);text-decoration:underline;font:600 .85rem inherit;font-family:inherit;cursor:pointer;padding:6px}',
'@media(max-width:420px){.bv-cuerpo{padding:4px 16px 6px;min-height:0}.bv-cuerpo h2{font-size:1.35rem}.bv-pie{padding:10px 12px 14px}.bv-btn{padding:8px 14px}}'
].join('\n');
document.head.appendChild(st);

var NIVELES=[
 {n:1,e:'🌱',t:'Básico',s:'6.° y 7.°'},
 {n:2,e:'🌿',t:'Medio',s:'8.° y 9.°'},
 {n:3,e:'🌳',t:'Completo',s:'10.° y 11.°'}
];
var PASOS=[
 function(){return {ico:'🌿',t:'¡Bienvenido a BioNom!',h:
   '<p>La biología se entiende mejor cuando la ves por <b>niveles</b>: desde un <b>átomo</b> hasta <b>toda la biosfera</b>. Cada nivel se forma con piezas del anterior.</p>'+
   '<div class="bv-tira" aria-hidden="true">⚛️<i>→</i>🦠<i>→</i>❤️<i>→</i>🧑<i>→</i>🌳<i>→</i>🌍</div>'+
   '<p>En <b>menos de un minuto</b> te mostramos cómo moverte por el sitio, en 5 pasos cortos.</p>'};},
 function(){var g=nivelGuardado();return {ico:'🎯',t:'¿Con qué curso trabajas?',h:
   '<p>Elige tu nivel. El <b>Juego</b> te mostrará preguntas de ese nivel. Puedes cambiarlo cuando quieras.</p>'+
   '<div class="bv-niv" role="group" aria-label="Nivel de estudio">'+NIVELES.map(function(x){
     return '<button type="button" data-niv="'+x.n+'" aria-pressed="'+(g===x.n)+'"><span class="e" aria-hidden="true">'+x.e+'</span><span><b>'+x.t+'</b><small>'+x.s+'</small></span></button>';}).join('')+'</div>'+
   '<p class="bv-doc">¿Eres docente? Entra al <a href="docente.html">panel docente</a> para armar guías, talleres y evaluaciones.</p>'};},
 function(){return {ico:'🗺️',t:'Empieza por el mapa',h:
   '<ul><li><b>Toca un nivel</b> (cada círculo del mapa): verás qué es, un ejemplo real y dónde lo estudias.</li>'+
   '<li>Cambia el ejemplo con los botones <b>🧑 Tu cuerpo</b>, <b>🌼 Un frailejón</b> o <b>🐆 Un jaguar</b>.</li>'+
   '<li>Usa <b>⬆ Más pequeño</b> y <b>Más grande ⬇</b> para recorrerlos en orden.</li></ul>'+
   '<p class="bv-doc">Los niveles que ya visitaste se marcan con ✓.</p>'};},
 function(){return {ico:'🃏',t:'Luego sigue tu ruta, tarjeta por tarjeta',h:
   '<p>Debajo del mapa hay una <b>ruta numerada</b> de módulos. Cada módulo es un tema general (por ejemplo <b>La célula</b>) dividido en <b>tarjetas</b>:</p>'+
   '<div class="bv-mini" aria-hidden="true"><span><b>🃏</b>Eliges una tarjeta</span><span><b>📖</b>La estudias</span><span><b>➡️</b>Pasas a la siguiente</span></div>'+
   '<p>No hay páginas interminables: vas y vienes entre tarjetas con <b>‹ Anterior</b>, <b>Siguiente ›</b> o volviendo al mazo. Si prefieres leerlo todo seguido, usa <b>Ver todo seguido</b>.</p>'};},
 function(){return {ico:'🎮',t:'Practica y consulta',h:
   '<ul><li><b>🎮 Juego:</b> preguntas con 3 intentos y pistas, crucigrama, sopa de letras y ahorcado.</li>'+
   '<li><b>📋 Hojas de referencia:</b> resúmenes de una página para repasar o imprimir.</li>'+
   '<li><b>🔊 Narración:</b> cada página puede leerse en voz alta.</li></ul>'+
   '<p>Cuando quieras volver a ver esta guía, toca <b>«¿Cómo empiezo?»</b> en la portada.</p>'};}
];

var abierta=null;
function abrir(origen){
  if(abierta)return;
  var i=0,previo=origen||document.activeElement;
  var fondo=document.createElement('div');fondo.className='bv-fondo';
  fondo.innerHTML='<div class="bv-caja" role="dialog" aria-modal="true" aria-labelledby="bv-tit"><div class="bv-cab"><span class="bv-paso" id="bv-num"></span><button type="button" class="bv-x" aria-label="Cerrar la guía">✕</button></div>'+
    '<div class="bv-cuerpo" id="bv-cuerpo" aria-live="polite"></div>'+
    '<div class="bv-pie"><button type="button" class="bv-btn" id="bv-ant">‹ Atrás</button><div class="bv-pts" aria-hidden="true"></div><button type="button" class="bv-btn pri" id="bv-sig">Siguiente ›</button></div></div>';
  document.body.appendChild(fondo);abierta=fondo;
  var caja=fondo.querySelector('.bv-caja'),cuerpo=fondo.querySelector('#bv-cuerpo'),pts=fondo.querySelector('.bv-pts');
  pts.innerHTML=PASOS.map(function(){return '<i></i>';}).join('');
  function pintar(){
    var p=PASOS[i]();
    fondo.querySelector('#bv-num').textContent='Paso '+(i+1)+' de '+PASOS.length;
    cuerpo.innerHTML='<div class="bv-ico" aria-hidden="true">'+p.ico+'</div><h2 id="bv-tit" tabindex="-1">'+p.t+'</h2>'+p.h;
    [].forEach.call(pts.children,function(d,k){d.classList.toggle('on',k===i);});
    fondo.querySelector('#bv-ant').disabled=i===0;
    var sig=fondo.querySelector('#bv-sig');sig.textContent=i===PASOS.length-1?'¡Empezar! 🚀':'Siguiente ›';
    [].forEach.call(cuerpo.querySelectorAll('[data-niv]'),function(b){b.onclick=function(){
      guardarNivel(+b.getAttribute('data-niv'));
      [].forEach.call(cuerpo.querySelectorAll('[data-niv]'),function(o){o.setAttribute('aria-pressed',String(o===b));});
    };});
    cuerpo.querySelector('#bv-tit').focus({preventScroll:true});
  }
  function cerrar(empezar){
    marcar();fondo.remove();abierta=null;document.removeEventListener('keydown',tecla,true);
    if(empezar){var n=document.querySelector('.nodo');if(n){n.dispatchEvent(new MouseEvent('click',{bubbles:true}));var m=document.getElementById('mapa');if(m)m.scrollIntoView({block:'start'});}}
    else if(previo&&previo.focus)try{previo.focus();}catch(e){}
  }
  function siguiente(){if(i<PASOS.length-1){i++;pintar();}else cerrar(true);}
  function atras(){if(i>0){i--;pintar();}}
  function tecla(e){
    if(e.key==='Escape'){e.preventDefault();cerrar(false);}
    else if(e.key==='ArrowRight'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){siguiente();}
    else if(e.key==='ArrowLeft'){atras();}
    else if(e.key==='Tab'){ // el foco se queda dentro de la ventana
      var f=[].filter.call(caja.querySelectorAll('button:not(:disabled),a[href]'),function(x){return x.offsetParent!==null;});
      if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&(document.activeElement===a||document.activeElement===cuerpo.querySelector('#bv-tit'))){e.preventDefault();z.focus();}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
    }
  }
  fondo.querySelector('.bv-x').onclick=function(){cerrar(false);};
  fondo.querySelector('#bv-sig').onclick=siguiente;
  fondo.querySelector('#bv-ant').onclick=atras;
  fondo.addEventListener('mousedown',function(e){if(e.target===fondo)cerrar(false);});
  document.addEventListener('keydown',tecla,true);
  pintar();
}

function arrancar(){
  var b=document.getElementById('btn-bienvenida');
  if(b)b.addEventListener('click',function(){abrir(b);});
  var forzar=false;try{forzar=new URLSearchParams(location.search).get('bienvenida')==='1';}catch(e){}
  if(forzar||!visto())setTimeout(function(){abrir(b);},450);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrancar);else arrancar();
window.BIO_BIENVENIDA={abrir:abrir};
})();
