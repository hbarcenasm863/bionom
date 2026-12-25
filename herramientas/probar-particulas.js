// Comprueba la vista de partículas del laboratorio: cada etapa es neutra (y cada vaso, si hay dos) y conserva
// átomos y carga respecto de la anterior, contando lo que entra (mas) y lo que sale (sale).
// Uso: node herramientas/probar-particulas.js [archivo de partículas]
const fs = require('fs'), path = require('path');
const F = process.argv[2] || [path.join(__dirname, '../assets/lab3d-particulas.js'), path.join(__dirname, '../lab3d-particulas.js'), path.join(__dirname, '../laboratorio/lab3d-particulas.js')].find(f => fs.existsSync(f));
global.LAB3D = { part: {} }; eval(fs.readFileSync(F, 'utf8'));
const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function leer(f) {
  const r = { q: 0 }; if (f === 'e⁻') return { q: -1 }; if (/^\([RS]\)$/.test(f)) return { q: 0, [f]: 1 };
  f = f.replace('*', ''); const m = /([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/.exec(f);
  if (m) { r.q = (m[2] === '⁺' ? 1 : -1) * (m[1] ? +[...m[1]].map(c => SUP.indexOf(c)).join('') : 1); f = f.slice(0, m.index); }
  const pila = [{}]; const re = /([A-Z][a-z]?)([₀-₉]*)|(\()|\)([₀-₉]*)/g; let k, fin = 0;
  const n = t => t ? +[...t].map(c => SUB.indexOf(c)).join('') : 1;
  while ((k = re.exec(f))) { if (k.index !== fin) throw new Error('fórmula ilegible: ' + f); fin = re.lastIndex;
    if (k[1]) pila[pila.length - 1][k[1]] = (pila[pila.length - 1][k[1]] || 0) + n(k[2]); else if (k[3]) pila.push({});
    else { const g = pila.pop(); for (const e in g) pila[pila.length - 1][e] = (pila[pila.length - 1][e] || 0) + g[e] * n(k[4]); } }
  if (fin !== f.length) throw new Error('fórmula ilegible: ' + f);
  return Object.assign(r, pila[0]);
}
function suma(L, s = 1, T = {}) { (L || []).forEach(p => { const fs = [].concat(p.f), pat = p.pat || fs.map((_, i) => i); pat.forEach(i => { const a = leer(fs[i]); for (const e in a) T[e] = (T[e] || 0) + s * p.n * a[e]; }); }); return T; }
const lim = o => JSON.stringify(Object.keys(o).filter(k => o[k]).sort().map(k => [k, o[k]]));
let mal = 0, et = 0; const sinNombre = new Set();
for (const id in LAB3D.part) { let ant = null; LAB3D.part[id].forEach((d, i) => { et++;
  const T = suma(d.e); if (T.q) { mal++; console.log(`✗ ${id} · ${d.t}: carga total ${T.q}`); }
  if (d.div) [0, 1].forEach(l => { const q = suma(d.e.filter(p => p.l === l)).q; if (q) { mal++; console.log(`✗ ${id} · ${d.t}: el lado ${l} tiene carga ${q}`); } });
  if (i && !d.nuevo) { const E = suma(d.sale, -1, suma(d.mas, 1, Object.assign({}, ant))); if (lim(E) !== lim(T)) { mal++; console.log(`✗ ${id} · ${d.t}: debía tener ${lim(E)} y tiene ${lim(T)}`); } }
  d.e.forEach(p => [].concat(p.f).forEach(f => { if (!(LAB3D.nomPart || {})[f]) sinNombre.add(f); })); ant = T; }); }
console.log(`${Object.keys(LAB3D.part).length} prácticas, ${et} etapas, ${mal} errores` + (sinNombre.size ? ' · sin nombre: ' + [...sinNombre].join(', ') : ''));
process.exit(mal ? 1 : 0);
