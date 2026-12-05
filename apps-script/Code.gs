/**
 * Diya Seating CRM - Apps Script API
 * Website (GitHub Pages) <-> this script <-> Google Sheet
 *
 * Setup:
 * 1. Sheet kholo > Extensions > Apps Script > ye poora code paste karo.
 * 2. Neeche PIN badal do (website login isi PIN se hoga).
 * 3. Deploy > New deployment > Web app
 *    Execute as: Me | Who has access: Anyone > Deploy > URL copy karo.
 * 4. Code badalne ke baad: Deploy > Manage deployments > Edit > Version: New version > Deploy.
 */

const PIN = '1234'; // <-- apna PIN yahan likho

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

const KPI_KEYS = ['totalLeads', 'called', 'connected', 'connectRate', 'hot', 'warm', 'cold',
  'notInterested', 'won', 'lost', 'conversion', 'revenue', 'aov', 'openQuotes', 'fuToday',
  'fuOverdue', 'adSpend', 'adPerLead', 'dials', 'avgDials', 'dials7', 'monthLeads',
  'monthOrders', 'monthRevenue'];

/* ---------------- entry points ---------------- */

function doGet() {
  return json_({ ok: true, msg: 'Diya CRM API chal raha hai. Website se POST karo.' });
}

function doPost(e) {
  let req;
  try {
    req = JSON.parse(e.postData.contents || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Invalid request' });
  }
  if (String(req.pin) !== String(PIN)) return json_({ ok: false, error: 'PIN galat hai' });

  const action = req.action || 'bootstrap';
  const data = req.data || {};
  const writeActions = ['saveLead', 'deleteLead', 'savePlatform', 'saveDaily', 'saveLists'];
  const lock = LockService.getScriptLock();

  try {
    if (writeActions.indexOf(action) > -1) {
      lock.waitLock(20000);
      let extra = {};
      if (action === 'saveLead') extra.savedId = saveLead_(data);
      else if (action === 'deleteLead') deleteLead_(data.id);
      else if (action === 'savePlatform') savePlatform_(data);
      else if (action === 'saveDaily') saveDaily_(data);
      else if (action === 'saveLists') saveLists_(data);
      SpreadsheetApp.flush();
      lock.releaseLock();
      return json_(Object.assign({ ok: true }, extra, bootstrap_()));
    }
    if (action === 'bootstrap') return json_(Object.assign({ ok: true }, bootstrap_()));
    return json_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    try { lock.releaseLock(); } catch (e2) { /* ignore */ }
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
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
    dashboard: readDashboard_(ss)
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
  return lists;
}

function readDashboard_(ss) {
  const sh = ss.getSheetByName('Dashboard');
  const kv = sh.getRange('B5:B28').getValues();
  const kpis = {};
  KPI_KEYS.forEach(function (k, i) { kpis[k] = num_(kv[i][0]); });

  const src = sh.getRange('D5:L16').getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) {
      return { name: r[0], leads: num_(r[1]), connected: num_(r[2]), hot: num_(r[3]), won: num_(r[4]),
        revenue: num_(r[5]), conversion: num_(r[6]), adSpend: num_(r[7]), cpl: num_(r[8]) };
    });
  const stages = sh.getRange('D21:F27').getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) { return { name: r[0], leads: num_(r[1]), value: num_(r[2]) }; });
  const types = sh.getRange('H21:L32').getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) { return { name: r[0], leads: num_(r[1]), hot: num_(r[2]), won: num_(r[3]), revenue: num_(r[4]) }; });
  const lost = sh.getRange('D31:E38').getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) { return { name: r[0], count: num_(r[1]) }; });
  return { kpis: kpis, sources: src, stages: stages, types: types, lost: lost };
}

/* ---------------- write ---------------- */

function saveLead_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  if (!d.business || !String(d.business).trim()) throw new Error('Business name zaroori hai');
  const last = lastDataRow_(sh, 2);
  const ids = last >= 2 ? sh.getRange(2, 23, last - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];

  let rowNum = -1;
  let current = null;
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
  if (last < 2) throw new Error('Lead nahi mila');
  const ids = sh.getRange(2, 23, last - 1, 1).getValues().map(function (r) { return String(r[0]); });
  const idx = ids.indexOf(String(id));
  if (idx === -1) throw new Error('Lead nahi mila');
  sh.deleteRow(idx + 2);
}

function savePlatform_(d) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Platforms');
  if (!d.week || !d.platform) throw new Error('Week aur platform zaroori hai');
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
  if (!d.date) throw new Error('Date zaroori hai');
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
