/* ════════════════════════════════════════════════════════════════════════
   acceso-docente.js — Códigos de acceso al panel docente (versión 2.112).
   El mismo archivo en BioNom, ChromaNom e IonNom: solo cambia el bloque SITIO.
   Pedido de un colega docente: que el panel docente tenga contraseñas y que el
   administrador (el docente dueño del sitio) pueda repartirlas.

   CÓMO FUNCIONA
   - Cada docente recibe un código personal (por ejemplo K7MQ-4WXD). Sin un
     código válido, docente.html muestra solo la pantalla de acceso.
   - Los códigos viven en la hoja «Docentes» de su propio Google Sheets y los
     valida un Apps Script APARTE (accesos-docentes.gs), el mismo para los tres
     sitios y sin relación con los scripts del Modo Estudiante (acción docenteLogin). El administrador los crea,
     revoca o borra desde esta misma pantalla (botón «Soy el administrador»), con
     su clave de administrador, que NO está en el repositorio: se guarda en las
     propiedades de ese script (ADMIN_CLAVE).
   - Una sesión válida se recuerda 14 días en el equipo (bionom_docente). Cada vez
     que se abre el panel con internet se vuelve a preguntar al servidor, así que
     un código revocado deja de servir en la siguiente visita.

   SE ACTIVA SOLO cuando se pegan la dirección del Apps Script y ACTIVO = true
   (README, «Accesos del panel docente»). Mientras esté en false, el panel se abre
   como siempre. Para pruebas se puede definir antes de cargar este archivo:
   window.BIONOM_ACCESO = {url:'…', activo:true}.

   LÍMITE HONESTO: BioNom es un sitio estático (GitHub Pages); los bancos de
   preguntas son archivos públicos. Este acceso frena a quien entra por el menú
   (por ejemplo un estudiante) y deja saber quién usa el panel, pero no es una
   caja fuerte: alguien que busque los archivos .js directamente podría leerlos.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var CFG=window.BIONOM_ACCESO||{};
var URL_ACCESO=CFG.url!=null?CFG.url:'';          // ← pegar aquí la URL «/exec» del script de accesos de docentes (accesos-docentes.gs)
var ACTIVO=CFG.activo!=null?CFG.activo:false;     // ← cambiar a true para exigir código
var DIAS_SESION=14;
/* ── lo único que cambia de un sitio a otro ── */
var SITIO={
  clave:'bionom',nombre:'BioNom',inicio:'index.html',
  logo:'icons/logo.webp',logoAncho:150,logoAlto:92,
  c:{b:'#15803d',bd:'#14532d',bl:'#e7f6ec',brd:'#cfe1d5',tx:'#10261a',dim:'#3c5446',
     bg:'linear-gradient(160deg,#eef9ef,#eaf5fc 55%,#fff6ec)'}
};
var LLAVE=SITIO.clave+'_docente';
if(!ACTIVO||!URL_ACCESO)return;

function leerSesion(){try{var s=JSON.parse(localStorage.getItem(LLAVE)||'null');if(s&&s.codigo&&Date.now()-s.ts<DIAS_SESION*864e5)return s;}catch(e){}return null;}
function guardarSesion(s){try{localStorage.setItem(LLAVE,JSON.stringify(s));}catch(e){}}
function borrarSesion(){try{localStorage.removeItem(LLAVE);}catch(e){}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function normal(c){return String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');}

/* El contenido del panel se oculta desde el primer instante, antes de pintar. */
var raiz=document.documentElement;
var sesion=leerSesion();
if(!sesion)raiz.classList.add('acc-bloq');

var st=document.createElement('style');
st.textContent=['.acc-fondo,.acc-chip{--a-b:'+SITIO.c.b+';--a-bd:'+SITIO.c.bd+';--a-bl:'+SITIO.c.bl+';--a-brd:'+SITIO.c.brd+';--a-tx:'+SITIO.c.tx+';--a-dim:'+SITIO.c.dim+';--a-bg:'+SITIO.c.bg+';--a-sans:var(--cn-sans,var(--sans,Outfit,system-ui,sans-serif));--a-serif:var(--cn-serif,var(--serif,Fraunces,serif));--a-mono:var(--cn-mono,var(--mono,monospace))}',
'html.acc-bloq body>*:not(.acc-fondo):not(script):not(style){display:none!important}',
'.acc-fondo{position:fixed;inset:0;z-index:500;overflow:auto;background:var(--a-bg);display:flex;align-items:center;justify-content:center;padding:16px}',
'.acc-caja{width:min(460px,100%);background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(15,60,35,.2);padding:26px 24px 20px;border:1px solid var(--a-brd);color:var(--a-tx);font-family:var(--a-sans)}',
'.acc-caja.ancha{width:min(760px,100%)}',
'.acc-caja img{display:block;width:150px;height:auto;margin:0 auto 6px}',
'.acc-caja h1,.acc-caja h2{font-family:var(--a-serif);font-weight:800;color:var(--a-bd);margin:6px 0 6px;line-height:1.2;text-align:center;font-size:1.5rem}',
'.acc-caja p{margin:0 0 12px;line-height:1.5;text-align:center;color:var(--a-dim)}',
'.acc-caja label{display:block;font-weight:700;font-size:.9rem;margin:10px 0 4px;color:var(--a-bd)}',
'.acc-caja input{width:100%;box-sizing:border-box;padding:12px 14px;font:700 1.15rem var(--a-mono);letter-spacing:.12em;text-align:center;border:2px solid var(--a-brd);border-radius:12px;background:#fff;color:var(--a-tx);text-transform:uppercase}',
'.acc-caja input.txt{font:600 1rem var(--a-sans);letter-spacing:0;text-align:left;text-transform:none}',
'.acc-caja input:focus{outline:3px solid #f08c1e;outline-offset:1px;border-color:var(--a-b)}',
'.acc-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:8px 20px;border-radius:999px;border:2px solid var(--a-brd);background:#fff;color:var(--a-bd);font:700 .98rem var(--a-sans);cursor:pointer}',
'.acc-b:hover:not(:disabled){border-color:var(--a-b)}.acc-b:disabled{opacity:.55;cursor:wait}',
'.acc-b.pri{background:var(--a-b);border-color:var(--a-b);color:#fff;width:100%;margin-top:12px}.acc-b.pri:hover:not(:disabled){background:var(--a-bd)}',
'.acc-b.chico{min-height:34px;padding:4px 12px;font-size:.82rem}',
'.acc-b.rojo{color:#a11d12;border-color:#f0c3be}',
'.acc-msg{min-height:1.4em;margin:10px 0 0;text-align:center;font-weight:700;font-size:.92rem}',
'.acc-msg.mal{color:#a11d12}.acc-msg.ok{color:var(--a-b)}',
'.acc-pie{margin-top:14px;display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;font-size:.88rem}',
'.acc-pie a,.acc-pie button{color:var(--a-bd);background:none;border:0;font:600 .88rem var(--a-sans);text-decoration:underline;cursor:pointer;padding:4px}',
'.acc-nuevo{margin:12px 0;padding:14px;border-radius:14px;background:var(--a-bl);border:2px solid var(--a-b);text-align:center}',
'.acc-nuevo .cod{font:800 1.9rem var(--a-mono);letter-spacing:.14em;color:var(--a-bd);margin:4px 0}',
'.acc-tabla{width:100%;border-collapse:collapse;font-size:.86rem;margin:8px 0}',
'.acc-tabla th{background:var(--a-bd);color:#fff;text-align:left;padding:6px 8px;font-weight:700}',
'.acc-tabla td{border-bottom:1px solid var(--a-brd);padding:6px 8px;vertical-align:middle}',
'.acc-tabla td.c{font-family:var(--a-mono);font-weight:700;letter-spacing:.06em;white-space:nowrap}',
'.acc-tabla tr.off td{color:#8a9a90;background:#f6f8f6}',
'.acc-env{overflow-x:auto}',
'.acc-fila{display:grid;grid-template-columns:2fr 1fr;gap:10px}',
'.acc-fila.tres{grid-template-columns:2fr 1fr 1fr}',
'@media(max-width:520px){.acc-fila,.acc-fila.tres{grid-template-columns:1fr}}',
'.acc-chip{position:fixed;left:12px;bottom:12px;z-index:90;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;border-radius:999px;background:#fff;border:1.5px solid var(--a-brd);box-shadow:0 4px 14px rgba(0,0,0,.14);font:700 .82rem var(--a-sans);color:var(--a-bd)}',
'.acc-chip button{border:0;background:var(--a-bl);border-radius:999px;padding:5px 10px;font:700 .78rem var(--a-sans);color:var(--a-bd);cursor:pointer}',
'@media print{.acc-chip,.acc-fondo{display:none!important}}',
'@media(max-width:700px){.acc-chip{bottom:72px}}'
].join('\n');
document.head.appendChild(st);

/* ── comunicación con el Apps Script ── */
function pedir(url,opc){
  var c=new AbortController(),t=setTimeout(function(){c.abort();},15000);
  opc=opc||{};opc.signal=c.signal;
  return fetch(url,opc).then(function(r){clearTimeout(t);return r.json();});
}
function verificar(codigo){return pedir(URL_ACCESO+'?accion=docenteLogin&sitio='+encodeURIComponent(SITIO.clave)+'&codigo='+encodeURIComponent(codigo));}
function admin(clave,datos){
  datos.accion='adminDocentes';datos.clave=clave;
  // text/plain evita la consulta previa (preflight) que Apps Script no responde
  return pedir(URL_ACCESO,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(datos)});
}

var fondo=null;
function nuevoFondo(){if(!fondo){fondo=document.createElement('div');fondo.className='acc-fondo';fondo.setAttribute('role','dialog');fondo.setAttribute('aria-modal','true');document.body.appendChild(fondo);}return fondo;}
function cerrarFondo(){if(fondo){fondo.remove();fondo=null;}raiz.classList.remove('acc-bloq');}
function logo(){return '<img src="'+SITIO.logo+'" alt="'+SITIO.nombre+'" width="'+SITIO.logoAncho+'" height="'+SITIO.logoAlto+'" style="width:'+SITIO.logoAncho+'px">';}

/* ── pantalla de entrada ── */
function pantallaEntrada(aviso){
  var f=nuevoFondo();
  f.innerHTML='<div class="acc-caja">'+logo()+'<h1>Acceso para docentes</h1>'+
   '<p>Escribe tu código personal para abrir el panel docente.</p>'+
   '<form id="acc-f" autocomplete="off"><label for="acc-cod">Código de acceso</label>'+
   '<input id="acc-cod" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="XXXX-XXXX" aria-describedby="acc-m">'+
   '<button class="acc-b pri" type="submit" id="acc-ok">Entrar</button></form>'+
   '<p class="acc-msg'+(aviso?' mal':'')+'" id="acc-m" role="status" aria-live="polite">'+esc(aviso||'')+'</p>'+
   '<div class="acc-pie"><span style="width:100%;text-align:center;color:#587363">¿No tienes código? Pídelo al administrador del sitio.</span>'+
   '<a href="'+SITIO.inicio+'">← Volver a '+SITIO.nombre+'</a><button type="button" id="acc-adm">🔑 Soy el administrador</button></div></div>';
  var inp=f.querySelector('#acc-cod'),msg=f.querySelector('#acc-m'),btn=f.querySelector('#acc-ok');
  inp.focus();
  inp.addEventListener('input',function(){var n=normal(inp.value).slice(0,8);inp.value=n.length>4?n.slice(0,4)+'-'+n.slice(4):n;});
  f.querySelector('#acc-f').addEventListener('submit',function(e){
    e.preventDefault();var c=normal(inp.value);
    if(c.length<6){msg.className='acc-msg mal';msg.textContent='Escribe el código completo (8 letras y números).';return;}
    btn.disabled=true;msg.className='acc-msg';msg.textContent='Comprobando…';
    verificar(c).then(function(r){
      if(r&&r.ok&&r.valido){guardarSesion({codigo:c,nombre:r.nombre||'',ts:Date.now()});sesion=leerSesion();cerrarFondo();ponerChip();}
      else if(r&&r.ok){btn.disabled=false;msg.className='acc-msg mal';msg.textContent=r.motivo==='inactivo'?'Ese código ya no está activo. Pide uno nuevo al administrador.':r.motivo==='otro_sitio'?'Ese código no sirve en este sitio. Pídele al administrador que lo habilite aquí.':'Ese código no existe. Revisa que esté bien escrito.';}
      else throw new Error('fallo');
    }).catch(function(){btn.disabled=false;msg.className='acc-msg mal';msg.textContent='No se pudo comprobar el código. Revisa tu conexión a internet e inténtalo otra vez.';});
  });
  f.querySelector('#acc-adm').addEventListener('click',pantallaAdminEntrada);
}

/* ── administrador: clave y gestión de códigos ── */
function pantallaAdminEntrada(){
  var f=nuevoFondo();
  f.innerHTML='<div class="acc-caja">'+logo()+'<h2>Administrar accesos</h2>'+
   '<p>Escribe la clave de administrador para crear, revocar o borrar códigos de docentes.</p>'+
   '<form id="adm-f" autocomplete="off"><label for="adm-c">Clave de administrador</label><input class="txt" id="adm-c" type="password" autocomplete="current-password">'+
   '<button class="acc-b pri" type="submit" id="adm-ok">Entrar como administrador</button></form>'+
   '<p class="acc-msg" id="adm-m" role="status" aria-live="polite"></p>'+
   '<div class="acc-pie"><button type="button" id="adm-v">← Volver</button></div></div>';
  var inp=f.querySelector('#adm-c'),msg=f.querySelector('#adm-m'),btn=f.querySelector('#adm-ok');inp.focus();
  f.querySelector('#adm-v').addEventListener('click',function(){sesion?(cerrarFondo()):pantallaEntrada();});
  f.querySelector('#adm-f').addEventListener('submit',function(e){
    e.preventDefault();if(!inp.value)return;btn.disabled=true;msg.className='acc-msg';msg.textContent='Comprobando…';
    var clave=inp.value;
    admin(clave,{op:'listar'}).then(function(r){
      if(r&&r.ok){pantallaAdmin(clave,r.docentes||[]);}
      else{btn.disabled=false;msg.className='acc-msg mal';
        msg.textContent=r&&r.error==='clave_incorrecta'?'Clave incorrecta. Intentos restantes: '+r.restantes+'.':
          r&&r.error==='bloqueado'?'Demasiados intentos. Espera '+r.espera+' minutos.':
          r&&r.error==='sin_clave_admin'?'Falta configurar ADMIN_CLAVE en el Apps Script (ver README).':'No se pudo entrar: '+(r&&r.error||'error');}
    }).catch(function(){btn.disabled=false;msg.className='acc-msg mal';msg.textContent='No se pudo conectar. Revisa tu conexión e inténtalo otra vez.';});
  });
}
function fmt(d){return d||'—';}
function pantallaAdmin(clave,lista,nuevo,error){
  var f=nuevoFondo();
  f.innerHTML='<div class="acc-caja ancha">'+logo()+'<h2>Accesos del panel docente</h2>'+
   (nuevo?'<div class="acc-nuevo" role="status"><div>Código nuevo para <b>'+esc(nuevo.nombre)+'</b>'+(nuevo.vence?' (vence el '+esc(nuevo.vence)+')':'')+'</div><div class="cod" id="adm-cod">'+esc(nuevo.codigo)+'</div>'+
      '<button type="button" class="acc-b chico" id="adm-copiar">📋 Copiar código</button><p style="margin:8px 0 0;font-size:.85rem">Entrégaselo por un medio privado. Podrás volver a verlo en esta lista.</p></div>':'')+
   '<form id="adm-n"><div class="acc-fila tres"><div><label for="n-nom">Nombre del docente</label><input class="txt" id="n-nom" maxlength="80" required></div>'+
   '<div><label for="n-dias">Vigencia (días)</label><input class="txt" id="n-dias" inputmode="numeric" placeholder="sin límite"></div>'+
   '<div><label for="n-cod">Código (opcional)</label><input class="txt" id="n-cod" maxlength="12" placeholder="automático" style="text-transform:uppercase"></div></div>'+
   '<label for="n-sit">¿Dónde sirve este código?</label><select class="txt" id="n-sit" style="width:100%;box-sizing:border-box;padding:10px 12px;border:2px solid var(--a-brd);border-radius:12px;font:600 1rem var(--a-sans);background:#fff;color:var(--a-tx)"><option value="todos">En los tres sitios (BioNom, ChromaNom e IonNom)</option><option value="'+SITIO.clave+'">Solo en '+SITIO.nombre+'</option></select>'+
   '<button class="acc-b pri" type="submit" id="n-ok">➕ Crear código</button></form>'+
   '<p class="acc-msg mal" id="adm-e" role="alert">'+esc(error||'')+'</p>'+
   '<div class="acc-env"><table class="acc-tabla"><thead><tr><th>Docente</th><th>Código</th><th>Estado</th><th>Vence</th><th>Último ingreso</th><th>Veces</th><th>Sitios</th><th></th></tr></thead><tbody>'+
   (lista.length?lista.map(function(d,i){return '<tr class="'+(d.vigente?'':'off')+'"><td>'+esc(d.nombre)+'</td><td class="c">'+esc(d.codigo)+'</td><td>'+(d.vigente?'✅ activo':(d.estado==='activo'?'⌛ vencido':'⛔ revocado'))+'</td><td>'+fmt(d.vence)+'</td><td>'+fmt(d.ultimo)+'</td><td>'+d.ingresos+'</td><td>'+esc(d.sitios==='todos'||!d.sitios?'todos':d.sitios)+'</td>'+
     '<td style="white-space:nowrap"><button type="button" class="acc-b chico" data-a="'+(d.estado==='activo'?'revocado':'activo')+'" data-i="'+i+'">'+(d.estado==='activo'?'Revocar':'Reactivar')+'</button> <button type="button" class="acc-b chico rojo" data-a="eliminar" data-i="'+i+'">Borrar</button></td></tr>';}).join(''):
     '<tr><td colspan="8" style="text-align:center;color:#587363;padding:14px">Todavía no hay docentes. Crea el primer código arriba.</td></tr>')+
   '</tbody></table></div>'+
   '<div class="acc-pie"><button type="button" id="adm-sal">'+(sesion?'← Cerrar administración':'← Salir (volver al acceso)')+'</button></div></div>';
  var cp=f.querySelector('#adm-copiar');
  if(cp)cp.addEventListener('click',function(){var t=nuevo.codigo;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent='✅ Copiado';},function(){var r=document.createRange();r.selectNodeContents(f.querySelector('#adm-cod'));var s=getSelection();s.removeAllRanges();s.addRange(r);cp.textContent='Selecciona y copia (Ctrl+C)';});});
  f.querySelector('#adm-sal').addEventListener('click',function(){sesion?cerrarFondo():pantallaEntrada();});
  f.querySelector('#adm-n').addEventListener('submit',function(e){
    e.preventDefault();var b=f.querySelector('#n-ok');b.disabled=true;
    admin(clave,{op:'crear',nombre:f.querySelector('#n-nom').value,dias:+f.querySelector('#n-dias').value||0,codigo:f.querySelector('#n-cod').value,sitios:f.querySelector('#n-sit').value}).then(function(r){
      if(r&&r.ok)return admin(clave,{op:'listar'}).then(function(l){pantallaAdmin(clave,l.docentes||[],r);});
      var t={falta_nombre:'Escribe el nombre del docente.',codigo_corto:'El código debe tener al menos 6 letras o números.',codigo_repetido:'Ese código ya existe.',bloqueado:'Demasiados intentos. Espera unos minutos.'};
      b.disabled=false;f.querySelector('#adm-e').textContent=t[r&&r.error]||('No se pudo crear: '+(r&&r.error||'error'));
    }).catch(function(){b.disabled=false;f.querySelector('#adm-e').textContent='No se pudo conectar. Inténtalo otra vez.';});
  });
  [].forEach.call(f.querySelectorAll('[data-a]'),function(b){b.addEventListener('click',function(){
    var d=lista[+b.getAttribute('data-i')],a=b.getAttribute('data-a');
    if(a==='eliminar'&&!confirm('¿Borrar el código de «'+d.nombre+'»? Esta acción no se puede deshacer.'))return;
    if(a==='revocado'&&!confirm('¿Revocar el acceso de «'+d.nombre+'»? Dejará de poder entrar en su próxima visita.'))return;
    b.disabled=true;
    admin(clave,a==='eliminar'?{op:'eliminar',codigo:d.codigo}:{op:'estado',codigo:d.codigo,estado:a}).then(function(r){
      if(r&&r.ok)pantallaAdmin(clave,r.docentes||[]);else pantallaAdmin(clave,lista,null,'No se pudo completar la acción: '+(r&&r.error||'error'));
    }).catch(function(){b.disabled=false;});
  });});
}

/* ── chip con el nombre y «Salir» cuando ya se entró ── */
function ponerChip(){
  if(document.querySelector('.acc-chip')||!sesion)return;
  var c=document.createElement('div');c.className='acc-chip';
  c.innerHTML='<span>👤 '+esc(sesion.nombre||'Docente')+'</span><button type="button" data-x="adm">🔑 Accesos</button><button type="button" data-x="sal">Salir</button>';
  c.addEventListener('click',function(e){var x=e.target.getAttribute&&e.target.getAttribute('data-x');
    if(x==='sal'){borrarSesion();location.reload();}
    else if(x==='adm')pantallaAdminEntrada();});
  document.body.appendChild(c);
}

/* ── arranque ── */
function arrancar(){
  if(!sesion){pantallaEntrada();return;}
  ponerChip();
  // con sesión guardada: se vuelve a preguntar al servidor; sin internet se deja pasar
  verificar(sesion.codigo).then(function(r){
    if(r&&r.ok&&r.valido){sesion.ts=Date.now();if(r.nombre)sesion.nombre=r.nombre;guardarSesion(sesion);}
    else if(r&&r.ok&&!r.valido){borrarSesion();sesion=null;var c=document.querySelector('.acc-chip');if(c)c.remove();raiz.classList.add('acc-bloq');pantallaEntrada('Tu acceso ya no está activo. Escribe un código vigente.');}
  }).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrancar);else arrancar();
})();
