/* Guarda los modelos 3D en el equipo para usarlos sin internet (versión 2.135).
   Es opcional: son unos 15 MB. Las páginas, los textos y el juego ya quedan guardados al instalar la app.
   Los archivos van en la caché 'bionom-3d', que sw.js conserva al actualizar.
   Si se agrega un modelo 3D, sumarlo a la lista (lo comprueba herramientas/revisar-sintaxis.js) y subir V. */
(function(){
  var V='2',CAJA='bionom-3d',LL='bionom_3d_guardado';
  var F=['vendor/three.min.js','lab3d.js','lab3d-carga.js','craneo3d.js','modelo3d.js','laboratorio/lab3d.glb']
    .concat(['celula','corazon','division','embrion','enzima','fotosintesis','globulo','homi','invernadero','seleccion','torso','trofica'].reduce(function(a,n){return a.concat([n+'3d.js',n+'3d-datos.js']);},[]))
    .concat(['arteria','cafe','cosecha','desarrollo','dihibrido','dogma','embrion','flor','fototropismo','inmune','levadura','microscopio','miller','nefrona','neurona','papa','pasteur','polinizacion','priestley','punnett','reactivos','red','reproductor','respiracion','sinapsis','suelo'].map(function(n){return 'lab3d/'+n+'.js';}));
  window.BIO_3D_ARCHIVOS=F;
  var pie=document.querySelector('.site-foot');
  if(!pie||!('caches' in window)||!navigator.serviceWorker)return;
  function leer(){try{return localStorage.getItem(LL);}catch(e){return null;}}
  function anotar(v){try{if(v)localStorage.setItem(LL,v);else localStorage.removeItem(LL);}catch(e){}}
  var d=document.createElement('div');d.className='sin-red';d.style.cssText='margin-top:12px;font-size:.85rem;line-height:1.5';
  d.innerHTML='<button type="button" class="cn-btn" style="min-height:44px"></button> <button type="button" class="cn-btn" style="min-height:44px" hidden>Borrar los modelos guardados</button><div role="status" style="margin-top:4px"></div>';
  pie.appendChild(d);
  var b=d.children[0],q=d.children[1],t=d.children[2];
  function pinta(){var g=leer();q.hidden=!g;b.hidden=g===V;
    b.textContent=g&&g!==V?'Actualizar los modelos 3D guardados':'Guardar los modelos 3D para usarlos sin internet';
    t.textContent=g===V?'Los modelos 3D ya están guardados en este equipo.':'Descarga unos 15 MB. Hazlo con wifi.';}
  b.addEventListener('click',function(){
    b.disabled=true;var n=0,i=0;
    caches.open(CAJA).then(function(c){
      function otro(){if(i>=F.length)return Promise.resolve();var f=F[i++];
        return fetch(f,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(f);return c.put(f,r);}).then(function(){n++;if(n%5===0)t.textContent='Guardando… '+Math.round(100*n/F.length)+' %';return otro();});}
      return Promise.all([otro(),otro(),otro()]);
    }).then(function(){anotar(V);b.disabled=false;pinta();if(b.hidden)q.focus();})
      .catch(function(){b.disabled=false;t.textContent='No se pudo completar la descarga. Revisa la conexión o el espacio del equipo y vuelve a intentar.';});
  });
  q.addEventListener('click',function(){caches.delete(CAJA).then(function(){anotar(null);pinta();b.focus();});});
  // si el navegador borró la caché por su cuenta, no decir que está guardada
  caches.has(CAJA).then(function(si){if(!si)anotar(null);pinta();}).catch(pinta);
})();
