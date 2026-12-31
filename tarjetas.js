/* ════════════════════════════════════════════════════════════════════════
   tarjetas.js — «Modo tarjetas» de las páginas de contenido (versión 2.112).
   El mismo archivo en BioNom, ChromaNom e IonNom: solo cambia el bloque SITIO
   (qué elementos son las secciones, cómo se llama el encabezado y los colores).
   Pedido de un colega docente: las páginas tienen demasiada información para
   desplazarse. Cada página es un TEMA GENERAL (por ejemplo «La célula») y cada
   una de sus secciones es una TARJETA: se ve un mazo, se abre una y se va y se
   viene entre ellas (anterior, siguiente, volver al mazo).
   - No toca el HTML de la página: usa las secciones que ya existen (y el índice
     `.toc` si lo hay; si no, arma las tarjetas con el <h2> de cada sección).
   - «Ver todo seguido» devuelve la página larga de siempre (se recuerda en este
     dispositivo) y ?vista=todo en el enlace también la fuerza.
   - Un enlace con #sección (de otra página, del índice o de la misma) abre esa tarjeta.
   - Lo que queda entre dos secciones (por ejemplo un recuadro suelto) viaja con la
     sección anterior; lo que queda al final, con la última tarjeta.
   - Las tarjetas ocultas usan display:none (la narración solo lee lo visible); al
     abrir una se lanza «resize» y el evento «bio-tarjeta» para las simulaciones.
   - Al imprimir se muestra todo.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
/* ── lo único que cambia de un sitio a otro ── */
var SITIO={
  sec:'main .sec[id]',          // secciones (cada una será una tarjeta)
  cab:'.cn-page-head',          // encabezado de la página
  toc:'.toc',                   // índice de la página, si lo hay
  clave:'bionom',               // prefijo del almacenamiento local
  c:{brand:'var(--cn-brand)',brandD:'var(--cn-brand-d)',brandL:'var(--cn-brand-l)',brd:'var(--cn-brd)',surf:'#fff',
     tx:'var(--cn-tx)',dim:'var(--cn-dim)',r:'var(--cn-r)',sh:'var(--cn-sh)',shH:'var(--cn-sh-h)',ok:'var(--cn-ok,#15803d)',
     serif:'var(--cn-serif)',mono:'var(--cn-mono)',sobre:'#fff',tope:'48px'}
};

var todas=[].slice.call(document.querySelectorAll(SITIO.sec)).filter(function(s){return !s.closest('[role="tabpanel"],.tab-panel,.screen,.tj-mazo');});
if(!todas.length)return;
/* las secciones de la página son las que comparten el mismo contenedor (el más frecuente) */
var cuenta=[],mejor=null;
todas.forEach(function(s){var p=s.parentElement,e=cuenta.filter(function(c){return c.p===p;})[0];if(!e){e={p:p,n:0};cuenta.push(e);}e.n++;if(!mejor||e.n>mejor.n)mejor=e;});
var cont=mejor.p;
var secs=todas.filter(function(s){return s.parentElement===cont;});
if(secs.length<4)return;
var toc=SITIO.toc?document.querySelector(SITIO.toc):null;

var LLAVE=SITIO.clave+'_vista',VISTAS=SITIO.clave+'_tarjetas';
function leerModo(){try{return localStorage.getItem(LLAVE)==='todo'?'todo':'tarjetas';}catch(e){return 'tarjetas';}}
function guardarModo(m){try{localStorage.setItem(LLAVE,m);}catch(e){}}
var PAG=(location.pathname.split('/').pop()||'index.html').toLowerCase();
var propias={};try{propias=(JSON.parse(localStorage.getItem(VISTAS)||'{}'))[PAG]||{};}catch(e){}
function marcarVista(id){if(propias[id])return;propias[id]=1;try{var t=JSON.parse(localStorage.getItem(VISTAS)||'{}');t[PAG]=propias;localStorage.setItem(VISTAS,JSON.stringify(t));}catch(e){}}
var modo=leerModo();
var actual=-1; // índice de la tarjeta abierta; -1 = se ve el mazo
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function slug(t){return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'tarjeta';}

/* ── estilos (van aquí para no tocar la hoja de estilos de cada página) ── */
var C=SITIO.c;
var st=document.createElement('style');
st.textContent=('@media screen{\n'+[
':root{--tj-b:'+C.brand+';--tj-bd:'+C.brandD+';--tj-bl:'+C.brandL+';--tj-brd:'+C.brd+';--tj-s:'+C.surf+';--tj-tx:'+C.tx+';--tj-dim:'+C.dim+';--tj-r:'+C.r+';--tj-sh:'+C.sh+';--tj-shh:'+C.shH+';--tj-ok:'+C.ok+';--tj-serif:'+C.serif+';--tj-mono:'+C.mono+';--tj-on:'+C.sobre+'}',
'.tj-mazo{margin:0 0 30px}',
'.tj-cab{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin:0 0 14px}',
'.tj-cab h2{font-family:var(--tj-serif);font-weight:800;font-size:clamp(1.25rem,3vw,1.6rem);color:var(--tj-bd);margin:0;line-height:1.2}',
'.tj-cab p{margin:2px 0 0;color:var(--tj-dim);font-size:.95rem}',
'.tj-prog{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.85rem;color:var(--tj-bd)}',
'.tj-prog i{display:block;width:110px;height:8px;border-radius:99px;background:var(--tj-brd);overflow:hidden}',
'.tj-prog i b{display:block;height:100%;background:var(--tj-ok);border-radius:99px}',
'.tj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}',
'.tj-t{position:relative;display:flex;flex-direction:column;gap:6px;text-align:left;padding:16px 16px 14px;border-radius:var(--tj-r);background:var(--tj-s);border:1.5px solid var(--tj-brd);box-shadow:var(--tj-sh);color:var(--tj-tx);font:inherit;cursor:pointer;min-height:150px;transition:transform .15s,box-shadow .15s,border-color .15s}',
'.tj-t:hover,.tj-t:focus-visible{border-color:var(--tj-b);box-shadow:var(--tj-shh);transform:translateY(-2px)}',
'.tj-t:focus-visible{outline:3px solid #f08c1e;outline-offset:2px}',
'.tj-t .tj-n{position:absolute;top:10px;right:12px;font:700 .75rem var(--tj-mono);color:var(--tj-b)}',
'.tj-t .tj-e{font-size:2rem;line-height:1;min-height:2rem}',
'.tj-t .tj-e.num{display:grid;place-items:center;width:2.1rem;height:2.1rem;border-radius:50%;background:var(--tj-bl);color:var(--tj-bd);font:800 1rem var(--tj-mono)}',
'.tj-t b{font-size:1.02rem;line-height:1.25;color:var(--tj-bd)}',
'.tj-t small{color:var(--tj-dim);font-size:.84rem;line-height:1.35}',
'.tj-t .tj-ir{margin-top:auto;font-weight:700;font-size:.82rem;color:var(--tj-b)}',
'.tj-t.visto .tj-n::after{content:" ✓";color:var(--tj-ok)}',
'.tj-barra{display:none;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 16px;padding:8px 10px;background:var(--tj-s);border:1px solid var(--tj-brd);border-radius:var(--tj-r);box-shadow:var(--tj-sh);color:var(--tj-tx)}',
'.tj-barra .tj-donde{flex:1 1 160px;text-align:center;font-weight:700;font-size:.88rem;color:var(--tj-bd);line-height:1.25}',
'.tj-barra .tj-donde small{display:block;font-weight:600;color:var(--tj-dim)}',
'.tj-ir-a{max-width:100%;min-height:36px;padding:4px 8px;border-radius:999px;border:1.5px solid var(--tj-brd);background:var(--tj-s);color:var(--tj-tx);font:600 .82rem inherit;font-family:inherit}',
'.tj-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;border:1.5px solid var(--tj-brd);background:var(--tj-bl);color:var(--tj-bd);font:700 .88rem inherit;font-family:inherit;cursor:pointer}',
'.tj-b:hover:not(:disabled){border-color:var(--tj-b)}',
'.tj-b:disabled{opacity:.45;cursor:default}',
'.tj-b.pri{background:var(--tj-b);border-color:var(--tj-b);color:var(--tj-on)}',
'.tj-b.pri:hover:not(:disabled){filter:brightness(.9)}',
'.tj-pie{display:none;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:26px 0 0;padding-top:16px;border-top:1px dashed var(--tj-brd)}',
'.tj-pie .tj-b{flex:1 1 180px}',
'.tj-modo{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:5px 12px;border-radius:999px;border:1px dashed var(--tj-b);background:transparent;color:var(--tj-bd);font:700 .82rem inherit;font-family:inherit;cursor:pointer}',
'.tj-modo:hover{background:var(--tj-bl)}',
/* estados */
'.tj-mazo,.tj-barra{display:none}',
'body.tj-on:not(.tj-ver) .tj-mazo{display:block}',
'body.tj-on .tj-m:not(.tj-act){display:none!important}',
'body.tj-on.tj-ver .tj-barra{display:flex}',
'body.tj-on.tj-ver .tj-pie{display:flex}',
'body.tj-on.tj-ver .tj-intro{display:none!important}',
'body.tj-on.tj-ver '+SITIO.cab+' p,body.tj-on.tj-ver '+SITIO.cab+' .nivel-chip{display:none}',
'body.tj-on:not(.tj-ver) .toc,body.tj-on #toc-fab,body.tj-on #toc-panel{display:none!important}',
'@media(max-width:640px){.tj-barra .tj-ir-a{display:none}.tj-grid{grid-template-columns:1fr 1fr;gap:10px}.tj-t{min-height:130px;padding:14px 12px 12px}.tj-t small{display:none}.tj-barra .tj-b span.tj-tx{display:none}.tj-barra .tj-donde{order:-1;flex-basis:100%}.tj-barra{position:sticky;top:'+C.tope+';z-index:60}}'
].join('\n')+'\n}');
document.head.appendChild(st);

/* ── grupos: cada sección con lo que queda hasta la siguiente ── */
var hijos=[].slice.call(cont.children),grupos=[],g=null,intro=[];
hijos.forEach(function(el){
  var i=secs.indexOf(el);
  if(i>=0){g={s:el,els:[el]};grupos.push(g);}
  else if(g){if(!el.matches('script,style,.tj-mazo,.tj-barra'))g.els.push(el);}
  else if(!el.matches('script,style,.tj-mazo,.tj-barra'))intro.push(el);
});
var cab=document.querySelector(SITIO.cab);
intro.forEach(function(el){if(el!==cab&&!el.matches(SITIO.cab)&&!el.contains(cab)&&!(toc&&(el===toc||el.contains(toc)))&&!el.matches('.sub-nav'))el.classList.add('tj-intro');});

/* ── datos de cada tarjeta ── */
var EMOJI=/^(\p{Extended_Pictographic}[‍️\p{Extended_Pictographic}]*|<span[^>]*>.*?<\/span>)\s*/u;
var tar=grupos.map(function(gr,i){
  var s=gr.s,ico='',corto='';
  var h=s.querySelector('h2')||s.querySelector('h3');
  var c=h?h.cloneNode(true):null;
  if(c)[].forEach.call(c.querySelectorAll('button,.n,.tts-btn,.narr-btn,small'),function(x){x.remove();});
  var n=h&&h.querySelector('.n');
  var titulo=c?c.textContent.replace(/\s+/g,' ').trim():'Tarjeta '+(i+1);
  var a=toc?toc.querySelector('a[href="#'+s.id+'"]'):null;
  if(a){
    var tx=a.innerHTML.trim(),m=tx.match(/^(\p{Extended_Pictographic}[‍️\p{Extended_Pictographic}]*|<span[^>]*>.*?<\/span>)\s*([\s\S]*)$/u);
    if(m){ico=m[1];corto=m[2].replace(/<[^>]+>/g,'').trim();}else corto=a.textContent.trim();
  }
  var me=titulo.match(EMOJI);
  if(me){if(!ico)ico=me[1];titulo=titulo.replace(EMOJI,'').trim();}
  if(!corto)corto=titulo;
  var lead=s.querySelector(':scope>.lead')||s.querySelector(':scope>p')||s.querySelector(':scope>div>p');
  var d=lead?lead.textContent.replace(/\s+/g,' ').trim():'';
  if(d.length>115)d=d.slice(0,112).replace(/\s+\S*$/,'')+'…';
  return {s:s,els:gr.els,id:s.id,ico:ico,corto:corto,titulo:titulo,desc:d,num:n?n.textContent.trim():String(i+1)};
});
// ids para las secciones que no tienen (así el enlace #… puede abrir la tarjeta)
tar.forEach(function(t,i){
  if(t.s.id)return;
  var b='t-'+slug(t.titulo),id=b,k=2;while(document.getElementById(id))id=b+'-'+k++;
  t.s.id=id;t.id=id;
});
tar.forEach(function(t){t.els.forEach(function(el){el.classList.add('tj-m');el.setAttribute('data-tj-g',t.id);});});

/* ── mazo de tarjetas ── */
var h1=document.querySelector('h1');
var tema=(h1?h1.textContent.replace(/^[^\p{L}\p{N}¿¡«]+/u,'').trim():'')||'este tema';
var mazo=document.createElement('section');
mazo.className='tj-mazo';mazo.id='tj-mazo';mazo.setAttribute('aria-label','Tarjetas de '+tema);
var ref=tar[0].els[0];
if(cab&&cab.parentNode===cont)cab.parentNode.insertBefore(mazo,cab.nextSibling);else cont.insertBefore(mazo,ref);

function visto(t){return !!(propias[t.id]||(window.BIO&&BIO.actual&&BIO.secciones&&BIO.secciones[BIO.actual.id+'#'+t.id]));}
function pintarMazo(){
  var hechas=tar.filter(visto).length;
  mazo.innerHTML='<div class="tj-cab"><div><h2>Elige una tarjeta de «'+esc(tema)+'»</h2><p>Cada tarjeta es una parte del tema. Abre la que quieras y ve y vuelve entre ellas.</p></div>'+
    '<div style="display:grid;gap:8px;justify-items:end"><span class="tj-prog" aria-label="Tarjetas vistas">'+hechas+' de '+tar.length+' vistas <i><b style="width:'+Math.round(100*hechas/tar.length)+'%"></b></i></span>'+
    '<button type="button" class="tj-modo" data-tj="todo">📜 Ver todo seguido</button></div></div>'+
    '<div class="tj-grid" role="list">'+tar.map(function(t,i){
      var v=visto(t);
      return '<button type="button" role="listitem" class="tj-t'+(v?' visto':'')+'" data-i="'+i+'" aria-label="Tarjeta '+(i+1)+': '+esc(t.titulo)+(v?' (vista)':'')+'">'+
        (t.ico?'<span class="tj-n">'+esc(t.num)+'</span>':'')+(t.ico?'<span class="tj-e" aria-hidden="true">'+t.ico+'</span>':'<span class="tj-e num" aria-hidden="true">'+(i+1)+'</span>')+'<b>'+esc(t.titulo)+'</b>'+(t.desc?'<small>'+esc(t.desc)+'</small>':'')+'<span class="tj-ir">Abrir →</span></button>';}).join('')+'</div>';
}

/* ── barra de arriba y botones de abajo ── */
var barra=document.createElement('div');
barra.className='tj-barra';barra.setAttribute('role','navigation');barra.setAttribute('aria-label','Moverse entre las tarjetas');
cont.insertBefore(barra,ref);
function pintarBarra(){
  var i=actual,t=tar[i];if(!t)return;
  barra.innerHTML='<button type="button" class="tj-b" data-tj="mazo">🃏 <span class="tj-tx">Todas las tarjetas</span></button>'+
    '<button type="button" class="tj-b" data-tj="ant" '+(i===0?'disabled':'')+' aria-label="Tarjeta anterior">‹ <span class="tj-tx">Anterior</span></button>'+
    '<div class="tj-donde" aria-live="polite">'+(t.ico?t.ico+' ':'')+esc(t.titulo)+'<small>Tarjeta '+(i+1)+' de '+tar.length+'</small></div>'+
    '<button type="button" class="tj-b pri" data-tj="sig" '+(i===tar.length-1?'disabled':'')+' aria-label="Tarjeta siguiente"><span class="tj-tx">Siguiente</span> ›</button>'+
    (toc?'':'<select class="tj-ir-a" aria-label="Ir a otra tarjeta">'+tar.map(function(x,k){return '<option value="'+k+'"'+(k===i?' selected':'')+'>'+(k+1)+'. '+esc(x.titulo.slice(0,48))+'</option>';}).join('')+'</select>')+
    '<button type="button" class="tj-modo" data-tj="todo">📜 Ver todo</button>';
}
tar.forEach(function(t,i){
  var p=document.createElement('div');p.className='tj-pie tj-m';p.setAttribute('data-tj-g',t.id);t.els.push(p);
  var ant=tar[i-1],sig=tar[i+1];
  p.innerHTML=(ant?'<button type="button" class="tj-b" data-tj="ant">‹ '+(ant.ico?ant.ico+' ':'')+esc(ant.corto)+'</button>':'<button type="button" class="tj-b" data-tj="mazo">🃏 Todas las tarjetas</button>')+
    (sig?'<button type="button" class="tj-b pri" data-tj="sig">'+(sig.ico?sig.ico+' ':'')+esc(sig.corto)+' ›</button>':'<button type="button" class="tj-b pri" data-tj="mazo">🃏 Terminar: volver a las tarjetas</button>')+'<i class="tj-fin" aria-hidden="true"></i>';
  var nav=t.s.querySelector(':scope>.sig');
  if(nav)t.s.insertBefore(p,nav);
  else{var ult=t.els[t.els.length-2];ult.parentNode.insertBefore(p,ult.nextSibling);}
});
// una tarjeta se da por vista cuando se llega a su final
var fin=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;var id=e.target.parentNode.getAttribute('data-tj-g');
  if(actual>=0&&tar[actual].id===id){marcarVista(id);}
});}):null;
if(fin)[].forEach.call(document.querySelectorAll('.tj-fin'),function(x){fin.observe(x);});

/* ── cambio de vista ── */
function avisar(){
  requestAnimationFrame(function(){
    try{window.dispatchEvent(new Event('resize'));}catch(e){}
    document.dispatchEvent(new CustomEvent('bio-tarjeta',{detail:{id:actual>=0?tar[actual].id:null}}));
  });
}
function inicioY(){return barra.getBoundingClientRect().top+window.pageYOffset-112;}
function mostrar(i,sinScroll){
  actual=i;
  tar.forEach(function(t,k){t.els.forEach(function(el){el.classList.toggle('tj-act',k===i);});});
  document.body.classList.toggle('tj-ver',i>=0);
  document.body.classList.toggle('tj-ult',i===tar.length-1);
  if(i>=0){pintarBarra();}else{pintarMazo();}
  if(!sinScroll){
    var y=i>=0?inicioY():mazo.getBoundingClientRect().top+window.pageYOffset-70;
    window.scrollTo(0,Math.max(0,y));
  }
  if(toc)[].forEach.call(toc.querySelectorAll('a[href^="#"]'),function(l){l.classList.toggle('on',i>=0&&l.getAttribute('href')==='#'+tar[i].id);});
  if(i>=0){var tit=tar[i].s.querySelector('h2,h3');if(tit){if(!tit.hasAttribute('tabindex'))tit.setAttribute('tabindex','-1');try{tit.focus({preventScroll:true});}catch(e){}}}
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
function indiceDe(el){
  if(!el)return -1;
  for(var k=0;k<tar.length;k++)if(tar[k].els.some(function(x){return x===el||x.contains(el);}))return k;
  return -1;
}
function indiceDeHash(){
  var h=decodeURIComponent((location.hash||'').slice(1));if(!h)return -1;
  return indiceDe(document.getElementById(h));
}
function activarModo(m,sinScroll){
  modo=m;guardarModo(m);
  document.body.classList.toggle('tj-on',m==='tarjetas');
  if(m==='tarjetas'){mostrar(indiceDeHash(),sinScroll);}
  else{
    document.body.classList.remove('tj-ver','tj-ult');
    tar.forEach(function(t){t.els.forEach(function(el){el.classList.remove('tj-act');});});
    actual=-1;avisar();
  }
  pintarToggleToc();
}
var cajaModo=null;
function pintarToggleToc(){
  if(!cajaModo){
    cajaModo=toc||document.createElement('div');
    if(!toc){cajaModo.style.cssText='margin:0 0 14px;text-align:right';cont.insertBefore(cajaModo,(cab&&cab.parentNode===cont?cab.nextSibling:ref));}
  }
  var b=cajaModo.querySelector('.tj-modo[data-tj="tarjetas"]');
  if(modo==='todo'){
    if(!b){b=document.createElement('button');b.type='button';b.className='tj-modo';b.setAttribute('data-tj','tarjetas');b.textContent='🃏 Ver por tarjetas';cajaModo.appendChild(b);}
  }else if(b){b.remove();}
  if(!toc)cajaModo.style.display=modo==='todo'?'':'none';
}

/* ── eventos ── */
// enlaces #sección: se atienden en la fase de captura, antes que cualquier onclick de la página
document.addEventListener('click',function(e){
  if(modo!=='tarjetas')return;
  var l=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!l||l.getAttribute('href').length<2)return;
  var id;try{id=decodeURIComponent(l.getAttribute('href').slice(1));}catch(x){return;}
  var el=document.getElementById(id),k=indiceDe(el);
  if(k<0)return;
  e.preventDefault();e.stopPropagation();
  var esTarjeta=el===tar[k].s||el.classList.contains('tj-pie');
  if(k!==actual){abrir(k);if(!esTarjeta)setTimeout(function(){el.scrollIntoView({block:'start'});},80);}
  else if(!esTarjeta)el.scrollIntoView({behavior:'smooth',block:'start'});
  else window.scrollTo({top:Math.max(0,inicioY()),behavior:'smooth'});
},true);
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('.tj-t');
  if(t&&mazo.contains(t)){abrir(+t.getAttribute('data-i'));return;}
  var b=e.target.closest&&e.target.closest('[data-tj]');
  if(b&&cont.contains(b)){
    var a=b.getAttribute('data-tj');
    if(a==='todo')activarModo('todo',true);
    else if(a==='tarjetas')activarModo('tarjetas');
    else if(a==='mazo')volverMazo();
    else if(a==='ant'){if(actual>=0)marcarVista(tar[actual].id);abrir(actual-1);}
    else if(a==='sig'){if(actual>=0)marcarVista(tar[actual].id);abrir(actual+1);}
    return;
  }
  if(modo==='tarjetas'&&actual<0)setTimeout(pintarMazo,0);
});
document.addEventListener('change',function(e){if(e.target.classList&&e.target.classList.contains('tj-ir-a'))abrir(+e.target.value);});
function alCambiarHistorial(){if(modo!=='tarjetas')return;var k=indiceDeHash();mostrar(k,true);if(k>=0)window.scrollTo(0,Math.max(0,inicioY()));}
window.addEventListener('popstate',alCambiarHistorial);
window.addEventListener('hashchange',alCambiarHistorial);

/* ── arranque ── */
try{if(new URLSearchParams(location.search).get('vista')==='todo')modo='todo';}catch(e){}
document.body.classList.toggle('tj-on',modo==='tarjetas');
if(modo==='tarjetas'){var k0=indiceDeHash();mostrar(k0,true);if(k0>=0)setTimeout(function(){window.scrollTo(0,Math.max(0,inicioY()));},80);}
pintarToggleToc();
window.BIO_TARJETAS={abrir:abrir,mazo:volverMazo,modo:function(m){activarModo(m);},cantidad:tar.length};
})();
