/* BioNom · Carga perezosa de los experimentos en 3D (lab3d.js).
   LAB3D_CARGA(caja,'pasteur',{estado:{…},etiqueta:'…',dibujo:svg2D,alListo:fn}) devuelve {poner(estado)}.
   - Descarga three.js, el motor y las piezas de esa escena solo cuando la caja está por verse.
   - Sin WebGL, o si algo falla, se queda el dibujo 2D. Con ahorro de datos muestra un botón para pedirlo. */
(function(){
var cargas={};
function js(u){return cargas[u]||(cargas[u]=new Promise(function(ok,mal){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=function(){delete cargas[u];mal();};document.head.appendChild(s);}));}
var gl=null;function hayGL(){if(gl===null){try{var c=document.createElement('canvas');gl=!!(c.getContext('webgl2')||c.getContext('webgl'));}catch(e){gl=false;}}return gl;}
window.LAB3D_CARGA=function(caja,escena,op){
  op=op||{};var est=op.estado||{},v=null,pedido=false,ref;
  function pedir(){if(pedido)return;pedido=true;
    (window.THREE?Promise.resolve():js('vendor/three.min.js?v=1')).then(function(){return Promise.all([js('lab3d.js?v=4'),js('lab3d/'+escena+'.js?v=4')]);}).then(function(){
      if(!window.LAB3D)return;op.estado=est;v=LAB3D.montar(caja,escena,op);if(!v){caja.hidden=true;return;}
      if(op.dibujo)[].concat(op.dibujo).forEach(function(d){d.style.display='none';});decir();if(op.alListo)op.alListo(v);
    }).catch(function(e){pedido=false;caja.innerHTML='';caja.hidden=true;if(window.console)console.warn('Experimento 3D:',e);});}
  if(hayGL()){
    if(navigator.connection&&navigator.connection.saveData){var b=document.createElement('button');b.type='button';b.className='cn-btn';b.textContent='Ver el experimento en 3D (gasta unos 0,9 MB)';b.onclick=function(){b.remove();pedir();};caja.parentNode.insertBefore(b,caja);}
    else if(window.IntersectionObserver){ref=op.dibujo?[].concat(op.dibujo):[caja.parentNode];var io=new IntersectionObserver(function(x){if(x.some(function(e){return e.isIntersecting;})){io.disconnect();pedir();}},{rootMargin:'350px'});ref.forEach(function(r){io.observe(r);});}
    else pedir();
  }
  /* desc: lo que muestra ahora el modelo, para quien usa lector de pantalla */
  var desc='';function decir(){var c=caja.querySelector('canvas');if(!c||!desc)return;if(!c.l3b)c.l3b=c.getAttribute('aria-label');c.setAttribute('aria-label',desc+' '+c.l3b);}
  return {poner:function(e,d){Object.assign(est,e);if(d)desc=d;if(v){v.poner(e);if(d)decir();}},listo:function(){return !!v;}};
};
})();
