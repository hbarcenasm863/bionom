/**
 * Accesos de docentes — Google Apps Script (proyecto APARTE de los de estudiantes)
 * ═════════════════════════════════════════════════════════════════
 * Un solo script y una sola lista de códigos para BioNom, ChromaNom e IonNom.
 * Lo usa acceso-docente.js (el mismo archivo en los tres sitios) para abrir el
 * panel docente (docente.html). NO toca los scripts del Modo Estudiante: esos
 * siguen como están y no hay que redesplegarlos.
 *
 * CÓMO SE USA (README, «Accesos del panel docente»)
 *  1. script.google.com → Nuevo proyecto → pegar este archivo.
 *  2. Configuración del proyecto → Propiedades de la secuencia de comandos →
 *     agregar ADMIN_CLAVE = la clave de administrador (no va en el repositorio).
 *  3. Implementar → Nueva implementación → Aplicación web, «Ejecutar como: yo»,
 *     «Quién tiene acceso: cualquier persona». Copiar la URL que termina en /exec.
 *  4. Pegar esa URL en URL_ACCESO de acceso-docente.js (en los tres sitios) y
 *     poner ACTIVO = true.
 *  La hoja «Docentes» se crea sola en el Drive del docente la primera vez.
 *
 * HOJA «Docentes»: Código | Nombre | Estado | Creado | Vence | Último ingreso |
 *   Ingresos | Sitios. Estado: «activo» o «revocado» (también se puede editar a
 *   mano). «Vence» vacío = no vence. «Sitios»: «todos» o una lista como
 *   «bionom,ionom» (un código puede servir solo en algunos sitios).
 *
 * ENDPOINTS
 *  GET  ?accion=docenteLogin&codigo=ABCD-2345&sitio=bionom → {ok, valido, nombre}
 *  POST {accion:'adminDocentes', clave, op:'listar'|'crear'|'estado'|'eliminar', …}
 *       Exige la clave de administrador. Tras 6 claves equivocadas, el
 *       administrador queda bloqueado 15 minutos.
 */

const SPREADSHEET_ID   = ''; // Vacío: la primera vez se crea sola la hoja «Accesos de docentes — BioNom · ChromaNom · IonNom»
const SPREADSHEET_NAME = 'Accesos de docentes — BioNom · ChromaNom · IonNom';
const TZ = 'America/Bogota';
const BUILD_TAG = 'Accesos de docentes v1.0 — 2026-12-07';

function doGet(e) {
  const accion = String((e && e.parameter && e.parameter.accion) || '').trim();
  if (accion === 'docenteLogin') return responderDocenteLogin_(e);
  return ContentService.createTextOutput('Accesos de docentes activo.\nBUILD_TAG: ' + BUILD_TAG).setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData ? e.postData.contents : '{}'); }
  catch (err) { return salidaJSON({ ok: false, error: 'JSON inválido' }); }
  if (d && d.accion === 'adminDocentes') return responderAdminDocentes_(d);
  return salidaJSON({ ok: false, error: 'acción desconocida' });
}

function salidaJSON(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Obtiene (o crea y recuerda) la hoja de cálculo de los accesos.
function obtenerSpreadsheet() {
  if (SPREADSHEET_ID) return SpreadsheetApp.openById(SPREADSHEET_ID);
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SPREADSHEET_ID_AUTO');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (err) { /* se crea otra */ } }
  const ss = SpreadsheetApp.create(SPREADSHEET_NAME);
  ss.setSpreadsheetTimeZone(TZ);
  props.setProperty('SPREADSHEET_ID_AUTO', ss.getId());
  return ss;
}
// Si falla algo no crítico, queda en el registro de ejecución del editor.
function registrarError(funcion, err) { Logger.log(funcion + ': ' + String((err && err.message) || err)); }

// ═════════════════════════════════════════════════════════════════
// ACCESO AL PANEL DOCENTE — códigos personales repartidos por el administrador
// ═════════════════════════════════════════════════════════════════
const DOCENTES_HEADERS = ['Código', 'Nombre', 'Estado', 'Creado', 'Vence', 'Último ingreso', 'Ingresos', 'Sitios'];
const DOC_COL = { CODIGO: 1, NOMBRE: 2, ESTADO: 3, CREADO: 4, VENCE: 5, ULTIMO: 6, INGRESOS: 7, SITIOS: 8 };
const SITIOS_VALIDOS = ['bionom', 'chromanom', 'ionom'];
// Sin 0/O, 1/I/L ni B/8 para que nadie confunda al copiar el código a mano.
const DOC_ALFABETO = 'ACDEFGHJKMNPQRTUVWXYZ2345679';
const ADMIN_MAX_FALLOS = 6;
const ADMIN_BLOQUEO_SEG = 900; // 15 minutos

function obtenerHojaDocentes_(ss) {
  let sh = ss.getSheetByName('Docentes');
  if (!sh) {
    sh = ss.insertSheet('Docentes');
    sh.getRange(1, 1, 1, DOCENTES_HEADERS.length).setValues([DOCENTES_HEADERS])
      .setBackground('#14532d').setFontColor('#ffffff').setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 120);
    sh.setColumnWidth(2, 260);
    sh.setColumnWidth(3, 90);
    sh.getRange(2, DOC_COL.CODIGO, 998, 1).setNumberFormat('@'); // el código siempre es texto
  }
  return sh;
}

// Deja el código en su forma canónica: mayúsculas y sin espacios ni guiones.
function normalizarCodigoDoc_(c) {
  return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}
function formatearCodigoDoc_(c) {
  const n = normalizarCodigoDoc_(c);
  return n.length === 8 ? n.slice(0, 4) + '-' + n.slice(4) : n;
}
function generarCodigoDoc_() {
  const bytes = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  let out = '';
  for (let i = 0; i < 8; i++) {
    out += DOC_ALFABETO.charAt(parseInt(bytes.substr(i * 2, 2), 16) % DOC_ALFABETO.length);
  }
  return out;
}
function fechaIso_(v) {
  if (!v) return '';
  const d = (v instanceof Date) ? v : new Date(v);
  return isNaN(d.getTime()) ? '' : Utilities.formatDate(d, TZ, 'yyyy-MM-dd');
}
// «Sitios» vacío o «todos» = los tres sitios; si no, lista separada por comas.
function docenteTieneSitio_(fila, sitio) {
  const v = String(fila[DOC_COL.SITIOS - 1] || '').trim().toLowerCase();
  if (!v || v === 'todos') return true;
  return v.split(/[\s,;]+/).indexOf(sitio) >= 0;
}
function docenteVigente_(fila) {
  if (String(fila[DOC_COL.ESTADO - 1]).trim().toLowerCase() !== 'activo') return false;
  const vence = fila[DOC_COL.VENCE - 1];
  if (!vence) return true;
  const d = (vence instanceof Date) ? vence : new Date(vence);
  if (isNaN(d.getTime())) return true;
  d.setHours(23, 59, 59, 999); // vale todo el día de vencimiento
  return d.getTime() >= Date.now();
}

// GET ?accion=docenteLogin&codigo=ABCD-2345 — lo llama acceso-docente.js
function responderDocenteLogin_(e) {
  const codigo = normalizarCodigoDoc_(e && e.parameter && e.parameter.codigo);
  const sitio = String((e && e.parameter && e.parameter.sitio) || '').toLowerCase();
  if (codigo.length < 4) return salidaJSON({ ok: true, valido: false });
  try {
    const ss = obtenerSpreadsheet();
    const sh = obtenerHojaDocentes_(ss);
    if (sh.getLastRow() < 2) return salidaJSON({ ok: true, valido: false });
    const datos = sh.getRange(2, 1, sh.getLastRow() - 1, DOCENTES_HEADERS.length).getValues();
    for (let i = 0; i < datos.length; i++) {
      if (normalizarCodigoDoc_(datos[i][0]) !== codigo) continue;
      if (!docenteVigente_(datos[i])) return salidaJSON({ ok: true, valido: false, motivo: 'inactivo' });
      if (!docenteTieneSitio_(datos[i], sitio)) return salidaJSON({ ok: true, valido: false, motivo: 'otro_sitio' });
      // Anota el ingreso (si el candado está ocupado se omite: no es crítico).
      const lock = LockService.getScriptLock();
      if (lock.tryLock(2000)) {
        try {
          const fila = i + 2;
          sh.getRange(fila, DOC_COL.ULTIMO).setValue(new Date());
          sh.getRange(fila, DOC_COL.INGRESOS).setValue((Number(datos[i][DOC_COL.INGRESOS - 1]) || 0) + 1);
        } finally { lock.releaseLock(); }
      }
      return salidaJSON({ ok: true, valido: true, nombre: String(datos[i][DOC_COL.NOMBRE - 1] || '') });
    }
    return salidaJSON({ ok: true, valido: false });
  } catch (err) {
    registrarError('responderDocenteLogin_', err);
    return salidaJSON({ ok: false, error: String((err && err.message) || err) });
  }
}

// POST {accion:'adminDocentes', clave, op, …} — administración de los códigos
function responderAdminDocentes_(d) {
  const cache = CacheService.getScriptCache();
  const fallos = Number(cache.get('admin_fallos') || 0);
  if (fallos >= ADMIN_MAX_FALLOS) return salidaJSON({ ok: false, error: 'bloqueado', espera: Math.round(ADMIN_BLOQUEO_SEG / 60) });

  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_CLAVE');
  if (!real) return salidaJSON({ ok: false, error: 'sin_clave_admin' });
  const dada = String(d.clave || '');
  // comparación que no se corta en la primera diferencia
  let dif = real.length ^ dada.length;
  for (let i = 0; i < Math.max(real.length, dada.length); i++) dif |= (real.charCodeAt(i) || 0) ^ (dada.charCodeAt(i) || 0);
  if (dif !== 0) {
    cache.put('admin_fallos', String(fallos + 1), ADMIN_BLOQUEO_SEG);
    return salidaJSON({ ok: false, error: 'clave_incorrecta', restantes: Math.max(0, ADMIN_MAX_FALLOS - fallos - 1) });
  }
  cache.remove('admin_fallos');

  const lock = LockService.getScriptLock();
  try { lock.waitLock(8000); } catch (err) { return salidaJSON({ ok: false, error: 'ocupado' }); }
  try {
    const ss = obtenerSpreadsheet();
    const sh = obtenerHojaDocentes_(ss);
    const leer = () => (sh.getLastRow() < 2 ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, DOCENTES_HEADERS.length).getValues());
    const buscar = (datos, codigo) => {
      const c = normalizarCodigoDoc_(codigo);
      for (let i = 0; i < datos.length; i++) if (normalizarCodigoDoc_(datos[i][0]) === c) return i;
      return -1;
    };
    const op = String(d.op || 'listar');

    if (op === 'crear') {
      const nombre = String(d.nombre || '').trim().slice(0, 80);
      if (!nombre) return salidaJSON({ ok: false, error: 'falta_nombre' });
      const datos = leer();
      let codigo = normalizarCodigoDoc_(d.codigo);
      if (codigo) {
        if (codigo.length < 6) return salidaJSON({ ok: false, error: 'codigo_corto' });
        if (buscar(datos, codigo) >= 0) return salidaJSON({ ok: false, error: 'codigo_repetido' });
      } else {
        do { codigo = generarCodigoDoc_(); } while (buscar(datos, codigo) >= 0);
      }
      const pedidos = String(d.sitios || 'todos').toLowerCase().split(/[\s,;]+/).filter(function (x) { return SITIOS_VALIDOS.indexOf(x) >= 0; });
      const sitiosCrear = (pedidos.length === 0 || pedidos.length === SITIOS_VALIDOS.length) ? 'todos' : pedidos.join(',');
      const dias = Math.floor(Number(d.dias) || 0);
      const vence = dias > 0 ? new Date(Date.now() + dias * 86400000) : '';
      const fila = sh.getLastRow() + 1;
      sh.getRange(fila, DOC_COL.CODIGO).setNumberFormat('@');
      sh.getRange(fila, 1, 1, DOCENTES_HEADERS.length).setValues([[formatearCodigoDoc_(codigo), nombre, 'activo', new Date(), vence, '', 0, sitiosCrear]]);
      return salidaJSON({ ok: true, codigo: formatearCodigoDoc_(codigo), nombre: nombre, vence: fechaIso_(vence), sitios: sitiosCrear });
    }

    if (op === 'estado' || op === 'eliminar') {
      const datos = leer();
      const i = buscar(datos, d.codigo);
      if (i < 0) return salidaJSON({ ok: false, error: 'no_existe' });
      if (op === 'eliminar') sh.deleteRow(i + 2);
      else sh.getRange(i + 2, DOC_COL.ESTADO).setValue(d.estado === 'activo' ? 'activo' : 'revocado');
    }

    // listar (y respuesta de las demás operaciones)
    const lista = leer().map(f => ({
      codigo: formatearCodigoDoc_(f[0]), nombre: String(f[1] || ''), estado: String(f[2] || '').toLowerCase(),
      sitios: String(f[7] || 'todos').trim() || 'todos', vigente: docenteVigente_(f), creado: fechaIso_(f[3]), vence: fechaIso_(f[4]), ultimo: fechaIso_(f[5]), ingresos: Number(f[6]) || 0
    }));
    return salidaJSON({ ok: true, docentes: lista });
  } catch (err) {
    registrarError('responderAdminDocentes_', err);
    return salidaJSON({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}


// Atajo para el editor de Apps Script (▶ Ejecutar): crea un código para todos los
// sitios y lo muestra en el registro de ejecución. Cambie el nombre antes.
function crearDocenteDesdeEditor() {
  const nombre = 'Nombre del docente'; // ← cámbielo antes de ejecutar
  const ss = obtenerSpreadsheet();
  const sh = obtenerHojaDocentes_(ss);
  const codigo = generarCodigoDoc_();
  const fila = sh.getLastRow() + 1;
  sh.getRange(fila, DOC_COL.CODIGO).setNumberFormat('@');
  sh.getRange(fila, 1, 1, DOCENTES_HEADERS.length).setValues([[formatearCodigoDoc_(codigo), nombre, 'activo', new Date(), '', '', 0, 'todos']]);
  Logger.log('Código de «' + nombre + '»: ' + formatearCodigoDoc_(codigo) + ' — hoja: ' + ss.getUrl());
}
