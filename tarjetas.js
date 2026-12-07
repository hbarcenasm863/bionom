/* ════════════════════════════════════════════════════════════════════════
   tarjetas.js — «Modo tarjetas» de las páginas de contenido (versión 2.112).
   Pedido de un colega docente: las páginas tienen demasiada información para
   desplazarse. Ahora cada página es un TEMA GENERAL (por ejemplo «La célula»)
   y cada una de sus secciones es una TARJETA: se ve un mazo de tarjetas, se
   abre una y se va y se viene entre ellas (anterior, siguiente, volver al mazo).
   - Funciona solo, sin tocar el HTML de la página: usa el índice `.toc` y las
     secciones `.sec[id]` que ya existen. Si la página no los tiene, no hace nada.
   - «Ver todo seguido» devuelve la página larga de siempre (se recuerda en este
     dispositivo: bionom_vista = 'tarjetas' | 'todo').
   - Un enlace con #sección (de otra página o del índice) abre esa tarjeta.
   - Las tarjetas ocultas usan display:none (la narración solo lee lo visible);
     al abrir una se avisa a las simulaciones con un evento «resize».
   - Al imprimir se muestra todo.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var toc=document.querySelector('.toc');
var main=document.querySelector('main');
var secs=[].slice.call(document.querySelectorAll('main .sec[id]'));
if(!toc||!main||secs.length<4)return;

var LLAVE='bionom_vista';
function leerModo(){try{return localStorage.getItem(LLAVE)==='todo'?'todo':'tarjetas';}catch(e){return 'tarjetas';}}
function guardarModo(m){try{localStorage.setItem(LLAVE,m);}catch(e){}}
var modo=leerModo();
var actual=-1; // índice de la tarjeta abierta; -1 = se ve el mazo
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

/* ── estilos (van aquí para no tocar bio.css en todas las páginas) ── */
var st=document.createElement('style');
st.textContent=[
'.tj-mazo{margin:0 0 30px}',
'.tj-cab{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin:0 0 14px}',
'.tj-cab h2{font-family:var(--cn-serif);font-weight:800;font-size:clamp(1.25rem,3vw,1.6rem);color:var(--cn-brand-d);margin:0;line-height:1.2}',
'.tj-cab p{margin:2px 0 0;color:var(--cn-dim);font-size:.95rem}',
'.tj-prog{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.85rem;color:var(--cn-brand-d)}',
'.tj-prog i{display:block;width:110px;height:8px;border-radius:99px;background:#e1efe5;overflow:hidden}',
'.tj-prog i b{display:block;height:100%;background:var(--cn-ok,#15803d);border-radius:99px}',
'.tj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}',
'.tj-t{position:relative;display:flex;flex-direction:column;gap:6px;text-align:left;padding:16px 16px 14px;border-radius:var(--cn-r);background:#fff;border:1.5px solid var(--cn-brd);box-shadow:var(--cn-sh);color:var(--cn-tx);font:inherit;cursor:pointer;min-height:150px;transition:transform .15s,box-shadow .15s,border-color .15s}',
'.tj-t:hover,.tj-t:focus-visible{border-color:var(--cn-brand);box-shadow:var(--cn-sh-h);transform:translateY(-2px);outline:none}',
'.tj-t:focus-visible{outline:3px solid #f08c1e;outline-offset:2px}',
'.tj-t .tj-n{position:absolute;top:10px;right:12px;font:700 .75rem var(--cn-mono);color:var(--cn-brand)}',
'.tj-t .tj-e{font-size:2rem;line-height:1}',
'.tj-t b{font-size:1.02rem;line-height:1.25;color:var(--cn-brand-d)}',
'.tj-t small{color:var(--cn-dim);font-size:.84rem;line-height:1.35}',
'.tj-t .tj-ir{margin-top:auto;font-weight:700;font-size:.82rem;color:var(--cn-brand)}',
'.tj-t.visto{background:#f4fbf6}',
'.tj-t.visto .tj-n::after{content:" ✓";color:var(--cn-ok,#15803d)}',
'.tj-barra{display:none;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 16px;padding:8px 10px;background:#fff;border:1px solid var(--cn-brd);border-radius:var(--cn-r);box-shadow:var(--cn-sh)}',
'.tj-barra .tj-donde{flex:1 1 160px;text-align:center;font-weight:700;font-size:.88rem;color:var(--cn-brand-d);line-height:1.25}',
'.tj-barra .tj-donde small{display:block;font-weight:600;color:var(--cn-dim)}',
'.tj-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;border:1.5px solid var(--cn-brd);background:#f3f8f4;color:var(--cn-brand-d);font:700 .88rem inherit;font-family:inherit;cursor:pointer}',
'.tj-b:hover:not(:disabled){background:var(--cn-brand-l);border-color:var(--cn-brand)}',
'.tj-b:disabled{opacity:.45;cursor:default}',
'.tj-b.pri{background:var(--cn-brand);border-color:var(--cn-brand);color:#fff}',
'.tj-b.pri:hover:not(:disabled){background:var(--cn-brand-d);color:#fff}',
'.tj-pie{display:none;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:26px 0 0;padding-top:16px;border-top:1px dashed var(--cn-brd)}',
'.tj-pie .tj-b{flex:1 1 180px}',
'.tj-modo{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:5px 12px;border-radius:999px;border:1px dashed var(--cn-brand);background:transparent;color:var(--cn-brand-d);font:700 .82rem inherit;font-family:inherit;cursor:pointer}',
'.tj-modo:hover{background:var(--cn-brand-l)}',
/* estados */
'body.tj-on:not(.tj-ver) .tj-mazo{display:block}',
'body.tj-on.tj-ver .tj-mazo{display:none}',
'body.tj-on .tj-mazo-off{display:none}',
'body.tj-on .sec[id]{display:none}',
'body.tj-on .sec[id].tj-act{display:block}',
'body.tj-on.tj-ver .tj-barra{display:flex}',
'body.tj-on.tj-ver .tj-pie{display:flex}',
'body.tj-on.tj-ver .tj-intro{display:none!important}',
'body.tj-on.tj-ver .cn-page-head>p,body.tj-on.tj-ver .cn-page-head .nivel-chip{display:none}',
'body.tj-on.tj-ver .cn-page-head{padding-bottom:6px;margin-bottom:10px}',
'body.tj-on:not(.tj-ver) .toc{display:none}',
'body:not(.tj-on) .tj-mazo,body:not(.tj-on) .tj-barra,body:not(.tj-on) .tj-pie{display:none}',
'@media print{.tj-mazo,.tj-barra,.tj-pie,.tj-modo{display:none!important}body.tj-on .sec[id]{display:block!important}body.tj-on .tj-intro{display:block!important}}',
'@media(max-width:640px){.tj-grid{grid-template-columns:1fr 1fr;gap:10px}.tj-t{min-height:130px;padding:14px 12px 12px}.tj-t small{display:none}.tj-barra .tj-b span.tj-tx{display:none}.tj-barra .tj-donde{order:-1;flex-basis:100%}.tj-barra{position:sticky;top:48px;z-index:60}}'
].join('\n');
document.head.appendChild(st);

/* ── datos de cada tarjeta, tomados del índice y de la propia sección ── */
var tar=secs.map(function(s,i){
  var a=toc.querySelector('a[href="#'+s.id+'"]');
  var ico='📌',corto='';
  if(a){
    var t=(a.innerHTML||'').trim(),m=t.match(/^(<span[^>]*>.*?<\/span>|[^\s<]+)\s*([\s\S]*)$/);
    if(m&&!/^[A-Za-zÁÉÍÓÚÑáéíóúñ0-9]/.test(m[1].replace(/<[^>]+>/g,''))){ico=m[1];corto=m[2].replace(/<[^>]+>/g,'').trim();}
    else corto=a.textContent.trim();
  }
  var h=s.querySelector(':scope>h2'),n=h&&h.querySelector('.n');
  var titulo=h?h.textContent.replace(n?n.textContent:'','').trim():corto;
  var lead=s.querySelector(':scope>.lead');
  var d=lead?lead.textContent.replace(/\s+/g,' ').trim():'';
  if(d.length>115)d=d.slice(0,112).replace(/\s+\S*$/,'')+'…';
  return {s:s,id:s.id,ico:ico,corto:corto||titulo,titulo:titulo,desc:d,num:n?n.textContent.trim():String(i+1)};
});

/* ── lo que está antes de la primera sección es la introducción (solo en el mazo) ── */
var primera=secs[0];
[].slice.call(main.children).forEach(function(el){
  if(el===primera)return;
  if(el.compareDocumentPosition(primera)&Node.DOCUMENT_POSITION_FOLLOWING){ // el está antes que la primera sección
    if(el.matches('.cn-page-head,.toc,.sub-nav,script,style,.tj-mazo,.tj-barra'))return;
    el.classList.add('tj-intro');
  }
});

/* ── mazo de tarjetas ── */
var h1=document.querySelector('.cn-page-head h1');
var tema=h1?h1.textContent.trim():'este tema';
var mazo=document.createElement('section');
mazo.className='tj-mazo';mazo.id='tj-mazo';mazo.setAttribute('aria-label','Tarjetas de '+tema);
var cab=main.querySelector(':scope>.cn-page-head');
if(cab)cab.parentNode.insertBefore(mazo,cab.nextSibling);else primera.parentNode.insertBefore(mazo,primera);

function visto(t){try{var s=JSON.parse(localStorage.getItem('bionom_secciones')||'{}');var p=location.pathname.split('/').pop()||'index.html';
  return !!(window.BIO&&BIO.actual&&s[BIO.actual.id+'#'+t.id]);}catch(e){return false;}}
function pintarMazo(){
  var hechas=tar.filter(visto).length;
  mazo.innerHTML='<div class="tj-cab"><div><h2>Elige una tarjeta de «'+esc(tema)+'»</h2><p>Cada tarjeta es una parte del tema. Abre la que quieras y ve y vuelve entre ellas.</p></div>'+
    '<div style="display:grid;gap:8px;justify-items:end"><span class="tj-prog" aria-label="Tarjetas vistas">'+hechas+' de '+tar.length+' vistas <i><b style="width:'+Math.round(100*hechas/tar.length)+'%"></b></i></span>'+
    '<button type="button" class="tj-modo" data-tj="todo">📜 Ver todo seguido</button></div></div>'+
    '<div class="tj-grid" role="list">'+tar.map(function(t,i){
      return '<button type="button" role="listitem" class="tj-t'+(visto(t)?' visto':'')+'" data-i="'+i+'" aria-label="Tarjeta '+(i+1)+': '+esc(t.titulo)+(visto(t)?' (vista)':'')+'">'+
        '<span class="tj-n">'+esc(t.num)+'</span><span class="tj-e" aria-hidden="true">'+t.ico+'</span><b>'+esc(t.titulo)+'</b>'+(t.desc?'<small>'+esc(t.desc)+'</small>':'')+'<span class="tj-ir">Abrir →</span></button>';}).join('')+'</div>';
}

/* ── barra de arriba y botones de abajo ── */
var barra=document.createElement('div');
barra.className='tj-barra';barra.setAttribute('role','navigation');barra.setAttribute('aria-label','Moverse entre las tarjetas');
primera.parentNode.insertBefore(barra,primera);
function pintarBarra(){
  var i=actual,t=tar[i];if(!t)return;
  barra.innerHTML='<button type="button" class="tj-b" data-tj="mazo">🃏 <span class="tj-tx">Todas las tarjetas</span></button>'+
    '<button type="button" class="tj-b" data-tj="ant" '+(i===0?'disabled':'')+' aria-label="Tarjeta anterior">‹ <span class="tj-tx">Anterior</span></button>'+
    '<div class="tj-donde" aria-live="polite">'+t.ico+' '+esc(t.titulo)+'<small>Tarjeta '+(i+1)+' de '+tar.length+'</small></div>'+
    '<button type="button" class="tj-b pri" data-tj="sig" '+(i===tar.length-1?'disabled':'')+' aria-label="Tarjeta siguiente"><span class="tj-tx">Siguiente</span> ›</button>'+
    '<button type="button" class="tj-modo" data-tj="todo">📜 Ver todo</button>';
}
tar.forEach(function(t,i){
  var p=document.createElement('div');p.className='tj-pie';
  var ant=tar[i-1],sig=tar[i+1];
  p.innerHTML=(ant?'<button type="button" class="tj-b" data-tj="ant">‹ '+ant.ico+' '+esc(ant.corto)+'</button>':'<button type="button" class="tj-b" data-tj="mazo">🃏 Todas las tarjetas</button>')+
    (sig?'<button type="button" class="tj-b pri" data-tj="sig">'+sig.ico+' '+esc(sig.corto)+' ›</button>':'<button type="button" class="tj-b pri" data-tj="mazo">🃏 Terminar: volver a las tarjetas</button>');
  // va antes de la navegación entre módulos (.sig) si la hay
  var nav=t.s.querySelector(':scope>.sig');
  if(nav)t.s.insertBefore(p,nav);else t.s.appendChild(p);
});

/* ── cambio de vista ── */
function avisar(){
  requestAnimationFrame(function(){
    try{window.dispatchEvent(new Event('resize'));}catch(e){}
    document.dispatchEvent(new CustomEvent('bio-tarjeta',{detail:{id:actual>=0?tar[actual].id:null}}));
  });
}
function mostrar(i,sinScroll){
  actual=i;
  tar.forEach(function(t,k){t.s.classList.toggle('tj-act',k===i);});
  document.body.classList.toggle('tj-ver',i>=0);
  if(i>=0){pintarBarra();}else{pintarMazo();}
  var tit=document.querySelector('.tj-act>h2');
  if(!sinScroll){
    var y=(i>=0?barra:mazo).getBoundingClientRect().top+window.pageYOffset-(i>=0?112:70);
    window.scrollTo(0,Math.max(0,y));
  }
  var a=toc.querySelectorAll('a[href^="#"]');a.forEach(function(l){l.classList.toggle('on',i>=0&&l.getAttribute('href')==='#'+tar[i].id);});
  if(i>=0&&tit){tit.setAttribute('tabindex','-1');try{tit.focus({preventScroll:true});}catch(e){}}
  avisar();
}
function abrir(i,empujar){
  if(i<0||i>=tar.length)return;
  if(empujar!==false&&location.hash!=='#'+tar[i].id){history.pushState({tj:i},'',location.pathname+location.search+'#'+tar[i].id);}
  mostrar(i);
}
function volverMazo(empujar){
  if(empujar!==false&&location.hash){history.pushState({tj:-1},'',location.pathname+location.search);}
  mostrar(-1);
}
function indiceDeHash(){
  var h=decodeURIComponent((location.hash||'').slice(1));if(!h)return -1;
  var el=document.getElementById(h);if(!el)return -1;
  var s=el.closest('.sec[id]');
  for(var k=0;k<tar.length;k++)if(tar[k].s===s)return k;
  return -1;
}
function activarModo(m,sinScroll){
  modo=m;guardarModo(m);
  document.body.classList.toggle('tj-on',m==='tarjetas');
  if(m==='tarjetas'){
    var k=indiceDeHash();
    mostrar(k,sinScroll);
  }else{
    document.body.classList.remove('tj-ver');
    tar.forEach(function(t){t.s.classList.remove('tj-act');});
    actual=-1;avisar();
  }
  pintarToggleToc();
}
function pintarToggleToc(){
  var b=toc.querySelector('.tj-modo');
  if(modo==='todo'){
    if(!b){b=document.createElement('button');b.type='button';b.className='tj-modo';b.setAttribute('data-tj','tarjetas');toc.appendChild(b);}
    b.textContent='🃏 Ver por tarjetas';b.setAttribute('data-tj','tarjetas');
  }else if(b){b.remove();}
}

/* ── eventos ── */
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('.tj-t');
  if(t&&mazo.contains(t)){abrir(+t.getAttribute('data-i'));return;}
  var b=e.target.closest&&e.target.closest('[data-tj]');
  if(b&&(main.contains(b))){
    var a=b.getAttribute('data-tj');
    if(a==='todo'){activarModo('todo',true);var y=document.querySelector('.tj-act,.sec[id]');}
    else if(a==='tarjetas'){activarModo('tarjetas');}
    else if(a==='mazo')volverMazo();
    else if(a==='ant')abrir(actual-1);
    else if(a==='sig')abrir(actual+1);
    return;
  }
  // enlaces del índice o de la propia página (#sección) → abrir esa tarjeta
  var l=e.target.closest&&e.target.closest('a[href^="#"]');
  if(l&&modo==='tarjetas'&&l.getAttribute('href').length>1&&!e.defaultPrevented){
    var id=decodeURIComponent(l.getAttribute('href').slice(1)),el=document.getElementById(id);
    var s=el&&el.closest('.sec[id]'),k=-1;
    for(var j=0;j<tar.length;j++)if(tar[j].s===s)k=j;
    if(k>=0){
      e.preventDefault();
      if(k!==actual){abrir(k);if(el!==s)setTimeout(function(){el.scrollIntoView({block:'start'});},60);}
      else if(el!==s)el.scrollIntoView({behavior:'smooth',block:'start'});
      else window.scrollTo({top:Math.max(0,barra.getBoundingClientRect().top+window.pageYOffset-112),behavior:'smooth'});
    }
  }
});
function alCambiarHistorial(){if(modo!=='tarjetas')return;var k=indiceDeHash();mostrar(k,true);if(k>=0)window.scrollTo(0,Math.max(0,barra.getBoundingClientRect().top+window.pageYOffset-112));}
window.addEventListener('popstate',alCambiarHistorial);
window.addEventListener('hashchange',alCambiarHistorial);
// al terminar una tarjeta (el chequeo la marca como vista) se actualiza el avance del mazo
document.addEventListener('click',function(){if(modo==='tarjetas'&&actual<0)setTimeout(pintarMazo,0);});

/* ── arranque ── */
// ?vista=todo en el enlace fuerza la página larga (para imprimir o compartir)
try{var q=new URLSearchParams(location.search).get('vista');if(q==='todo')modo='todo';}catch(e){}
document.body.classList.toggle('tj-on',modo==='tarjetas');
if(modo==='tarjetas'){mostrar(indiceDeHash(),true);if(indiceDeHash()>=0)setTimeout(function(){window.scrollTo(0,Math.max(0,barra.getBoundingClientRect().top+window.pageYOffset-112));},80);}
pintarToggleToc();
window.BIO_TARJETAS={abrir:abrir,mazo:volverMazo,modo:function(m){activarModo(m);},cantidad:tar.length};
})();
