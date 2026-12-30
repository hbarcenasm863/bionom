#!/usr/bin/env node
/* herramientas/datos.js — el banco del panel docente, un archivo por tema (el mismo programa en ChromaNom, IonNom y BioNom).

   La FUENTE son los archivos de datos/:
     datos/saber/<tema>.json   preguntas tipo Saber 11, una por línea; cada una con su «id» fijo
     datos/<otros>.json        temas, preguntas abiertas, etc.
     datos/logica.js           lo poco que se calcula en la página (se copia tal cual al final)
   docente-datos.js se GENERA con ellos: no se edita a mano.

   Uso (desde la raíz del repositorio):
     node herramientas/datos.js            pone id a las preguntas nuevas y genera docente-datos.js y saber-juego.js
     node herramientas/datos.js revisar    no escribe nada: falla si los archivos generados no coinciden con datos/ o hay errores
     node herramientas/datos.js absorber   si alguien agregó bloques a mano al final de docente-datos.js, los pasa a datos/ y vuelve a generar */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
process.chdir(path.resolve(__dirname, '..'));
const BASE = fs.existsSync('assets/docente-datos.js') ? 'assets/' : '', SALIDA = BASE + 'docente-datos.js', JUEGO = BASE + 'saber-juego.js';
const DIR = 'datos/', FIN = '/* ═══ FIN DE LO GENERADO ═══ */';
const lee = f => fs.readFileSync(f, 'utf8');
// Las expresiones de búsqueda (/^alcanos/) no caben en JSON: en datos/ se guardan como texto «$re:/^alcanos/»
const esRe = v => Object.prototype.toString.call(v) === '[object RegExp]';
const J = (v, a, b) => JSON.stringify(v, a || ((k, x) => { if (esRe(x)) return '$re:' + x; if (typeof x === 'function') throw new Error('datos/ no puede guardar funciones (' + k + ')'); return x; }), b);
const aJS = s => s.replace(/"\$re:((?:[^"\\]|\\.)*)"/g, (m, x) => JSON.parse('"' + x + '"'));
const CAB = `/* ${path.basename(SALIDA)} — GENERADO por herramientas/datos.js. NO EDITAR A MANO.
   Las preguntas Saber están en datos/saber/<tema>.json (una por línea, cada una con su «id» fijo) y lo demás en datos/.
   Para cambiar o agregar algo: editar datos/ y correr  node herramientas/datos.js  */\n`;
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const texto = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const EN_LINEAS = v => Array.isArray(v) ? '[\n' + v.map(x => J(x)).join(',\n') + '\n]' : v && typeof v === 'object' ? '{\n' + Object.keys(v).map(k => J(k) + ':' + (Array.isArray(v[k]) ? EN_LINEAS(v[k]) : J(v[k]))).join(',\n') + '\n}' : J(v);

function evaluar(src) { // el archivo solo, sin los otros bancos del sitio: así se separa lo escrito de lo que se calcula
  const c = { console }; c.window = c; vm.createContext(c); vm.runInContext(src, c, { filename: SALIDA }); return c;
}
function leerDatos() {
  const orden = JSON.parse(lee(DIR + 'orden.json')), S = {}, otros = {};
  const hay = fs.readdirSync(DIR + 'saber').filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  hay.filter(t => !orden.saber.includes(t)).forEach(t => orden.saber.push(t));   // tema nuevo: basta crear su archivo
  orden.saber.filter(t => hay.includes(t)).forEach(t => { try { S[t] = JSON.parse(lee(DIR + 'saber/' + t + '.json')); } catch (e) { throw new Error(DIR + 'saber/' + t + '.json: ' + e.message); } });
  orden.otros.forEach(k => { otros[k] = JSON.parse(lee(DIR + k.toLowerCase() + '.json')); });
  return { orden, S, otros };
}
function ponerIds(S) { // id = letra del sitio + huella del texto original; una vez puesto no cambia aunque se corrija el texto
  const usados = new Set(); Object.values(S).flat().forEach(q => q.id && usados.add(q.id)); let nuevos = 0;
  for (const t in S) S[t] = S[t].map(q => { if (q.id) return q; const b = 's' + hash(t + '|' + texto(q.ctx) + '|' + texto(q.q) + '|' + (q.o || []).map(texto).join('~')); let id = b, n = 2; while (usados.has(id)) id = b + '-' + n++; usados.add(id); nuevos++; return Object.assign({ id }, q); });
  return nuevos;
}
function guardarSaber(S) { fs.mkdirSync(DIR + 'saber', { recursive: true }); for (const t in S) fs.writeFileSync(DIR + 'saber/' + t + '.json', EN_LINEAS(S[t]) + '\n'); }
function construir({ orden, S, otros }) {
  let s = CAB + 'window.DOCENTE_DATOS={};\n';
  const pon = (k, v) => { s += (orden.globales.includes(k) ? 'window.' + k : 'window.DOCENTE_DATOS.' + k) + '=' + aJS(EN_LINEAS(v)) + ';\n'; };
  orden.otros.forEach(k => pon(k, otros[k]));
  pon('SABER', orden.lista ? Object.keys(S).flatMap(t => S[t].map(q => { const { id, ...r } = q; return { id, [orden.lista]: t, ...r }; })) : S);
  return s + '\n' + lee(DIR + 'logica.js').trim() + '\n' + FIN + '\n';
}
function absorber(src, orden) {
  // lo generado + los bloques agregados a mano: se evalúa todo menos la lógica de la página y se vuelve a repartir en datos/
  const log = fs.existsSync(DIR + 'logica.js') ? lee(DIR + 'logica.js').trim() : ''; const c = evaluar(log ? src.replace(log, '') : src), D = c.DOCENTE_DATOS, S = {};
  if (orden.lista) D.SABER.forEach(q => { const t = q[orden.lista]; const r = Object.assign({}, q); delete r[orden.lista]; (S[t] = S[t] || []).push(r); }); else Object.keys(D.SABER).forEach(t => S[t] = D.SABER[t]);
  orden.saber = [...new Set([...orden.saber, ...Object.keys(S)])];
  orden.otros.forEach(k => fs.writeFileSync(DIR + k.toLowerCase() + '.json', EN_LINEAS(orden.globales.includes(k) ? c[k] : D[k]) + '\n'));
  ponerIds(S); guardarSaber(S); fs.writeFileSync(DIR + 'orden.json', J(orden, null, 1) + '\n');
}
const AF = { I: 'uso', E: 'exp', N: 'ind' };
const POSICION = /\b(opci[oó]n|opciones|distractor|alternativa)\s+[A-D]\b|\b(primera|segunda|tercera|cuarta|[uú]ltima)( y (primera|segunda|tercera|cuarta|[uú]ltima))?\s+(opci[oó]n|opciones|alternativa)/i;
/* «B es falsa», «C y D cuentan…»: letra suelta al comenzar una frase. No vale si el enunciado ya llama A, B, C o D a sus muestras, gráficas o sustancias. */
const LETRA = /(^|[.;:]\s+)(La |Las )?(A( y |, )[B-D]( y [B-D])?|[B-D]( y [B-D]|, [B-D] y [B-D])?)\s+(?=[a-záéíóú])(?!la |las |los |el |una? |partir |pesar |diferencia |veces |menudo |mayor |menor |menos |temperatura|presi[oó]n|pH |estas? |estos? |cada )/;
function letraSuelta(q) {
  const x = texto(q.exp); if (!LETRA.test(x)) return false;
  return !/(^|[^A-Za-zÁ-ú₀-₉])[BD]($|[^A-Za-zÁ-ú₀-₉⁺⁻=≡−-])/.test([q.ctx, q.q, ...(q.o || []), JSON.stringify(q.tabla || ''), JSON.stringify(q.graf || '')].map(v => v && v.source ? v.source : String(v || '')).join(' '));
}
function revisar(S, orden) {
  const mal = [], avisos = [], ids = {}, textos = {}; let largas = 0, n = 0;
  for (const t in S) {
    if (S[t].length < 30 && !(orden.derivados || []).includes(t)) avisos.push('el tema «' + t + '» tiene ' + S[t].length + ' preguntas (meta: 30)');
    S[t].forEach((q, i) => {
      const donde = 'datos/saber/' + t + '.json, línea ' + (i + 2) + ' (' + (q.id || 'sin id') + '): '; n++;
      if (!q.id) mal.push(donde + 'no tiene id (correr node herramientas/datos.js)'); else if (ids[q.id]) mal.push(donde + 'id repetido'); ids[q.id] = 1;
      if (!texto(q.q)) mal.push(donde + 'sin enunciado');
      if (!Array.isArray(q.o) || q.o.length !== 4) return mal.push(donde + 'no tiene cuatro opciones');
      if (new Set(q.o.map(texto)).size < 4 && !q.opsGraf) mal.push(donde + 'opciones repetidas');
      if (q.r !== undefined && !(q.r >= 0 && q.r < 4)) mal.push(donde + 'la clave r no es 0 a 3');
      if (!q.af || !/^(I[1-3]|E[1-3]|N[1-4])$/.test(q.af)) mal.push(donde + 'sin afirmación del Icfes (af)');
      else if (['uso', 'exp', 'ind'].includes(q.c) && AF[q.af[0]] !== q.c) mal.push(donde + 'la afirmación ' + q.af + ' no es de la competencia ' + q.c);
      if (!texto(q.exp)) mal.push(donde + 'sin explicación'); else if (POSICION.test(texto(q.exp))) mal.push(donde + 'la explicación nombra opciones por su posición, y el sitio las baraja');
      else if (letraSuelta(q)) mal.push(donde + 'la explicación llama a las opciones por su letra («B es falsa»), y el sitio las baraja');
      const k = t + '|' + texto(q.ctx) + '|' + texto(q.q) + '|' + texto(q.o[q.r || 0]) + '|' + (q.f || '') + J(q.tabla || q.graf || q.esq || ''); if (textos[k]) mal.push(donde + 'repetida (igual a ' + textos[k] + ')'); textos[k] = q.id;
      if (!q.fijo && !q.r && !q.fuente) { const L = q.o.map(x => texto(x).length), m = Math.max(L[1], L[2], L[3]); if (L[0] - m >= 5 && L[0] / m >= 1.15) largas++; }
    });
  }
  if (largas) avisos.push(largas + ' preguntas con la correcta bastante más larga que las demás');
  return { mal, avisos, n };
}
function juego() { cp.execFileSync(process.execPath, ['herramientas/generar-saber-juego.js'], { stdio: 'pipe' }); }

if (require.main === module) {
  const orden = process.argv[2] || 'generar';
  if (orden === 'absorber') absorber(lee(SALIDA), JSON.parse(lee(DIR + 'orden.json')));
  else if (!['generar', 'revisar'].includes(orden)) { console.error('Uso: node herramientas/datos.js [revisar|absorber]'); process.exit(2); }
  const D = leerDatos(); const agregado = lee(SALIDA).split(FIN)[1];
  if (orden === 'generar' && agregado && agregado.trim()) { console.error('Hay bloques agregados a mano al final de ' + SALIDA + '. Corre primero: node herramientas/datos.js absorber'); process.exit(1); }
  if (orden !== 'revisar') { const nuevos = ponerIds(D.S); guardarSaber(D.S); if (nuevos) console.log(nuevos + ' preguntas nuevas con id'); }
  const R = revisar(D.S, D.orden), src = construir(D);
  if (orden === 'revisar') {
    if (lee(SALIDA) !== src) R.mal.push(SALIDA + ' no coincide con datos/: correr  node herramientas/datos.js' + (agregado && agregado.trim() ? ' absorber (tiene bloques agregados a mano)' : ''));
    else { const antes = lee(JUEGO); try { juego(); if (lee(JUEGO) !== antes) R.mal.push(JUEGO + ' está desactualizado: correr  node herramientas/datos.js'); } finally { fs.writeFileSync(JUEGO, antes); } }
  } else if (!R.mal.length) { fs.writeFileSync(SALIDA, src); juego(); }
  console.log(R.n + ' preguntas Saber en ' + Object.keys(D.S).length + ' temas.');
  R.avisos.forEach(x => console.log('AVISO  ' + x)); R.mal.forEach(x => console.log('FALLA  ' + x));
  console.log(R.mal.length ? R.mal.length + ' fallas' + (orden === 'revisar' ? '' : ': no se generó nada') : 'Todo en orden.'); process.exit(R.mal.length ? 1 : 0);
}
module.exports = { EN_LINEAS, ponerIds, guardarSaber, evaluar, construir, leerDatos, hash, texto };
