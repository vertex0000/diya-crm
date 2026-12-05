/**
 * Diya Seating CRM - Apps Script API (v4)
 * Website (GitHub Pages) <-> this script <-> Google Sheet
 *
 * Setup:
 * 1. Sheet kholo > Extensions > Apps Script > ye poora code paste karo (purana hata ke).
 * 2. Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 *    (Pehli baar: Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.)
 * 3. Pehli baar PIN 1234 hai. Website ke Settings > Security se apna PIN set karo.
 * 4. (Optional, speed ke liye) Function list me "installKeepWarm" chuno > Run, ek baar.
 *
 * v4: columns header ke naam se pehchane jaate hain, isliye Leads tab me naye column
 * jodne se kuch nahi tootega. Header row me formula wale column kabhi likhe nahi jaate.
 */

const DEFAULT_PIN = '1234';
const MAX_FAILS = 5;
const LOCK_MINUTES = 10;
const TZ = 'Asia/Kolkata';
const ACTIVITY_DAYS = 90; // website ko itne din ki activity bhejte hain

// Header text -> website key. Jo header yahan nahi hai wo "col:<header>" key se jaata hai.
const LEAD_HEADERS = {
  'Date added': 'date', 'Business name': 'business', 'Contact person': 'contact', 'Phone': 'phone',
  'City': 'city', 'State': 'state', 'Business type': 'type', 'Product interest': 'product',
  'Approx qty': 'qty', 'Lead source': 'source', 'Call status': 'callStatus', 'Interest level': 'interest',
  'Stage': 'stage', 'Quote value (₹)': 'quote', 'Order value (₹)': 'orderValue', 'Last call date': 'lastCall',
  'Next follow-up': 'nextFollowUp', 'Follow-up status': 'fuStatus', 'Total calls': 'calls',
  'Lost reason': 'lostReason', 'Notes': 'notes', 'Order date': 'orderDate', 'Lead ID': 'id',
  'Updated at': 'updatedAt', 'Segment': 'segment', 'Priority': 'priority', 'Business status': 'bizStatus',
  'Area / Locality': 'area', 'Full address': 'address', 'Alt phone / Landline': 'altPhone',
  'WhatsApp': 'whatsapp', 'Email': 'email', 'Website': 'website', 'Instagram': 'instagram',
  'Facebook / LinkedIn': 'facebook', 'JustDial link': 'justdial', 'IndiaMART link': 'indiamart',
  'Google Maps link': 'maps', 'Rating (reviews)': 'rating', 'Size / seats / staff': 'size',
  'Decision maker': 'decisionMaker', 'Contact channels (of 10)': 'channels',
  'Dedupe key (phone)': 'dedupeKey', 'Opening date': 'openingDate', 'First source': 'firstSource',
  'Last contact': 'lastContact', 'Last platform': 'lastPlatform'
};
const DATE_KEYS = ['date', 'lastCall', 'nextFollowUp', 'orderDate', 'openingDate', 'lastContact'];
const NUMBER_KEYS = ['qty', 'quote', 'orderValue', 'calls'];
const PHONE_KEYS = ['phone', 'altPhone', 'whatsapp'];
const ALWAYS_READONLY = ['fuStatus', 'channels', 'dedupeKey'];

const ACT_HEADERS = {
  'Date': 'date', 'Lead ID': 'leadId', 'Business': 'business', 'Platform': 'platform',
  'Direction': 'direction', 'Info / message': 'info', 'Result': 'result', 'Next action': 'nextAction',
  'Next date': 'nextDate', 'Activity ID': 'id', 'Created at': 'createdAt'
};
const ACT_DATE_KEYS = ['date', 'nextDate'];

const PLAT_COLS = ['week', 'platform', 'posts', 'reach', 'followers', 'dms', 'adSpend', 'leads', 'won', 'revenue', 'cpl', 'roas'];
const PLAT_WRITE = 7;
const DAILY_COLS = ['date', 'dials', 'connected', 'hotWarm', 'catalogs', 'quotes', 'orders', 'orderValue', 'connectRate', 'targetPct', 'notes'];

/* ---------------- entry points ---------------- */

function doGet() {
  return json_({ ok: true, msg: 'Diya CRM API v4 is running. Use the website to connect.' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents || '{}'); } catch (err) { return json_({ ok: false, error: 'Invalid request' }); }

  const auth = checkPin_(req.pin);
  if (auth) return json_({ ok: false, error: auth, auth: true });

  const action = req.action || 'bootstrap';
  const data = req.data || {};
  const writeActions = ['saveLead', 'deleteLead', 'savePlatform', 'saveDaily', 'saveLists', 'saveSettings', 'logActivity', 'deleteActivity'];
  const lock = LockService.getScriptLock();

  try {
    if (action === 'changePin') {
      const np = String(data.newPin || '');
      if (!/^\d{4,8}$/.test(np)) throw new Error('PIN must be 4 to 8 digits');
      PropertiesService.getScriptProperties().setProperty('PIN', np);
      return json_({ ok: true });
    }
    if (action === 'uploadImage') return json_({ ok: true, url: uploadImage_(data) });
    if (action === 'leadActivities') return json_({ ok: true, activities: readActivities_(0, data.id) });

    if (writeActions.indexOf(action) > -1) {
      lock.waitLock(20000);
      const out = { ok: true };
      if (action === 'saveLead') out.savedId = saveLead_(data);
      else if (action === 'deleteLead') deleteLead_(data.id);
      else if (action === 'logActivity') {
        const act = data.activity || {};
        if (!act.leadId) throw new Error('Activity needs a Lead ID');
        if (!act.platform) throw new Error('Pick a platform');
        if (data.lead && data.lead.id) out.savedId = saveLead_(data.lead);
        out.activity = appendActivity_(act);
      }
      else if (action === 'deleteActivity') deleteActivity_(data.id);
      else if (action === 'savePlatform') savePlatform_(data);
      else if (action === 'saveDaily') saveDaily_(data);
      else if (action === 'saveLists') saveLists_(data);
      else if (action === 'saveSettings') saveSettings_(data);
      SpreadsheetApp.flush();
      clearBootCache_();
      lock.releaseLock();
      if (req.light) {
        if (out.savedId) out.lead = readLeadById_(out.savedId);
        if (action === 'saveSettings') out.settings = readSettings_(SpreadsheetApp.getActiveSpreadsheet());
        out.serverToday = fmtDate_(new Date());
        return json_(out);
      }
      return json_(Object.assign(out, bootstrap_()));
    }
    if (action === 'bootstrap') {
      return ContentService.createTextOutput('{"ok":true,' + cachedBootJson_().slice(1)).setMimeType(ContentService.MimeType.JSON);
    }
    return json_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    try { lock.releaseLock(); } catch (e2) { /* ignore */ }
    const msg = String(err && err.message ? err.message : err);
    if (msg.indexOf('CONFLICT:') === 0) return json_({ ok: false, conflict: true, error: msg.slice(9) });
    return json_({ ok: false, error: msg });
  }
}

// Sheet me haath se edit karne pe "Updated at" apne aap set ho (website conflict check ke liye)
function onEdit(e) {
  clearBootCache_(); // website ko agli sync pe naya data mile
  try {
    const sh = e.range.getSheet();
    if (sh.getName() !== 'Leads' || e.range.getRow() < 2) return;
    const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    const col = headers.indexOf('Updated at') + 1;
    if (!col) return;
    if (e.range.getColumn() <= col && e.range.getLastColumn() >= col && e.range.getNumColumns() === 1) return;
    const n = e.range.getNumRows();
    const stamp = [];
    for (let i = 0; i < n; i++) stamp.push([new Date()]);
    sh.getRange(e.range.getRow(), col, n, 1).setValues(stamp);
  } catch (err) { /* ignore */ }
}

/* ---------------- PIN + lockout ---------------- */

function currentPin_() {
  return PropertiesService.getScriptProperties().getProperty('PIN') || DEFAULT_PIN;
}
function checkPin_(pin) {
  const cache = CacheService.getScriptCache();
  const lockedUntil = Number(cache.get('lockUntil') || 0);
  const now = Date.now();
  if (lockedUntil > now) return 'Too many wrong PINs. Try again in ' + Math.ceil((lockedUntil - now) / 60000) + ' min.';
  if (String(pin) === String(currentPin_())) { cache.remove('fails'); return ''; }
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

/* ---------------- cache ---------------- */

const CACHE_SECS = 30;
function cachedBootJson_() {
  const cache = CacheService.getScriptCache();
  const meta = cache.get('boot_n');
  if (meta) {
    const keys = [];
    for (let i = 0; i < Number(meta); i++) keys.push('boot_' + i);
    const parts = cache.getAll(keys);
    if (keys.every(function (k) { return parts[k] !== undefined && parts[k] !== null; })) return keys.map(function (k) { return parts[k]; }).join('');
  }
  const txt = JSON.stringify(bootstrap_());
  try {
    const size = 90000, map = {};
    let n = 0;
    for (let i = 0; i < txt.length; i += size) { map['boot_' + n] = txt.slice(i, i + size); n++; }
    if (n <= 50) { map.boot_n = String(n); cache.putAll(map, CACHE_SECS); }
  } catch (e) { /* cache optional */ }
  return txt;
}
function clearBootCache_() { try { CacheService.getScriptCache().remove('boot_n'); } catch (e) { /* ignore */ } }
function keepWarm() { SpreadsheetApp.getActiveSpreadsheet().getName(); clearBootCache_(); cachedBootJson_(); }
function installKeepWarm() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'keepWarm') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('keepWarm').timeBased().everyMinutes(10).create();
}

/* ---------------- schema (header based) ---------------- */

function schema_(sh, map, alwaysRO) {
  const lastCol = sh.getLastColumn();
  const hr = sh.getRange(1, 1, 1, lastCol);
  const headers = hr.getValues()[0];
  const formulas = hr.getFormulas()[0];
  const cols = headers.map(function (h, i) {
    h = String(h).trim();
    const key = map[h] || (h ? 'col:' + h : '');
    return { key: key, label: h, index: i, readonly: !key || formulas[i] !== '' || (alwaysRO || []).indexOf(key) > -1 };
  });
  const byKey = {};
  cols.forEach(function (c) { if (c.key) byKey[c.key] = c; });
  return { cols: cols, byKey: byKey, width: lastCol };
}

/* ---------------- read ---------------- */

function bootstrap_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sch = schema_(ss.getSheetByName('Leads'), LEAD_HEADERS, ALWAYS_READONLY);
  return {
    sheetUrl: ss.getUrl(),
    serverToday: fmtDate_(new Date()),
    leadFields: sch.cols.filter(function (c) { return c.key; }).map(function (c) { return { key: c.key, label: c.label, readonly: c.readonly }; }),
    lists: readLists_(ss),
    leads: readLeads_(ss, sch),
    activities: readActivities_(ACTIVITY_DAYS),
    platforms: readTable_(ss.getSheetByName('Platforms'), PLAT_COLS),
    daily: readTable_(ss.getSheetByName('Daily Log'), DAILY_COLS),
    settings: readSettings_(ss)
  };
}

function rowToLead_(row, sch, rowNum) {
  const o = { _row: rowNum };
  sch.cols.forEach(function (c) { if (c.key) o[c.key] = outVal_(row[c.index], c.key === 'updatedAt'); });
  return o;
}

function readLeads_(ss, sch) {
  const sh = ss.getSheetByName('Leads');
  sch = sch || schema_(sh, LEAD_HEADERS, ALWAYS_READONLY);
  const bCol = sch.byKey.business.index + 1;
  const last = lastDataRow_(sh, bCol);
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, sch.width).getValues();
  const out = [];
  vals.forEach(function (row, i) {
    if (row[bCol - 1] === '' || row[bCol - 1] === null) return;
    out.push(rowToLead_(row, sch, i + 2));
  });
  return out;
}

function findLeadRow_(sh, sch, id) {
  const idCol = sch.byKey.id.index + 1;
  const last = Math.max(lastDataRow_(sh, idCol), lastDataRow_(sh, sch.byKey.business.index + 1));
  if (last < 2) return { row: -1, ids: [], last: last };
  const ids = sh.getRange(2, idCol, last - 1, 1).getValues().map(function (r) { return String(r[0]); });
  const idx = ids.indexOf(String(id));
  return { row: idx === -1 ? -1 : idx + 2, ids: ids, last: last };
}

function readLeadById_(id) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const sch = schema_(sh, LEAD_HEADERS, ALWAYS_READONLY);
  const f = findLeadRow_(sh, sch, id);
  if (f.row === -1) return null;
  return rowToLead_(sh.getRange(f.row, 1, 1, sch.width).getValues()[0], sch, f.row);
}

function activitySheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Activity Log');
  if (!sh) {
    sh = ss.insertSheet('Activity Log');
    sh.getRange(1, 1, 1, 11).setValues([['Date', 'Lead ID', 'Business', 'Platform', 'Direction', 'Info / message', 'Result', 'Next action', 'Next date', 'Activity ID', 'Created at']]);
  }
  return sh;
}

// days > 0: sirf pichhle itne din. leadId diya to sirf us lead ki saari activity.
function readActivities_(days, leadId) {
  const sh = activitySheet_();
  const sch = schema_(sh, ACT_HEADERS, []);
  const lcol = sch.byKey.leadId.index + 1;
  const last = lastDataRow_(sh, lcol);
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, sch.width).getValues();
  const since = days ? fmtDate_(new Date(Date.now() - days * 86400000)) : '';
  const out = [];
  vals.forEach(function (row, i) {
    const o = { _row: i + 2 };
    sch.cols.forEach(function (c) { if (c.key) o[c.key] = outVal_(row[c.index], c.key === 'createdAt'); });
    if (!o.leadId) return;
    if (leadId && String(o.leadId) !== String(leadId)) return;
    if (since && String(o.date) < since) return;
    out.push(o);
  });
  return out;
}

function readTable_(sh, cols) {
  if (!sh) return [];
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
  const vals = sh.getRange(2, 1, 44, 14).getValues();
  const col = function (c) { return vals.map(function (r) { return String(r[c]).trim(); }).filter(function (v) { return v; }); };
  return {
    types: col(0), sources: col(1), products: col(2), callStatuses: col(3), interests: col(4), stages: col(5), lostReasons: col(6),
    dialTarget: Number(sh.getRange('I2').getValue()) || 0,
    states: col(10), platforms: col(12), outcomes: col(13)
  };
}

function readSettings_(ss) {
  const sh = ss.getSheetByName('Settings');
  if (!sh) return {};
  try { return JSON.parse(String(sh.getRange('B2').getValue() || '{}').replace(/^'/, '')); } catch (e) { return {}; }
}

/* ---------------- write: leads ---------------- */

// Sirf writable columns likho, formula columns (jaise Follow-up status) ko chhod ke
function writeRow_(sh, rowNum, sch, row) {
  let start = -1;
  for (let i = 0; i <= sch.cols.length; i++) {
    const ok = i < sch.cols.length && !sch.cols[i].readonly;
    if (ok && start === -1) start = i;
    if (!ok && start !== -1) {
      sh.getRange(rowNum, start + 1, 1, i - start).setValues([row.slice(start, i)]);
      start = -1;
    }
  }
}

function saveLead_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const sch = schema_(sh, LEAD_HEADERS, ALWAYS_READONLY);
  const f = findLeadRow_(sh, sch, d.id || '__none__');
  const isNew = f.row === -1 || (d._create && d.id);
  if ((isNew || 'business' in d) && (!d.business || !String(d.business).trim())) throw new Error('Business name is required');

  if (d._create && d.id && f.row !== -1) { d.id = ''; f.row = -1; } // ID pehle se hai: naya do
  delete d._create;

  let rowNum = f.row;
  let current;
  if (rowNum !== -1) {
    current = sh.getRange(rowNum, 1, 1, sch.width).getValues()[0];
    // Conflict: kisi ne (sheet ya doosre phone se) beech me badla hai
    if (d._base !== undefined && sch.byKey.updatedAt) {
      const cur = outVal_(current[sch.byKey.updatedAt.index], true);
      if (cur && d._base && String(cur) > String(d._base)) {
        throw new Error('CONFLICT:This lead was changed somewhere else (' + String(cur).replace('T', ' ') + '). Refresh and try again.');
      }
    }
  } else {
    let max = 0;
    f.ids.forEach(function (id) { const m = /^L(\d+)$/.exec(id); if (m) max = Math.max(max, Number(m[1])); });
    if (!d.id) d.id = 'L' + ('000' + (max + 1)).slice(-4);
    if (!d.date) d.date = fmtDate_(new Date());
    rowNum = lastDataRow_(sh, sch.byKey.business.index + 1) + 1;
    if (rowNum > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
    current = new Array(sch.width).fill('');
  }
  delete d._base;

  const row = current.slice();
  sch.cols.forEach(function (c) {
    if (c.readonly || !c.key) return;
    if (Object.prototype.hasOwnProperty.call(d, c.key)) row[c.index] = inVal_(d[c.key], c.key);
  });
  if (sch.byKey.updatedAt) row[sch.byKey.updatedAt.index] = new Date();
  writeRow_(sh, rowNum, sch, row);
  return d.id;
}

function deleteLead_(id) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const sch = schema_(sh, LEAD_HEADERS, ALWAYS_READONLY);
  const f = findLeadRow_(sh, sch, id);
  if (f.row === -1) throw new Error('Lead not found');
  sh.deleteRow(f.row);
}

/* ---------------- write: activities ---------------- */

function appendActivity_(a) {
  if (!a.leadId) throw new Error('Activity needs a Lead ID');
  if (!a.platform) throw new Error('Pick a platform');
  const sh = activitySheet_();
  const sch = schema_(sh, ACT_HEADERS, ['business']);
  if (!a.id) a.id = 'A' + Date.now().toString(36).toUpperCase();
  if (!a.date) a.date = fmtDate_(new Date());
  const rowNum = lastDataRow_(sh, sch.byKey.leadId.index + 1) + 1;
  if (rowNum > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 500);
  const row = new Array(sch.width).fill('');
  sch.cols.forEach(function (c) {
    if (c.readonly || !c.key) return;
    if (c.key === 'createdAt') { row[c.index] = new Date(); return; }
    if (a[c.key] === undefined || a[c.key] === null || a[c.key] === '') return;
    row[c.index] = ACT_DATE_KEYS.indexOf(c.key) > -1 ? toDate_(a[c.key]) : safeText_(a[c.key]);
  });
  writeRow_(sh, rowNum, sch, row);
  const o = { _row: rowNum };
  sch.cols.forEach(function (c) { if (c.key) o[c.key] = outVal_(row[c.index], c.key === 'createdAt'); });
  o.date = fmtDate_(toDate_(a.date)); o.id = a.id;
  return o;
}

function deleteActivity_(id) {
  const sh = activitySheet_();
  const sch = schema_(sh, ACT_HEADERS, []);
  const col = sch.byKey.id.index + 1;
  const last = lastDataRow_(sh, sch.byKey.leadId.index + 1);
  if (last < 2) return;
  const ids = sh.getRange(2, col, last - 1, 1).getValues().map(function (r) { return String(r[0]); });
  const idx = ids.indexOf(String(id));
  if (idx > -1) sh.deleteRow(idx + 2);
}

/* ---------------- write: other tabs ---------------- */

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
  if (d._delete) { if (rowNum <= last) sh.deleteRow(rowNum); return; }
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
    for (let i = 0; i < dates.length; i++) { if (fmtDate_(dates[i][0]) === d.date) { rowNum = i + 2; break; } }
  }
  if (d._delete) { if (rowNum <= last) sh.deleteRow(rowNum); return; }
  const first = ['date', 'dials', 'connected', 'hotWarm', 'catalogs', 'quotes', 'orders', 'orderValue']
    .map(function (k) { return k === 'date' ? toDate_(d.date) : toNum_(d[k]); });
  sh.getRange(rowNum, 1, 1, 8).setValues([first]);
  sh.getRange(rowNum, 11).setValue(d.notes ? safeText_(d.notes) : '');
}

function saveLists_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Lists');
  const put = function (key, col) {
    if (!d[key]) return;
    const vals = [];
    for (let r = 0; r < 44; r++) vals.push([d[key][r] ? safeText_(d[key][r]) : '']);
    sh.getRange(2, col, 44, 1).setValues(vals);
  };
  put('types', 1); put('sources', 2); put('products', 3); put('callStatuses', 4); put('interests', 5); put('stages', 6); put('lostReasons', 7);
  put('states', 11); put('platforms', 13); put('outcomes', 14);
  if (d.dialTarget !== undefined) sh.getRange('I2').setValue(toNum_(d.dialTarget));
}

function saveSettings_(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Settings');
  if (!sh) { sh = ss.insertSheet('Settings'); sh.getRange('A1:B2').setValues([['Key', 'Value'], ['appSettings', '{}']]); }
  const txt = JSON.stringify(d.settings || {});
  if (txt.length > 45000) throw new Error('Settings are too large');
  sh.getRange('B2').setNumberFormat('@').setValue(txt);
}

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
  for (let i = vals.length - 1; i >= 0; i--) { if (vals[i][0] !== '' && vals[i][0] !== null) return i + 2; }
  return 1;
}

function inVal_(v, key) {
  if (v === null || v === undefined || v === '') return '';
  if (DATE_KEYS.indexOf(key) > -1) return toDate_(v);
  if (NUMBER_KEYS.indexOf(key) > -1) return toNum_(v);
  if (PHONE_KEYS.indexOf(key) > -1) return "'" + String(v).replace(/^'+/, '');
  return safeText_(v);
}
function safeText_(v) { const s = String(v); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function outVal_(v, withTime) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, withTime ? "yyyy-MM-dd'T'HH:mm" : 'yyyy-MM-dd');
  return v;
}
function toDate_(s) {
  if (s instanceof Date) return s;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s));
  if (!m) return '';
  return Utilities.parseDate(m[0], TZ, 'yyyy-MM-dd');
}
function toNum_(v) {
  if (v === null || v === undefined || v === '') return '';
  const n = Number(String(v).replace(/[^0-9.\-]/g, ''));
  return isNaN(n) ? '' : n;
}
function fmtDate_(v) { if (!(v instanceof Date)) return String(v || ''); return Utilities.formatDate(v, TZ, 'yyyy-MM-dd'); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
