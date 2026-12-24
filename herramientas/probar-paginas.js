/* Abre todas las páginas del sitio en un navegador, en tamaño de computador y de celular,
   y avisa si alguna tiene errores, archivos que no cargan o se sale de la pantalla a lo ancho.
   Uso (desde la raíz del repositorio):  node herramientas/probar-paginas.js
   Necesita Playwright con Chromium. No toca ningún archivo. */
const http=require('http'),fs=require('fs'),path=require('path');
let chromium;
try{chromium=require('playwright').chromium;}catch(e){console.error('Falta Playwright (npm i -g playwright).');process.exit(2);}
const raiz=path.resolve(__dirname,'..');
const TIPOS={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{
  let f=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));
  if(f!==raiz&&!f.startsWith(raiz+path.sep)){r.writeHead(403);return r.end();}
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':TIPOS[path.extname(f)]||'application/octet-stream'});r.end(d);});
});
(async()=>{
  await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));
  const base='http://127.0.0.1:'+srv.address().port+'/';
  const pedidas=process.argv.slice(2); // sin nombres revisa todas; con nombres, solo esas (sirve para repartir la prueba)
const paginas=pedidas.length?pedidas:fs.readdirSync(raiz).filter(f=>f.endsWith('.html')).sort();
  const nav=await chromium.launch();let fallas=0;
  for(const [nombre,vista] of [['computador',{viewport:{width:1280,height:800}}],['celular',{viewport:{width:390,height:844},isMobile:true,hasTouch:true}]]){
    for(const p of paginas){
      const ctx=await nav.newContext(Object.assign({serviceWorkers:'block'},vista));
      const pg=await ctx.newPage(),mal=[];
      await pg.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
      pg.on('pageerror',e=>mal.push('error: '+e.message));
      pg.on('response',r=>{if(r.status()>=400&&!/favicon\.ico/.test(r.url()))mal.push('no carga: '+r.url().slice(base.length));});
      try{
        await pg.goto(base+p,{waitUntil:'load',timeout:45000});
        for(let y=0;y<40;y++){const fin=await pg.evaluate(()=>{scrollBy(0,innerHeight);return scrollY+innerHeight>=document.body.scrollHeight-4;});await pg.waitForTimeout(80);if(fin)break;}
        await pg.waitForTimeout(600);
        const sobra=await pg.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
        if(sobra>2)mal.push('se sale a lo ancho por '+sobra+' px');
      }catch(e){mal.push('no abrió: '+e.message.split('\n')[0]);}
      if(mal.length){fallas++;console.log('✗ '+p+' ('+nombre+')\n   '+[...new Set(mal)].slice(0,6).join('\n   '));}
      await ctx.close();
    }
  }
  await nav.close();srv.close();
  console.log(fallas?fallas+' páginas con problemas':'✓ '+paginas.length+' páginas sin problemas en computador y celular');
  process.exit(fallas?1:0);
})();
