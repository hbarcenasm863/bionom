/* BioNom · Escenas por pasos: una idea por cuadro, fondo claro, rótulos grandes y botones Anterior / Siguiente.
   Uso:  var v=ESCENAS.montar(caja,{nombre:'…',vb:[900,400],vbm:[360,400],pasos:[['Título','Frase corta.'],…],
                  dib:function(k,t,m){return '<svg interior>';},alPaso:function(k){}});
         v.ir(k);  v.cambiar(pasos,k);  v.pintar();
   dib recibe el paso k (desde 0), t = segundos desde que empezó el paso y m = true en pantallas angostas (usa vbm).
   Lo que no actúa en el cuadro se dibuja atenuado. Con «reducir movimiento» se dibuja quieto en el segundo op.quieto. */
(function(){
var QUIETO=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ── ayudas de dibujo ── */
function T(x,y,tx,o){o=o||{};return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="'+(o.a||'middle')+'" font-size="'+(o.s||16)+'" font-weight="'+(o.w||800)+'" fill="'+(o.c||'#10261a')+'"'+(o.h?' paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"':'')+(o.op==null?'':' opacity="'+o.op+'"')+'>'+tx+'</text>';}
/* recuadro con texto centrado */
function caja(x,y,w,h,tx,o){o=o||{};var L=[].concat(tx),s=o.s||15;return '<g'+(o.op==null?'':' opacity="'+o.op+'"')+'><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.r==null?12:o.r)+'" fill="'+(o.f||'#fff')+'" stroke="'+(o.b||'#10261a')+'" stroke-width="'+(o.g||2)+'"/>'+L.map(function(l,i){return T(x+w/2,y+h/2+s*.35+(i-(L.length-1)/2)*s*1.15,l,{s:s,c:o.c});}).join('')+'</g>';}
/* línea quebrada con punta de flecha */
function flecha(P,c,g,op){var n=P.length,a=P[n-2],b=P[n-1],d=Math.atan2(b[1]-a[1],b[0]-a[0]),q=g*1.9,bx=b[0]-Math.cos(d)*q,by=b[1]-Math.sin(d)*q;
  var L=P.slice(0,n-1).concat([[bx,by]]).map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');
  function k(r,an){return (bx+Math.cos(d+an)*r).toFixed(1)+','+(by+Math.sin(d+an)*r).toFixed(1);}
  return '<g'+(op==null?'':' opacity="'+op+'"')+'><polyline points="'+L+'" fill="none" stroke="'+c+'" stroke-width="'+g+'" stroke-linejoin="round" stroke-linecap="round"/><polygon points="'+b[0].toFixed(1)+','+b[1].toFixed(1)+' '+k(g*1.4,Math.PI/2)+' '+k(g*1.4,-Math.PI/2)+'" fill="'+c+'"/></g>';}
/* punto a la fracción u (0 a 1) de una línea quebrada */
function punto(P,u){var L=0,l=[],i;for(i=1;i<P.length;i++){l.push(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));L+=l[i-1];}
  var d=Math.max(0,Math.min(1,u))*L;for(i=0;i<l.length;i++){if(d<=l[i]||i===l.length-1){var f=l[i]?Math.min(1,d/l[i]):0;return [P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f];}d-=l[i];}}
function suave(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}

function montar(el,op){
  var k=0,t0=0,ult=0,visto=false,corre=false,pausa=QUIETO,ac=0;
  el.classList.add('esc');
  el.innerHTML='<div class="esc-fig"><svg role="img"></svg></div><div class="esc-tx" aria-live="polite"></div><div class="esc-ctl"><button type="button" class="cn-btn" data-e="-1">← Anterior</button><span class="esc-pts"></span><button type="button" class="cn-btn cn-btn--primary" data-e="1">Siguiente →</button><button type="button" class="cn-btn esc-pa" data-e="p"></button></div>';
  var sv=el.querySelector('svg'),tx=el.querySelector('.esc-tx'),pts=el.querySelector('.esc-pts'),bp=el.querySelector('.esc-pa');
  sv.setAttribute('aria-label',op.nombre||'Animación por pasos');
  function angosto(){var w=el.clientWidth||900;return !!op.vbm&&w<(op.corte||620);}
  function pintar(){var m=angosto(),v=m?op.vbm:op.vb;sv.setAttribute('viewBox','0 0 '+v[0]+' '+v[1]);sv.style.maxWidth=(m?460:v[0]*1.15)+'px';sv.innerHTML=op.dib(k,QUIETO&&pausa?(op.quieto||2):ac,m);}
  function pp(){bp.textContent=pausa?'▶ Animar':'Pausar';bp.setAttribute('aria-pressed',pausa);}
  function textos(){var P=op.pasos,p=P[k];tx.innerHTML='<h4>'+(P.length>1?(k+1)+'. ':'')+p[0]+'</h4><p>'+p[1]+'</p>';
    pts.innerHTML=P.map(function(q,i){return '<button type="button" data-i="'+i+'" class="'+(i===k?'on':'')+'" aria-label="Paso '+(i+1)+': '+q[0].replace(/<[^>]+>/g,'')+'"'+(i===k?' aria-current="step"':'')+'></button>';}).join('');
    el.querySelector('[data-e="-1"]').disabled=k===0;el.querySelector('[data-e="1"]').disabled=k===P.length-1;}
  function ir(n){k=Math.max(0,Math.min(op.pasos.length-1,n));ac=0;textos();if(op.alPaso)op.alPaso(k);pintar();}
  el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!el.contains(b))return;
    if(b.dataset.i!=null){var i=+b.dataset.i;ir(i);var q=pts.querySelectorAll('button')[i];if(q)q.focus({preventScroll:true});return;}
    if(b.dataset.e==='p'){pausa=!pausa;pp();if(!pausa)arranca();return;}
    if(b.dataset.e){ir(k+(+b.dataset.e));}});
  function marco(ts){if(!visto||pausa||!el.isConnected||document.hidden){corre=false;return;}
    requestAnimationFrame(marco);if(ts-ult<33)return;ac+=Math.min(.1,(ts-ult)/1000);ult=ts;pintar();}
  function arranca(){if(corre||pausa||!visto)return;corre=true;ult=performance.now();requestAnimationFrame(marco);}
  document.addEventListener('visibilitychange',arranca);
  if(window.IntersectionObserver)new IntersectionObserver(function(e){visto=e[e.length-1].isIntersecting;arranca();}).observe(sv);else visto=true;
  if(window.ResizeObserver)new ResizeObserver(function(){pintar();}).observe(el);else window.addEventListener('resize',pintar);
  pp();ir(op.paso||0);arranca();
  return {ir:ir,pintar:pintar,paso:function(){return k;},cambiar:function(p,n){op.pasos=p;ir(n||0);}};
}
if(!document.getElementById('esc-css')){var st=document.createElement('style');st.id='esc-css';st.textContent=
'.esc-fig{background:#fbfdfb;border:1px solid var(--cn-brd);border-radius:14px;padding:8px}'+
'.esc-fig svg{display:block;width:100%;height:auto;margin:0 auto;font-family:Outfit,"Segoe UI",system-ui,sans-serif}'+
'.esc-tx{min-height:92px;margin:12px 0 10px}.esc-tx h4{font-size:1.15rem;font-weight:800;color:var(--cn-brand-d);margin:0 0 2px}.esc-tx p{font-size:1.05rem;max-width:72ch}'+
'.esc-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.esc-ctl .cn-btn{min-height:44px}.esc-pa{margin-left:auto}'+
'.esc-pts{display:flex}.esc-pts button{width:26px;height:32px;border:0;background:none;cursor:pointer;padding:0;display:grid;place-items:center}.esc-pts button::before{content:"";width:12px;height:12px;border-radius:50%;background:#c4d9cb}.esc-pts button.on::before{background:var(--cn-brand);box-shadow:0 0 0 3px #cfe9d8}'+
'@media(max-width:640px){.esc-ctl{display:grid;grid-template-columns:1fr 1fr}.esc-pts{grid-column:1/-1;grid-row:1;justify-content:center}.esc-pa{margin:0;grid-column:1/-1}.esc-fig{padding:4px}}'+
'.en-pantalla .esc-fig{border:0}.en-pantalla .esc .esc-fig svg{max-height:calc(100dvh - 300px)}'+
'@media(orientation:landscape) and (max-height:560px){.en-pantalla .esc,.en-pantalla.esc{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:4px 14px}.en-pantalla .esc-fig{grid-row:1/3}.en-pantalla .esc .esc-fig svg{max-height:calc(100dvh - 92px)!important}.en-pantalla:has(.chips) .esc .esc-fig svg{max-height:calc(100dvh - 142px)!important}}';
document.head.appendChild(st);}
window.ESCENAS={montar:montar,T:T,caja:caja,flecha:flecha,punto:punto,suave:suave,angosto:function(el){return (el.clientWidth||900)<620;}};
})();
