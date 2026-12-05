/**
 * Diya Seating CRM - Apps Script API (v2)
 * Website (GitHub Pages) <-> this script <-> Google Sheet
 *
 * Setup:
 * 1. Sheet kholo > Extensions > Apps Script > ye poora code paste karo.
 * 2. Deploy > New deployment > Web app
 *    Execute as: Me | Who has access: Anyone > Deploy > URL copy karo.
 * 3. Pehli baar PIN 1234 hai. Website ke Settings > Security se apna PIN set karo.
 *    (Naya PIN Apps Script ki secure storage me save hota hai, is code me nahi.)
 * 4. Code badalne ke baad: Deploy > Manage deployments > Edit > Version: New version > Deploy.
 * 5. (Optional, speed ke liye) Upar function list me "installKeepWarm" chuno > Run, ek baar.
 */

const DEFAULT_PIN = '1234'; // sirf pehli baar ke liye
const MAX_FAILS = 5;        // galat PIN ki limit, phir lock
const LOCK_MINUTES = 10;

const TZ = 'Asia/Kolkata';

// Leads tab columns (A..X). 'fuStatus' (R) formula hai, kabhi likha nahi jaata.
const LEAD_COLS = ['date', 'business', 'contact', 'phone', 'city', 'state', 'type', 'product', 'qty',
  'source', 'callStatus', 'interest', 'stage', 'quote', 'orderValue', 'lastCall', 'nextFollowUp',
  'fuStatus', 'calls', 'lostReason', 'notes', 'orderDate', 'id', 'updatedAt'];
const LEAD_READONLY = ['fuStatus'];
const LEAD_DATES = ['date', 'lastCall', 'nextFollowUp', 'orderDate'];
const LEAD_NUMBERS = ['qty', 'quote', 'orderValue', 'calls'];

// Platforms tab (A..L). H..L formulas hain.
const PLAT_COLS = ['week', 'platform', 'posts', 'reach', 'followers', 'dms', 'adSpend',
  'leads', 'won', 'revenue', 'cpl', 'roas'];
const PLAT_WRITE = 7; // sirf A..G likhte hain

// Daily Log tab (A..K). I, J formulas hain.
const DAILY_COLS = ['date', 'dials', 'connected', 'hotWarm', 'catalogs', 'quotes', 'orders',
  'orderValue', 'connectRate', 'targetPct', 'notes'];

/* ---------------- entry points ---------------- */

function doGet() {
  return json_({ ok: true, msg: 'Diya CRM API is running. Use the website to connect.' });
}

function doPost(e) {
  let req;
  try {
    req = JSON.parse(e.postData.contents || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Invalid request' });
  }

  const auth = checkPin_(req.pin);
  if (auth) return json_({ ok: false, error: auth, auth: true });

  const action = req.action || 'bootstrap';
  const data = req.data || {};
  const writeActions = ['saveLead', 'deleteLead', 'savePlatform', 'saveDaily', 'saveLists', 'saveSettings'];
  const lock = LockService.getScriptLock();

  try {
    if (action === 'changePin') {
      const np = String(data.newPin || '');
      if (!/^\d{4,8}$/.test(np)) throw new Error('PIN must be 4 to 8 digits');
      PropertiesService.getScriptProperties().setProperty('PIN', np);
      return json_({ ok: true });
    }
    if (action === 'uploadImage') {
      return json_({ ok: true, url: uploadImage_(data) });
    }
    if (writeActions.indexOf(action) > -1) {
      lock.waitLock(20000);
      const out = { ok: true };
      if (action === 'saveLead') out.savedId = saveLead_(data);
      else if (action === 'deleteLead') deleteLead_(data.id);
      else if (action === 'savePlatform') savePlatform_(data);
      else if (action === 'saveDaily') saveDaily_(data);
      else if (action === 'saveLists') saveLists_(data);
      else if (action === 'saveSettings') saveSettings_(data);
      SpreadsheetApp.flush();
      clearBootCache_();
      lock.releaseLock();
      // Light reply: sirf badla hua data (fast). Baaki actions pe poora data.
      if (req.light) {
        if (action === 'saveLead') out.lead = readLeadById_(out.savedId);
        if (action === 'saveSettings') out.settings = readSettings_(SpreadsheetApp.getActiveSpreadsheet());
        out.serverToday = fmtDate_(new Date());
        return json_(out);
      }
      return json_(Object.assign(out, bootstrap_()));
    }
    if (action === 'bootstrap') return ContentService.createTextOutput('{"ok":true,' + cachedBootJson_().slice(1)).setMimeType(ContentService.MimeType.JSON);
    return json_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    try { lock.releaseLock(); } catch (e2) { /* ignore */ }
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

/* ---------------- PIN + lockout ---------------- */

function currentPin_() {
  return PropertiesService.getScriptProperties().getProperty('PIN') || DEFAULT_PIN;
}

// Galat PIN pe error message, sahi pe ''.
function checkPin_(pin) {
  const cache = CacheService.getScriptCache();
  const lockedUntil = Number(cache.get('lockUntil') || 0);
  const now = Date.now();
  if (lockedUntil > now) {
    return 'Too many wrong PINs. Try again in ' + Math.ceil((lockedUntil - now) / 60000) + ' min.';
  }
  if (String(pin) === String(currentPin_())) {
    cache.remove('fails');
    return '';
  }
  const fails = Number(cache.get('fails') || 0) + 1;
  if (fails >= MAX_FAILS) {
    cache.put('lockUntil', String(now + LOCK_MINUTES * 60000), LOCK_MINUTES * 60);
    cache.remove('fails');
    return 'Too many wrong PINs. Locked for ' + LOCK_MINUTES + ' minutes.';
  }
  cache.put('fails', String(fails), 3600);
  const left = MAX_FAILS - fails;
  return 'Wrong PIN. ' + left + (left === 1 ? ' try' : ' tries') + ' left.';
}

/* ---------------- cache (fast reads) ---------------- */

const CACHE_SECS = 30;

function cachedBootJson_() {
  const cache = CacheService.getScriptCache();
  const meta = cache.get('boot_n');
  if (meta) {
    const keys = [];
    for (let i = 0; i < Number(meta); i++) keys.push('boot_' + i);
    const parts = cache.getAll(keys);
    if (keys.every(function (k) { return parts[k] !== undefined && parts[k] !== null; })) {
      return keys.map(function (k) { return parts[k]; }).join('');
    }
  }
  const txt = JSON.stringify(bootstrap_());
  try {
    const size = 90000; // CacheService ki ek key me ~100KB tak
    const map = {};
    let n = 0;
    for (let i = 0; i < txt.length; i += size) { map['boot_' + n] = txt.slice(i, i + size); n++; }
    if (n <= 50) { map.boot_n = String(n); cache.putAll(map, CACHE_SECS); }
  } catch (e) { /* cache optional */ }
  return txt;
}

function clearBootCache_() {
  try { CacheService.getScriptCache().remove('boot_n'); } catch (e) { /* ignore */ }
}

// Time trigger isse har 10 minute chalata hai taaki script "warm" rahe
function keepWarm() {
  SpreadsheetApp.getActiveSpreadsheet().getName();
  clearBootCache_();
  cachedBootJson_();
}

// Editor me ek baar Run karo
function installKeepWarm() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'keepWarm') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('keepWarm').timeBased().everyMinutes(10).create();
}

/* ---------------- read ---------------- */

function bootstrap_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    sheetUrl: ss.getUrl(),
    serverToday: fmtDate_(new Date()),
    lists: readLists_(ss),
    leads: readLeads_(ss),
    platforms: readTable_(ss.getSheetByName('Platforms'), PLAT_COLS, ['week']),
    daily: readTable_(ss.getSheetByName('Daily Log'), DAILY_COLS, ['date']),
    settings: readSettings_(ss)
  };
}

function readLeads_(ss) {
  const sh = ss.getSheetByName('Leads');
  const last = lastDataRow_(sh, 2); // column B = Business name
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, LEAD_COLS.length).getValues();
  const out = [];
  vals.forEach(function (row, i) {
    if (row[1] === '' || row[1] === null) return;
    const o = { _row: i + 2 };
    LEAD_COLS.forEach(function (k, c) { o[k] = outVal_(row[c], k === 'updatedAt'); });
    out.push(o);
  });
  return out;
}

function readLeadById_(id) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const last = lastDataRow_(sh, 2);
  if (last < 2) return null;
  const ids = sh.getRange(2, 23, last - 1, 1).getValues().map(function (r) { return String(r[0]); });
  const idx = ids.indexOf(String(id));
  if (idx === -1) return null;
  const row = sh.getRange(idx + 2, 1, 1, LEAD_COLS.length).getValues()[0];
  const o = { _row: idx + 2 };
  LEAD_COLS.forEach(function (k, c) { o[k] = outVal_(row[c], k === 'updatedAt'); });
  return o;
}

function readTable_(sh, cols, keyCols) {
  const last = lastDataRow_(sh, 1);
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, cols.length).getValues();
  const out = [];
  vals.forEach(function (row, i) {
    if (row[0] === '' || row[0] === null) return;
    const o = { _row: i + 2 };
    cols.forEach(function (k, c) { o[k] = outVal_(row[c], false); });
    out.push(o);
  });
  return out;
}

function readLists_(ss) {
  const sh = ss.getSheetByName('Lists');
  const vals = sh.getRange(2, 1, 39, 7).getValues();
  const keys = ['types', 'sources', 'products', 'callStatuses', 'interests', 'stages', 'lostReasons'];
  const lists = {};
  keys.forEach(function (k, c) {
    lists[k] = vals.map(function (r) { return String(r[c]).trim(); }).filter(function (v) { return v; });
  });
  lists.dialTarget = Number(sh.getRange('I2').getValue()) || 0;
  lists.states = sh.getRange('K2:K45').getValues().map(function (r) { return String(r[0]).trim(); }).filter(function (v) { return v; });
  return lists;
}

function readSettings_(ss) {
  const sh = ss.getSheetByName('Settings');
  if (!sh) return {};
  try { return JSON.parse(String(sh.getRange('B2').getValue() || '{}').replace(/^'/, '')); } catch (e) { return {}; }
}

/* ---------------- write ---------------- */

function saveLead_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  if (!d.business || !String(d.business).trim()) throw new Error('Business name is required');
  const last = lastDataRow_(sh, 2);
  const ids = last >= 2 ? sh.getRange(2, 23, last - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];

  let rowNum = -1;
  let current = null;
  if (d._create && d.id && ids.indexOf(String(d.id)) > -1) d.id = ''; // ID pehle se hai: naya do
  delete d._create;
  if (d.id) {
    const idx = ids.indexOf(String(d.id));
    if (idx > -1) {
      rowNum = idx + 2;
      current = sh.getRange(rowNum, 1, 1, LEAD_COLS.length).getValues()[0];
    }
  }
  if (rowNum === -1) {
    // Naya lead
    let max = 0;
    ids.forEach(function (id) {
      const m = /^L(\d+)$/.exec(id);
      if (m) max = Math.max(max, Number(m[1]));
    });
    if (!d.id) d.id = 'L' + ('000' + (max + 1)).slice(-4);
    if (!d.date) d.date = fmtDate_(new Date());
    rowNum = last + 1;
    if (rowNum > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
    current = new Array(LEAD_COLS.length).fill('');
  }

  // Merge: sirf jo fields aaye hain wahi badlo
  const row = current.slice();
  LEAD_COLS.forEach(function (k, c) {
    if (LEAD_READONLY.indexOf(k) > -1) return;
    if (Object.prototype.hasOwnProperty.call(d, k)) row[c] = inVal_(d[k], k);
  });
  row[LEAD_COLS.indexOf('updatedAt')] = new Date();

  // R (Follow-up status) ko chhod ke likho: A..Q aur S..X
  const rIdx = LEAD_COLS.indexOf('fuStatus');
  sh.getRange(rowNum, 1, 1, rIdx).setValues([row.slice(0, rIdx)]);
  sh.getRange(rowNum, rIdx + 2, 1, LEAD_COLS.length - rIdx - 1).setValues([row.slice(rIdx + 1)]);
  return d.id;
}

function deleteLead_(id) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const last = lastDataRow_(sh, 2);
  if (last < 2) throw new Error('Lead not found');
  const ids = sh.getRange(2, 23, last - 1, 1).getValues().map(function (r) { return String(r[0]); });
  const idx = ids.indexOf(String(id));
  if (idx === -1) throw new Error('Lead not found');
  sh.deleteRow(idx + 2);
}

function savePlatform_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Platforms');
  if (!d.week || !d.platform) throw new Error('Week and platform are required');
  const last = lastDataRow_(sh, 1);
  let rowNum = last + 1;
  if (last >= 2) {
    const keys = sh.getRange(2, 1, last - 1, 2).getValues();
    for (let i = 0; i < keys.length; i++) {
      if (fmtDate_(keys[i][0]) === d.week && String(keys[i][1]) === d.platform) { rowNum = i + 2; break; }
    }
  }
  if (d._delete) {
    if (rowNum <= last) sh.deleteRow(rowNum);
    return;
  }
  const row = PLAT_COLS.slice(0, PLAT_WRITE).map(function (k) {
    return k === 'week' ? toDate_(d.week) : (k === 'platform' ? safeText_(d.platform) : toNum_(d[k]));
  });
  sh.getRange(rowNum, 1, 1, PLAT_WRITE).setValues([row]);
}

function saveDaily_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily Log');
  if (!d.date) throw new Error('Date is required');
  const last = lastDataRow_(sh, 1);
  let rowNum = last + 1;
  if (last >= 2) {
    const dates = sh.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < dates.length; i++) {
      if (fmtDate_(dates[i][0]) === d.date) { rowNum = i + 2; break; }
    }
  }
  if (d._delete) {
    if (rowNum <= last) sh.deleteRow(rowNum);
    return;
  }
  const first = ['date', 'dials', 'connected', 'hotWarm', 'catalogs', 'quotes', 'orders', 'orderValue']
    .map(function (k) { return k === 'date' ? toDate_(d.date) : toNum_(d[k]); });
  sh.getRange(rowNum, 1, 1, 8).setValues([first]);
  sh.getRange(rowNum, 11).setValue(d.notes ? safeText_(d.notes) : '');
}

function saveLists_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Lists');
  const keys = ['types', 'sources', 'products', 'callStatuses', 'interests', 'stages', 'lostReasons'];
  const grid = [];
  for (let r = 0; r < 39; r++) {
    grid.push(keys.map(function (k) { return (d[k] && d[k][r]) ? String(d[k][r]) : ''; }));
  }
  sh.getRange(2, 1, 39, 7).setValues(grid);
  if (d.dialTarget !== undefined) sh.getRange('I2').setValue(toNum_(d.dialTarget));
  if (d.states) {
    const st = [];
    for (let r = 0; r < 44; r++) st.push([d.states[r] ? safeText_(d.states[r]) : '']);
    sh.getRange(2, 11, 44, 1).setValues(st);
  }
}

function saveSettings_(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Settings');
  if (!sh) {
    sh = ss.insertSheet('Settings');
    sh.getRange('A1:B2').setValues([['Key', 'Value'], ['appSettings', '{}']]);
  }
  const txt = JSON.stringify(d.settings || {});
  if (txt.length > 45000) throw new Error('Settings are too large');
  sh.getRange('B2').setNumberFormat('@').setValue(txt);
}

// Background / logo / profile photo Google Drive me save, public link wapas
function uploadImage_(d) {
  const m = /^data:(image\/(png|jpeg|webp));base64,(.+)$/.exec(String(d.dataUrl || ''));
  if (!m) throw new Error('Only PNG, JPG or WEBP images are allowed');
  const bytes = Utilities.base64Decode(m[3]);
  if (bytes.length > 4 * 1024 * 1024) throw new Error('Image must be under 4 MB');
  const folders = DriveApp.getFoldersByName('Diya CRM images');
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder('Diya CRM images');
  const kind = String(d.kind || 'image').replace(/[^a-z]/gi, '');
  const file = folder.createFile(Utilities.newBlob(bytes, m[1], kind + '-' + Date.now() + '.' + (m[2] === 'jpeg' ? 'jpg' : m[2])));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + file.getId();
}

/* ---------------- helpers ---------------- */

// Column me last non-empty row (array formulas ki wajah se getLastRow() pe bharosa nahi)
function lastDataRow_(sh, col) {
  const max = sh.getLastRow();
  if (max < 2) return 1;
  const vals = sh.getRange(2, col, max - 1, 1).getValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (vals[i][0] !== '' && vals[i][0] !== null) return i + 2;
  }
  return 1;
}

function inVal_(v, key) {
  if (v === null || v === undefined || v === '') return '';
  if (LEAD_DATES.indexOf(key) > -1) return toDate_(v);
  if (LEAD_NUMBERS.indexOf(key) > -1) return toNum_(v);
  return safeText_(v);
}

// = + - @ se shuru hone wala text formula na ban jaaye
function safeText_(v) {
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function outVal_(v, withTime) {
  if (v instanceof Date) {
    return Utilities.formatDate(v, TZ, withTime ? "yyyy-MM-dd'T'HH:mm" : 'yyyy-MM-dd');
  }
  return v;
}

function toDate_(s) {
  if (s instanceof Date) return s;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s));
  if (!m) return '';
  // Midnight India time, taaki sheet me sahi date aaye
  return Utilities.parseDate(m[0], TZ, 'yyyy-MM-dd');
}

function toNum_(v) {
  if (v === null || v === undefined || v === '') return '';
  const n = Number(String(v).replace(/[^0-9.\-]/g, ''));
  return isNaN(n) ? '' : n;
}

function num_(v) { return typeof v === 'number' ? v : (Number(v) || 0); }

function fmtDate_(v) {
  if (!(v instanceof Date)) return String(v || '');
  return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
