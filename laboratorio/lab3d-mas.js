/* LAB3D-MAS — complementos del laboratorio (el mismo archivo en IonNom y ChromaNom):
   incertidumbre, ensayos repetidos, autoevaluación, nombre de los colores, vista de partículas y
   comprobación de muestras para el docente. Se carga después de lab3d.js y antes de las prácticas. */
(function(){
'use strict';
var el=LAB3D.el,esc=LAB3D.esc,num=LAB3D.num,c=LAB3D.coma;
function dec(v){return Math.max(0,Math.min(6,-Math.floor(Math.log10(Math.abs(v)||1)+1e-9)));}
function fmt(v){var d=dec(v);if(Math.abs(v*Math.pow(10,d)-Math.round(v*Math.pow(10,d)))>1e-6)d++;return c(v,d);}
function sig(v,n){n=n||3;v=+(+v).toPrecision(n);if(!v)return '0';return c(v,Math.max(0,n-1-Math.floor(Math.log10(Math.abs(v))+1e-9)));}LAB3D.sig=sig;
/* promedio ± dispersión: la dispersión con una cifra y el promedio con los mismos decimales */
function pm(m,d,n){if(!d)return sig(m,n)+' (todos los ensayos dieron lo mismo; queda la incertidumbre de los instrumentos)';var k=dec(+d.toPrecision(1));return c(m,k)+' ± '+c(d,k);}

/* ── incertidumbre y ensayos repetidos (pestaña Informe) ── */
function opInc(i){return [i/2,i,i*10];}
function valores(P,L,EN){var i=P.rep.i,v=EN.prev.filter(function(p){return p.val!=null;}).map(function(p){return {n:p.n,v:p.val};});if(L.G.calc[i]!=null)v.push({n:EN.n,v:L.G.calc[i]});v.forEach(function(x){x.v=+(+x.v).toPrecision(P.rep.cs||3);});return v;}
function media(V){return V.reduce(function(a,x){return a+x.v;},0)/V.length;}
function disp(V){var a=V.map(function(x){return x.v;});return (Math.max.apply(0,a)-Math.min.apply(0,a))/2;}
LAB3D.masInforme=function(P,L,EN){
  var G=L.G,h='',K=Object.keys(G.ins||{}).slice(0,4),listo=G.fin||/^STATE_(CALCULO|RESULTADOS)$/.test(L.paso())||!L.paso();EN.incs=EN.incs||{};
  if(K.length&&listo)h+='<div class="l3-in"><b>Incertidumbre de los instrumentos</b><small>Instrumento digital: la última cifra que muestra. Instrumento con escala: la mitad de la división más pequeña.</small>'+K.map(function(k){var x=G.ins[k],s=EN.incs[k],ok=s!=null&&Math.abs(s-x.i)<1e-9;return '<div class="l3-calc'+(ok?' ok':'')+'"><span>'+esc(x.n)+(x.esc?' (con escala)':'')+' <select data-inc="'+esc(k)+'" aria-label="Incertidumbre de '+esc(x.n)+'"><option value="">± ¿?</option>'+opInc(x.i).map(function(v){return '<option value="'+v+'"'+(s!=null&&Math.abs(s-v)<1e-12?' selected':'')+'>± '+fmt(v)+' '+x.u+'</option>';}).join('')+'</select></span><p class="l3-res">'+(s==null?'':ok?'✅ Correcto.':'🔎 '+(x.esc?'Mira la escala: ¿cuánto vale la división más pequeña? Toma la mitad.':'Mira cuál es la última cifra que muestra el aparato.'))+'</p></div>';}).join('')+'</div>';
  if(P.rep&&L.G.calc[P.rep.i]!=null){var V=valores(P,L,EN),R=EN.rep=EN.rep||{},n=P.rep.cs||3;
    h+='<div class="l3-in"><b>Ensayos repetidos</b><small>'+P.rep.q+'. Una sola medida no dice qué tan confiable es el resultado: '+(P.rep.min||3)+' ensayos o más permiten promediar y ver la dispersión.</small><table class="l3-t l3-ens"><tr><th>Ensayo</th><th>Resultado'+(P.rep.u?' ('+P.rep.u+')':'')+'</th></tr>'+V.map(function(x){return '<tr><td>'+x.n+'</td><td>'+sig(x.v,P.rep.cs)+'</td></tr>';}).join('')+'</table><button class="l3-b" data-rep="1">↻ Hacer el ensayo '+(EN.n+1)+' con la misma muestra</button>';
    if(V.length>1){h+=preg('m','Promedio de tus '+V.length+' ensayos',P.rep.u,R.m,'Suma los resultados y divide entre '+V.length+'.')+preg('d','Dispersión: (mayor − menor) ÷ 2',P.rep.u,R.d,'Resta el resultado menor del mayor y divide entre 2.');
      if(R.m!=null&&R.d!=null){h+='<p class="l3-nota"><b>Tu resultado: '+pm(R.m,R.d,n)+' '+P.rep.u+'</b></p>';if(P.rep.real)h+='<p class="l3-nota">Valor de referencia de la muestra: <b>'+sig(P.rep.real(L.s),n)+(P.rep.u?' '+P.rep.u:'')+'</b>.</p>'+preg('e','Error porcentual: |promedio − referencia| ÷ referencia × 100','%',R.e,'Resta el valor de referencia del promedio, quita el signo, divide entre la referencia y multiplica por 100.');}}
    h+='</div>';}
  if(listo&&G.mal.length)h+='<div class="l3-in"><b>Datos por revisar</b><small>Anotaste algo distinto de lo que mostraba el montaje. Explica en «Fuentes de error» cómo afecta tu resultado.</small><ul class="l3-inc">'+G.mal.map(function(m){return '<li>'+esc(m.q)+': anotaste <b>'+esc(m.a)+'</b>; se veía <b>'+esc(m.r)+'</b>.</li>';}).join('')+'</ul></div>';
  return h;};
function preg(k,t,u,v,pi){return '<div class="l3-calc'+(v!=null?' ok':'')+'"><p>'+t+'</p><span><input data-rq="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+t+'" value="'+(v!=null?c(v):'')+'"> '+u+' <button class="l3-b" data-rb="'+k+'">Revisar</button></span><p class="l3-res" data-rr="'+k+'" data-pi="'+pi+'">'+(v!=null?'✅ Correcto.':'')+'</p></div>';}
LAB3D.masInformeListo=function(p,P,L,EN,otra,repite,conserva){
  p.querySelectorAll('[data-inc]').forEach(function(x){x.onchange=function(){EN.incs[x.dataset.inc]=x.value===''?null:+x.value;otra();};});
  var b=p.querySelector('[data-rep]');if(b)b.onclick=repite;
  p.querySelectorAll('[data-rb]').forEach(function(q){q.onclick=function(){var k=q.dataset.rb,o=p.querySelector('[data-rr="'+k+'"]'),v=num(p.querySelector('[data-rq="'+k+'"]').value),V=valores(P,L,EN),m=media(V),d=disp(V),R=P.rep.real&&+(+P.rep.real(L.s)).toPrecision(P.rep.cs||3),ok;
      if(isNaN(v)){o.textContent='Escribe un número.';return;}
      ok=k==='m'?Math.abs(v-m)<=Math.max(Math.abs(m)*.006,.5001*Math.pow(10,Math.floor(Math.log10(Math.abs(m)))-(P.rep.cs||3)+1)):k==='d'?Math.abs(v-d)<=Math.max(d*.12,Math.abs(m)*.0006,d?.5001*Math.pow(10,Math.floor(Math.log10(d)+1e-9)):0):Math.abs(v-Math.abs(EN.rep.m-R)/R*100)<=.15+Math.abs(EN.rep.m-R)/R*10;
      if(ok){EN.rep[k]=v;otra();}else o.textContent='🔎 '+o.dataset.pi;};});
  p.querySelectorAll('[data-rub]').forEach(function(x){x.onchange=function(){L.G.txt['rub'+x.dataset.rub]=x.value;LAB3D.guarda('txt_'+P.id,L.G.txt);};});};
LAB3D.masHoja=function(P,L,EN){var G=L.G,h='',K=Object.keys(G.ins||{}).filter(function(k){return EN.incs&&EN.incs[k]!=null;});
  if(K.length)h+='<h2>Incertidumbre de los instrumentos</h2><p>'+K.map(function(k){return esc(G.ins[k].n)+': ± '+fmt(EN.incs[k])+' '+G.ins[k].u;}).join(' · ')+'</p>';
  if(P.rep){var V=valores(P,L,EN);if(V.length){var R=EN.rep||{};h+='<h2>Ensayos repetidos</h2><p>'+P.rep.q+(P.rep.u?' ('+P.rep.u+')':'')+': '+V.map(function(x){return 'ensayo '+x.n+' = '+sig(x.v,P.rep.cs);}).join('; ')+'.</p>'+(R.m!=null?'<p><b>Promedio: '+(R.d!=null?pm(R.m,R.d,P.rep.cs):sig(R.m,P.rep.cs))+' '+P.rep.u+'</b>'+(R.e!=null?' · Error porcentual: '+c(R.e)+' %':'')+'</p>':V.length<2?'<p><small>Se hizo un solo ensayo.</small></p>':'');}}
  if(G.mal.length)h+='<h2>Datos que no coinciden con el montaje</h2><p><small>'+G.mal.map(function(m){return esc(m.q)+': anotó '+esc(m.a)+', se veía '+esc(m.r);}).join(' · ')+'</small></p>';
  return h;};

/* ── autoevaluación (escala nacional del Decreto 1290 de 2009) ── */
var NIV=['Bajo','Básico','Alto','Superior'];
var RUB=[['Hipótesis y diseño',['No hay hipótesis o no responde la pregunta.','La hipótesis responde la pregunta, sin explicación.','La hipótesis se explica con el tema.','Además nombra qué cambia, qué se mide y qué queda igual, y el control si lo hay.']],
 ['Datos y observaciones',['Faltan datos o unidades.','Los datos están completos, con unidades.','Además las observaciones son claras y no se mezclan con explicaciones.','Además indica la incertidumbre y repite la medida cuando se puede.']],
 ['Cálculos y gráficas',['No hay cálculos o no se entienden.','Usa la fórmula o la relación correcta, con algunos errores de operación o de unidades.','Los resultados son correctos, con unidades.','Además explica qué significa el resultado y si es razonable.']],
 ['Análisis',['Repite lo que vio, sin explicar.','Explica con ideas generales del tema.','Explica con partículas, ecuaciones o estructuras.','Además usa sus datos como evidencia en cada respuesta.']],
 ['Conclusión y fuentes de error',['No hay conclusión.','Responde la pregunta de investigación.','Responde con sus datos, dice si se cumplió la hipótesis y nombra una fuente de error.','Además explica cómo cada error cambia el resultado y propone mejoras.']]];
LAB3D.rubrica=function(txt,imp,P){
  if(imp)return '<h2>Autoevaluación y valoración</h2><table class="l3-t"><tr><th>Criterio</th><th>Estudiante</th><th>Docente</th></tr>'+RUB.map(function(r,i){if(i===2&&P&&!P.calculos)return '';return '<tr><td>'+r[0]+'</td><td>'+(txt['rub'+i]?NIV[txt['rub'+i]-1]:'')+'</td><td>&nbsp;</td></tr>';}).join('')+'</table>';
  return '<details class="l3-in"><summary><b>Autoevaluación</b></summary>'+RUB.map(function(r,i){if(i===2&&P&&!P.calculos)return '';return '<label class="l3-in"><b>'+r[0]+'</b><select data-rub="'+i+'"><option value="">Elige tu nivel…</option>'+r[1].map(function(t,j){return '<option value="'+(j+1)+'"'+(+txt['rub'+i]===j+1?' selected':'')+'>'+NIV[j]+': '+t+'</option>';}).join('')+'</select></label>';}).join('')+'</details>';};
function tablaRub(){return '<div style="overflow-x:auto"><table class="l3-rub"><tr><th>Criterio</th>'+NIV.map(function(n){return '<th>'+n+'</th>';}).join('')+'</tr>'+RUB.map(function(r){return '<tr><th>'+r[0]+'</th>'+r[1].map(function(t){return '<td>'+t+'</td>';}).join('')+'</tr>';}).join('')+'</table></div>';}

/* ── nombre del color, para quien no distingue algunos colores ── */
function nombre(hex,alfa,liq,met){var n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255,M=Math.max(r,g,b),m=Math.min(r,g,b),k=(M-m)/255,l=(M+m)/510,h=0;
  if(met>.5)return l>.45?'plateado':'gris metálico';
  if(k){h=M===r?(g-b)/(M-m)%6:M===g?(b-r)/(M-m)+2:(r-g)/(M-m)+4;h=(h*60+360)%360;}
  if(liq&&l>.82&&(k<.06||h>170&&h<235&&k<.17))return alfa>.7?'blanco':'incoloro';
  if(k<.07)return l<.22?'negro':l>.88?'blanco':'gris';
  if(l<.13)return 'negro';
  if(h>=10&&h<46&&l<.4)return l<.2?'café oscuro':h<24?'café rojizo':'café';
  var t=h<12||h>=346?(l>.72?'rosado':'rojo'):h<40?'naranja':h<66?'amarillo':h<162?'verde':h<194?'verde azulado':h<252?'azul':h<292?'violeta':'rosado fuerte';
  return t+(l>.8?' pálido':l<.3?' oscuro':'');}
LAB3D.nombreColor=nombre;
LAB3D.colorDe=function(o){var t='';if(o.dicho)return ' · '+o.dicho;if(o.liq&&o.vol>.05){t=nombre(o.col,o.alfa,true,o.met);if(o.pv>.05)t=o.capa?'dos capas':t+' con sólido '+nombre('#'+o.pp.material.color.getHexString(),1);}else if(!o.liq&&o.tin&&!/Contenedor|Papel|Agua/.test(o.mod))t=nombre('#'+o.tin[0].material.color.getHexString(),1,false,0);else if(/^Papel/.test(o.mod)&&o.tin)t=nombre('#'+o.tin[0].material.color.getHexString(),1);return t?' · '+t:'';};

/* ── vista de partículas ──
   LAB3D.part[id]=[{t:'Antes',x:'explicación',e:[{f:'Na⁺',n:3,m:'aq'},{f:['Ag⁺','Cl⁻'],n:3,m:'s'}]},…]
   m: aq (disuelto), l (líquido), g (gas), s (sólido, en red), e (electrones libres) · k:1 resalta · l: 0 o 1, lado izquierdo o derecho · a: amplitud de vibración · v: rapidez
   En la etapa: an (ancho del recipiente, 0 a 1), div (pared entre los lados), mas/sale (lo que entra o sale antes de esa
   etapa) y nuevo:1 (otra muestra). herramientas/probar-particulas.js comprueba que se conserven átomos y carga. */
LAB3D.part={};
var SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
function carga(f){var m=/([⁰¹²³⁴-⁹]*)([⁺⁻])$/.exec(f);if(!m)return 0;var n=m[1].split('').map(function(x){return SUP[x];}).join('');return (m[2]==='⁺'?1:-1)*(n?+n:1);}
LAB3D.cargaDe=carga;
/* IonNom: los cuatro tonos del método MDEC, solo para catión, anión, OH⁻ y oxoanión. Lo demás va en gris. */
function tono(f,k){var q=carga(f);if(f==='e⁻')return ['#ffffff','#111827','#111827'];
  if(LAB3D.sitio==='ionom'&&!/^CH|\(OH\)₄/.test(f)&&q){if(q>0)return ['#fcf2db','#E69F00','#8a5f00'];if(f==='OH⁻')return ['#f8ecf3','#CC79A7','#8d5373'];if(/O/.test(f)&&f!=='O²⁻')return ['#dbf1eb','#009E73','#007253'];return ['#dbebf4','#0072B2','#00659e'];}
  return k?['#ece9fb','#5b4bc4','#3b2f8f']:['#eef2f6','#64748b','#1f2937'];}
var W=460,H=270;
function Motor(cv){var x=cv.getContext('2d'),Q=[],vivo=false,id=0,ult=0,agua=false,an=1,div=false;
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pau=false,rot=null;W=(cv.clientWidth||460)<420?320:460;H=W<460?340:270;cv.style.aspectRatio=W+'/'+H;
  function talla(){var k=Math.min(2,window.devicePixelRatio||1)*1.5;cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);}
  function pon(et){Q=[];an=et.an||1;div=!!et.div;rot=et.rot;agua=et.e.some(function(p){return p.m==='aq'||p.m==='l';});var S=et.e.filter(function(p){return p.m==='s';}),i=0;
    x.font='700 14px Outfit,Arial,sans-serif';
    et.e.forEach(function(p){var fs=[].concat(p.f),r=Math.max(p.f==='e⁻'?8:14,Math.max.apply(0,fs.map(function(f){return x.measureText(f).width;}))/2+4),xa=0,xb=W*an;
      if(p.l!=null){xa=p.l?W/2:0;xb=p.l?W:W/2;}
      if(p.m==='s'){var N=LAB3D.cuenta(p),orden=LAB3D.red(p),lado=S.filter(function(q){return q.l===p.l;}),ancho=(xb-xa)/lado.length,co=Math.min(Math.ceil(Math.sqrt(N*1.8)),Math.max(1,Math.floor((ancho-6)/(2*r)))),cx=xa+ancho*(lado.indexOf(p)+.5);i++;
        for(var a=0;a<N;a++){var fi=Math.floor(a/co),cl=a%co,fl=Math.min(co,N-fi*co);Q.push({f:orden(a,co),m:'s',r:r,x0:cx+(cl-(Math.min(co,N)-1)/2)*r*2,y0:H-r-6-fi*r*1.9,fa:a*1.7,k:p.k,am:p.a||.9});}}
      else for(var b=0;b<p.n;b++){var v=(p.m==='g'?70:p.m==='e'?95:26)*(et.v||1)*(p.v||1),g=Math.random()*6.3,y0=p.m==='e'?r:p.m==='g'?r:agua?H*.28+r:r,y1=p.m==='g'?(agua?H*.28-r:H-r):H-r-(S.length&&p.m!=='e'?46:4);if(y1<y0)y1=y0+1;Q.push({f:p.f,m:p.m,r:r,x:xa+r+Math.random()*Math.max(1,xb-xa-2*r),y:y0+Math.random()*(y1-y0),vx:Math.cos(g)*v,vy:Math.sin(g)*v,y0:y0,y1:y1,xa:xa,xb:xb,k:p.k});}});
    Q.forEach(function(q){q.t=tono(q.f,q.k);q.am2=q.am;q.rv=Math.hypot(q.vx||0,q.vy||0);});for(var z=0;z<160;z++)paso(.016);dibuja(0);}
  function paso(dt){Q.forEach(function(q){if(q.m==='s')return;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x<q.xa+q.r){q.x=q.xa+q.r;q.vx=Math.abs(q.vx);}if(q.x>q.xb-q.r){q.x=q.xb-q.r;q.vx=-Math.abs(q.vx);}if(q.y<q.y0){q.y=q.y0;q.vy=Math.abs(q.vy);}if(q.y>q.y1){q.y=q.y1;q.vy=-Math.abs(q.vy);}});
    for(var i=0;i<Q.length;i++)for(var j=i+1;j<Q.length;j++){var a=Q[i],b=Q[j];if(a.m==='s'||b.m==='s'||a.m==='e'||b.m==='e'||(a.m==='g')!==(b.m==='g'))continue;var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,s=(a.r+b.r)*1.02-d;if(s>0){dx/=d;dy/=d;a.x-=dx*s/2;a.y-=dy*s/2;b.x+=dx*s/2;b.y+=dy*s/2;var va=a.vx*dx+a.vy*dy,vb=b.vx*dx+b.vy*dy;if(va>vb){a.vx+=(vb-va)*dx;a.vy+=(vb-va)*dy;b.vx+=(va-vb)*dx;b.vy+=(va-vb)*dy;}}}}
  function dibuja(ts){x.clearRect(0,0,W,H);x.fillStyle='#fbfdfe';x.fillRect(0,0,W,H);if(agua){x.fillStyle='#e6f1f7';x.fillRect(0,H*.26,W,H);x.strokeStyle='#b6cfdd';x.lineWidth=1.5;x.beginPath();x.moveTo(0,H*.26);x.lineTo(W,H*.26);x.stroke();}
    if(an<1){x.fillStyle='#94a3b8';x.fillRect(W*an+2,0,12,H);x.fillStyle='#dbe3ea';x.fillRect(W*an+14,0,W,H);x.fillStyle='#94a3b8';x.fillRect(W*an+14,H/2-7,W,14);}
    if(div){x.fillStyle='#64748b';x.fillRect(W/2-3,H*.18,6,H);}
    x.textAlign='center';x.textBaseline='middle';if(rot){x.fillStyle='#1f2937';x.font='700 14px Outfit,Arial,sans-serif';x.fillText(rot[0],W*.25,16);x.fillText(rot[1],W*.75,16);}
    /* si el dibujo está quieto, una flecha muestra hacia dónde y qué tan rápido va cada partícula */
    if(quieto||pau)Q.forEach(function(q){var s=q.m==='s',a=s?q.fa*2.4:Math.atan2(q.vy,q.vx),l=s?Math.min(9,2+q.am*1.6):Math.min(26,4+q.rv*.13);if(q.m==='e')return;var X0=s?q.x0:q.x,Y0=s?q.y0:q.y,c=Math.cos(a),n=Math.sin(a),X1=X0+c*(q.r+l),Y1=Y0+n*(q.r+l);x.strokeStyle=x.fillStyle='#334155';x.lineWidth=2;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.beginPath();x.moveTo(X1+c*5,Y1+n*5);x.lineTo(X1-n*4,Y1+c*4);x.lineTo(X1+n*4,Y1-c*4);x.fill();});
    Q.forEach(function(q){var px=q.x,py=q.y;if(q.m==='s'){px=q.x0+(quieto||pau?0:Math.sin(ts/140*Math.sqrt(q.am)+q.fa)*q.am);py=q.y0+(quieto||pau?0:Math.cos(ts/160*Math.sqrt(q.am)+q.fa*2)*q.am);}
      x.beginPath();x.arc(px,py,q.r-.8,0,7);x.fillStyle=q.t[0];x.fill();x.lineWidth=2;x.strokeStyle=q.t[1];x.stroke();x.fillStyle=q.t[2];x.font='700 '+(q.f==='e⁻'?11:14)+'px Outfit,Arial,sans-serif';x.fillText(q.f,px,py+1);});}
  function cuadro(ts){id=0;if(!vivo||!cv.isConnected)return;var dt=Math.min(.04,(ts-(ult||ts))/1000);ult=ts;if(cv.offsetParent&&!document.hidden){paso(dt);dibuja(ts);}id=requestAnimationFrame(cuadro);}
  talla();return {pon:pon,quieto:quieto,pausa:function(){pau=!pau;vivo=!pau&&!quieto;ult=0;dibuja(0);if(vivo&&!id)id=requestAnimationFrame(cuadro);return pau;},anda:function(v){vivo=v&&!quieto&&!pau;ult=0;if(vivo&&!id)id=requestAnimationFrame(cuadro);}};}
/* red de un sólido: f puede ser una fórmula o varias; con varias, «pat» da el orden (y la proporción); sin él van 1 a 1 */
LAB3D.cuenta=function(p){return p.m!=='s'||!Array.isArray(p.f)?p.n:p.n*(p.pat||p.f).length;};
LAB3D.red=function(p){if(!Array.isArray(p.f))return function(){return p.f;};if(p.pat)return function(a){return p.f[p.pat[a%p.pat.length]];};
  var N=LAB3D.cuenta(p),mem=null;return function(a,co){if(!mem){mem=[];var na=0,nb=0;for(var i=0;i<N;i++){var k=(Math.floor(i/co)+i%co)%2;if(k===0&&na>=p.n)k=1;else if(k===1&&nb>=p.n)k=0;if(k)nb++;else na++;mem.push(p.f[k]);}}return mem[a];};};
LAB3D.montaParticulas=function(S,P,pideL,tab){var D=LAB3D.part[P.id],pest=S.querySelector('[data-t=part]'),p=S.querySelector('[data-p=part]');if(!D){pest.hidden=true;return;}
  p.innerHTML='<h3>¿Qué pasa con las partículas?</h3><div class="l3-part" data-pantalla="la vista de partículas"><div class="l3-modo" role="group" aria-label="Momento de la práctica">'+D.map(function(d,i){return '<button class="l3-b" data-e="'+i+'">'+d.t+'</button>';}).join('')+'</div><canvas role="img" aria-label="Modelo de partículas"></canvas><button class="l3-b" data-pau="1">⏸ Pausar</button><div class="l3-ley"></div><p class="l3-pt" aria-live="polite"></p></div><p class="l3-nota">Modelo: cada ficha es una partícula. Los tamaños y las cantidades no están a escala'+(D.some(function(d){return d.e.some(function(q){return q.m==='aq';});})?', y el agua del solvente se representa con el fondo azul claro':'')+'.</p>';
  var cv=p.querySelector('canvas'),M=null,act=0;
  function ve(i){var L=pideL(),f=L&&(L.G.fin||!L.paso()||L.paso()==='STATE_CALCULO');if(i>0&&!f){p.querySelector('.l3-pt').innerHTML='🔒 Termina la práctica para ver esta parte. Antes de verla, dibuja en tu cuaderno cómo crees que quedan las partículas.';return;}
    act=i;var d=D[i];if(!M){M=Motor(cv);var bp=p.querySelector('[data-pau]');bp.hidden=M.quieto;bp.onclick=function(){bp.textContent=M.pausa()?'▶ Seguir':'⏸ Pausar';};}p.querySelectorAll('[data-e]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.e===i);});M.pon(d);M.anda(true);p.querySelector('.l3-pt').innerHTML=d.x;cv.setAttribute('aria-label','Modelo de partículas. '+d.t+': '+LAB3D.sinHtml(d.x));
    var v={};d.e.forEach(function(q){[].concat(q.f).forEach(function(f){if(!v[f])v[f]=q;});});p.querySelector('.l3-ley').innerHTML=Object.keys(v).map(function(f){var t=tono(f,v[f].k);return '<span><i style="background:'+t[0]+';border-color:'+t[1]+'"></i><b>'+f+'</b> '+(v[f].n2||nombres(f,v[f]))+'</span>';}).join('');}
  function nombres(f,q){return q.d||(LAB3D.nomPart||{})[f]||'';}
  p.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){ve(+b.dataset.e);};});
  pest.addEventListener('click',function(){ve(act);});
  if(window.PANTALLA_MONTAR)window.PANTALLA_MONTAR();};

/* ── para el docente: rúbrica y valores de cada muestra ── */
function nada(){var q=new Proxy(()=>{},{get:function(t,k){return k===Symbol.toPrimitive?function(){return 0;}:k==='then'?undefined:q;},apply:function(){return q;},set:function(){return true;},ownKeys:function(){return [];},getOwnPropertyDescriptor:function(){return undefined;}});return q;}
LAB3D.clave=function(P,muestra){var s={};LAB3D.siembra(muestra);try{P.escena(nada(),s);}catch(e){return null;}LAB3D.siembra(muestra*31+1);if(P.ensayo)P.ensayo(s,nada());return P.clave(s);};
LAB3D.docente=function(caja,pagina){LAB3D.estilos();var L=LAB3D.practicas.filter(function(p){return p.clave;});
  caja.innerHTML='<h3>Comprobar los datos de un informe</h3><p>Cada informe trae un número de muestra. Escribe la práctica y el número para ver los valores que debía obtener el estudiante. Las lecturas pueden variar un poco en cada ensayo.</p><form><label>Práctica <select style="max-width:100%">'+L.map(function(p,i){return '<option value="'+i+'">'+p.titulo+'</option>';}).join('')+'</select></label> <label>Muestra n.º <input inputmode="numeric" maxlength="6" size="7"></label> <button class="l3-b">Ver valores</button></form><div data-r></div><h3>Rúbrica del informe</h3>'+tablaRub()+'<p><small>Escala nacional: Decreto 1290 de 2009. Las prácticas que no aparecen en la lista no tienen una muestra desconocida: sus lecturas varían un poco, pero los cálculos y las conclusiones son los mismos. En las prácticas sin cálculos no se valora el criterio «Cálculos y gráficas».</small></p>';
  caja.querySelectorAll('select,input').forEach(function(x){x.addEventListener('input',function(){caja.querySelector('[data-r]').innerHTML='';});});
  caja.querySelector('form').onsubmit=function(e){e.preventDefault();var P=L[+caja.querySelector('select').value],m=parseInt(caja.querySelector('input').value,10),r=caja.querySelector('[data-r]');if(!(m>0)){r.innerHTML='<p>Escribe el número de la muestra.</p>';return;}var k=LAB3D.clave(P,m);
    r.innerHTML=k?'<h4>'+P.titulo+' · muestra n.º '+m+'</h4><table class="l3-rub">'+k.map(function(x){return '<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>';}).join('')+'</table><p><a href="'+(pagina||'laboratorio.html')+'#'+P.id+'?muestra='+m+'">Abrir la práctica con esta misma muestra</a></p>':'<p>No se pudo calcular.</p>';};};
})();
