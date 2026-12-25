/* Prueba del laboratorio virtual: hace cada práctica de principio a fin con su solución y revisa que avance.
   node herramientas/probar-laboratorio.js <url de laboratorio.html> [práctica …]
   Con FOTOS=<carpeta> guarda la escena al empezar y en cada paso (más lento: dibuja en 3D). ANCHO=390 prueba el celular; FILAS=1 muestra los datos. */
const {chromium}=require('playwright');const [,,URL_,...SOLO]=process.argv;const fs=require('fs');const F=process.env.FOTOS,A=+process.env.ANCHO||(F?860:1100);if(F)fs.mkdirSync(F,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let malas=0;
  const c0=await b.newPage();await c0.goto(URL_,{waitUntil:'domcontentloaded'});await c0.waitForFunction(()=>window.LAB3D&&LAB3D.practicas.length);
  let ids=await c0.evaluate(()=>LAB3D.practicas.map(p=>p.id));await c0.close();if(SOLO.length)ids=ids.filter(i=>SOLO.includes(i));
  async function una(id){const c=await b.newContext({viewport:{width:A,height:F?600:760},serviceWorkers:'block'});const P=await c.newPage(),er=[];P.on('pageerror',e=>er.push(e.message));P.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load/.test(m.text()))er.push(m.text());});
    const t0=Date.now();if(!F)await P.addInitScript(()=>{window.LAB_MUDO=1;});await P.goto(URL_+'#'+id,{waitUntil:'domcontentloaded'});let n=0;
    try{await P.waitForFunction(()=>window.LAB3D&&LAB3D.s&&LAB3D.s.O&&Object.keys(LAB3D.s.O).length>2,null,{timeout:40000});await P.waitForTimeout(400);
      await P.exposeFunction('foto',async p=>{if(!F)return;await P.evaluate(async()=>{LAB3D.mudo=false;LAB3D.s.vista();const a=document.querySelector('.l3-aviso');if(a)a.className='l3-aviso';await new Promise(r=>setTimeout(r,900));});await P.locator('.l3-escena').screenshot({path:F+'/'+id+'-'+(n++)+'.png'}).catch(()=>{});await P.evaluate(()=>{LAB3D.mudo=true;});});
      const r=await P.evaluate(async()=>{LAB3D.veloz=14;LAB3D.mudo=true;LAB3D.limite=70000;const r=await LAB3D.auto(window.foto);await window.foto('fin');return r;});
      const mal=r.pts<100;if(mal||er.length)malas++;console.log((mal||er.length?'✗ ':'✓ ')+id+' · '+r.pts+' puntos · '+r.filas.length+' filas · '+((Date.now()-t0)/1000).toFixed(0)+' s · cálculos '+JSON.stringify(r.calc)+(r.inc.length?' · '+JSON.stringify(r.inc):'')+(er.length?' · '+er.join(' | '):''));if(process.env.FILAS)console.log(r.filas.map(f=>'   '+JSON.stringify(f)).join('\n'));
    }catch(e){malas++;console.log('✗ '+id+' · '+e.message.split('\n')[0]+' · '+er.join(' | '));}
    await c.close().catch(()=>{});}
  const cola=ids.slice();await Promise.all((F?[0,1]:[0,1,2,3]).map(async()=>{while(cola.length)await una(cola.shift());}));
  await b.close();console.log(malas?malas+' prácticas con problemas':'Todas las prácticas llegan al final');process.exit(malas?1:0);})();
