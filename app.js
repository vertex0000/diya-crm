/* Diya CRM: website <-> Apps Script <-> Google Sheet */
(function () {
  'use strict';

  /* ---------------- icons ---------------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
    check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    rupee: '<path d="M7 4h11M7 9h11M7 4c6 0 7.5 2.5 7.5 5S12 14 7 14l8 7"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    fire: '<path d="M12 21c4 0 7-2.6 7-6.5 0-3.5-2.5-5.5-3.5-8.5-1.5 2-2.5 3-4 3 0-2.5-1-5-3.5-6C8.5 6.5 5 9 5 14.5 5 18.4 8 21 12 21z"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    megaphone: '<path d="M3 10v4l11 5V5z"/><path d="M14 9a3 3 0 0 1 0 6M6 15l1.5 5h3L9 16"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
  };
  function ico(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || '') + '</svg>';
  }
  function paintIcons(root) {
    (root || document).querySelectorAll('i[data-i]').forEach(function (el) {
      if (!el.firstChild) el.innerHTML = ico(el.getAttribute('data-i'));
    });
  }
  const I = function (n) { return '<i data-i="' + n + '">' + ico(n) + '</i>'; };

  /* ---------------- state ---------------- */
  const store = {
    get: function (k, d) { try { const v = localStorage.getItem('diya_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('diya_' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    del: function (k) { try { localStorage.removeItem('diya_' + k); } catch (e) { /* ignore */ } }
  };
  const S = {
    api: store.get('api', ''),
    pin: store.get('pin', ''),
    data: null,
    filter: 'all',
    search: '',
    lastSync: 0,
    charts: [],
    busy: false
  };
  const isDemo = function () { return S.api === 'demo'; };

  const NAV = [
    ['dashboard', 'Dashboard', 'home'],
    ['leads', 'Leads', 'users'],
    ['followups', 'Follow-ups', 'bell'],
    ['platforms', 'Platforms', 'megaphone'],
    ['daily', 'Daily Log', 'calendar'],
    ['settings', 'Settings', 'gear']
  ];

  /* ---------------- helpers ---------------- */
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const esc = function (v) {
    return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  const num = function (v) { return Number(v) || 0; };
  const inr = function (v) { return '₹' + Math.round(num(v)).toLocaleString('en-IN'); };
  function inrShort(v) {
    v = num(v);
    if (v >= 1e7) return '₹' + trim(v / 1e7) + 'Cr';
    if (v >= 1e5) return '₹' + trim(v / 1e5) + 'L';
    if (v >= 1e3) return '₹' + trim(v / 1e3) + 'K';
    return '₹' + Math.round(v);
  }
  function trim(x) { return (Math.round(x * 10) / 10).toString(); }
  const pct = function (v) { return (num(v) * 100).toFixed(1) + '%'; };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtD(s) {
    if (!s) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
    return m ? m[3] + ' ' + MON[+m[2] - 1] : s;
  }
  function today() { return (S.data && S.data.serverToday) || localISO(new Date()); }
  function localISO(d) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  function addDays(s, n) { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return localISO(d); }
  function monday(s) { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return localISO(d); }
  const cls = function (s) { return String(s || '').replace(/\s+/g, ''); };
  function waLink(phone) {
    let d = String(phone || '').replace(/\D/g, '');
    if (d.length === 10) d = '91' + d;
    return d ? 'https://wa.me/' + d : '';
  }
  function telLink(phone) { const d = String(phone || '').replace(/[^\d+]/g, ''); return d ? 'tel:' + d : ''; }

  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.className = 'toast'; }, 2600);
  }
  function progress(on) {
    const p = $('#progress');
    if (on) { p.className = 'progress'; void p.offsetWidth; p.className = 'progress on'; }
    else { p.className = 'progress done'; }
  }

  /* ---------------- API ---------------- */
  function api(action, data) {
    if (isDemo()) return window.DemoAPI(action, data);
    return fetch(S.api, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ pin: S.pin, action: action, data: data || {} })
    }).then(function (r) {
      if (!r.ok) throw new Error('Server error ' + r.status);
      return r.json();
    }).then(function (res) {
      if (!res.ok) throw new Error(res.error || 'Kuch galat hua');
      return res;
    });
  }

  function applyData(res) {
    S.data = res;
    S.lastSync = Date.now();
    if (!isDemo()) store.set('cache', res);
  }

  function sync(silent) {
    if (S.busy) return Promise.resolve();
    S.busy = true;
    const btn = $('#syncBtn');
    btn.classList.add('spin');
    if (!silent) progress(true);
    return api('bootstrap').then(function (res) {
      applyData(res);
      render();
    }).catch(function (e) {
      toast('Sync nahi hua: ' + e.message, true);
      if (/PIN/.test(e.message)) logout();
    }).finally(function () {
      S.busy = false;
      btn.classList.remove('spin');
      progress(false);
    });
  }

  function write(action, data, okMsg) {
    progress(true);
    return api(action, data).then(function (res) {
      applyData(res);
      render();
      toast(okMsg || 'Sheet me save ho gaya');
      return res;
    }).catch(function (e) {
      toast('Save nahi hua: ' + e.message, true);
      throw e;
    }).finally(function () { progress(false); });
  }

  /* ---------------- shell ---------------- */
  function buildNav() {
    $('#topnav').innerHTML = NAV.map(function (n) { return '<a href="#' + n[0] + '" data-v="' + n[0] + '">' + n[1] + '</a>'; }).join('');
    $('#bottomnav').innerHTML = NAV.map(function (n) {
      return '<a href="#' + n[0] + '" data-v="' + n[0] + '">' + I(n[2]) + '<span>' + n[1].replace('Daily Log', 'Daily') + '</span></a>';
    }).join('');
  }
  function currentView() {
    const h = location.hash.replace('#', '');
    return NAV.some(function (n) { return n[0] === h; }) ? h : 'dashboard';
  }

  function showLogin() {
    $('#app').classList.add('hidden');
    $('#login').classList.remove('hidden');
    $('#apiUrl').value = S.api && S.api !== 'demo' ? S.api : '';
    paintIcons($('#login'));
  }
  function showApp() {
    $('#login').classList.add('hidden');
    $('#app').classList.remove('hidden');
    $('#demoBar').classList.toggle('hidden', !isDemo());
    buildNav();
    paintIcons(document);
  }
  function logout() {
    S.api = ''; S.pin = ''; S.data = null;
    store.del('api'); store.del('pin'); store.del('cache');
    showLogin();
  }

  function render() {
    const v = currentView();
    document.querySelectorAll('#topnav a, #bottomnav a').forEach(function (a) { a.classList.toggle('on', a.dataset.v === v); });
    S.charts.forEach(function (c) { c.destroy(); });
    S.charts = [];
    const el = $('#view');
    if (!S.data) {
      el.innerHTML = '<div class="empty">Sheet se data aa raha hai...</div>';
      return;
    }
    const views = { dashboard: viewDashboard, leads: viewLeads, followups: viewFollowups, platforms: viewPlatforms, daily: viewDaily, settings: viewSettings };
    el.innerHTML = views[v]();
    paintIcons(el);
    if (v === 'dashboard') drawCharts();
    if (v === 'leads') { const s = $('#leadSearch'); if (s && S._focusSearch) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } }
  }

  /* ---------------- dashboard ---------------- */
  function viewDashboard() {
    const d = S.data.dashboard, k = d.kpis;
    const fuN = num(k.fuToday) + num(k.fuOverdue);
    const dt = new Date(today() + 'T00:00:00');
    const dayStr = dt.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    const hot = leadsList().filter(function (l) { return l.interest === 'Hot' && l.stage !== 'Won' && l.stage !== 'Lost'; }).length;

    const kpis = [
      ['target', 'Connect rate', pct(k.connectRate), num(k.connected) + ' / ' + num(k.called) + ' called'],
      ['trend', 'Conversion', pct(k.conversion), 'Won / total leads'],
      ['rupee', 'Avg order value', inrShort(k.aov), 'Per won order'],
      ['file', 'Open quotes', inrShort(k.openQuotes), 'Quotation + negotiation'],
      ['users', 'Leads this month', num(k.monthLeads), 'Naye leads'],
      ['check', 'Orders this month', num(k.monthOrders), inrShort(k.monthRevenue) + ' revenue'],
      ['phone', 'Dials (7 days)', num(k.dials7), 'Avg ' + Math.round(num(k.avgDials)) + ' / din'],
      ['megaphone', 'Ad spend / lead', inrShort(k.adPerLead), inrShort(k.adSpend) + ' total spend']
    ];

    return '' +
      '<section class="hero">' +
        '<span class="pill">Diya Seating · Sales CRM</span>' +
        '<h1>Sales <span class="accent">Dashboard</span><br>jo sheet se live hai</h1>' +
        '<p class="muted">' + esc(dayStr) + '. Yahan jo badloge wo Google Sheet me apne aap save hoga.</p>' +
        '<div class="hero-actions">' +
          '<button class="btn primary" data-act="new-lead">' + I('plus') + ' New lead</button>' +
          '<a class="btn ghost" href="#followups">' + I('bell') + ' Follow-ups (' + fuN + ')</a>' +
        '</div>' +
      '</section>' +

      '<section class="stats">' +
        stat(num(k.totalLeads), '', 'Total leads') +
        stat(hot, '', 'Open hot leads', true) +
        stat(num(k.won), '', 'Orders won') +
        stat(inrShort(k.revenue), '', 'Revenue (won)') +
      '</section>' +

      '<section class="alerts">' +
        '<a class="alert red" href="#followups"><div class="num">' + num(k.fuOverdue) + '</div><div><div class="t">Overdue follow-ups</div><div class="s">Date nikal gayi, pehle inhe call karo</div></div></a>' +
        '<a class="alert amber" href="#followups"><div class="num">' + num(k.fuToday) + '</div><div><div class="t">Aaj ke follow-ups</div><div class="s">Aaj call karna hai</div></div></a>' +
        '<a class="alert green" href="#daily"><div class="num">' + todayDials() + '</div><div><div class="t">Aaj ke dials</div><div class="s">Target ' + num(S.data.lists.dialTarget) + ' · Daily Log me bharo</div></div></a>' +
      '</section>' +

      '<section>' +
        '<div class="sec-head"><span class="pill">Pipeline</span><h2>Sales <span class="accent">pipeline</span></h2><p class="muted">Har stage pe kitne leads hain. Number pe tap karke wo leads dekho.</p></div>' +
        '<div class="pipeline-wrap">' + pipelineSVG(d.stages) + '</div>' +
        '<p class="pipe-note"><span class="mob-only">Side me swipe karo · </span>Lost: ' + num(k.lost) + ' · Not interested: ' + num(k.notInterested) + '</p>' +
      '</section>' +

      '<section>' +
        '<div class="sec-head"><span class="pill">Numbers</span><h2>Key <span class="accent">numbers</span></h2></div>' +
        '<div class="grid g4">' + kpis.map(function (x) {
          return '<div class="card kpi"><div class="ico">' + I(x[0]) + '</div><div class="k">' + x[1] + '</div><div class="v">' + x[2] + '</div><div class="k">' + esc(x[3]) + '</div></div>';
        }).join('') + '</div>' +
      '</section>' +

      '<section class="grid g2">' +
        '<div class="card"><div class="card-title"><h3>Source-wise leads aur orders</h3></div><div class="chart-box"><canvas id="chSource"></canvas></div></div>' +
        '<div class="card"><div class="card-title"><h3>Interest level</h3></div><div class="chart-box"><canvas id="chInterest"></canvas></div></div>' +
      '</section>' +

      '<section>' +
        '<div class="sec-head"><span class="pill">Platforms</span><h2>Kaunsa source <span class="accent">kaam kar raha hai</span></h2></div>' +
        sourceTable(d.sources) +
      '</section>' +

      '<section class="grid g2">' +
        '<div class="card"><div class="card-title"><h3>Business type</h3><span class="muted" style="font-size:13px">Leads · Won</span></div>' + barList(d.types.filter(function (t) { return t.leads; }), 'leads', function (t) { return t.leads + ' · ' + t.won + ' won'; }) + '</div>' +
        '<div class="card"><div class="card-title"><h3>Lost reasons</h3></div>' + barList(d.lost.filter(function (t) { return t.count; }), 'count', function (t) { return t.count; }) + '</div>' +
      '</section>' +
      '<p class="foot-note">Last sync: ' + new Date(S.lastSync || Date.now()).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + '</p>';
  }

  function stat(n, suffix, label, hl) {
    return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="n">' + esc(n) + (suffix ? '<small>' + suffix + '</small>' : '') + '</div><div class="l">' + label + '</div></div>';
  }
  function todayDials() {
    const r = (S.data.daily || []).find(function (x) { return x.date === today(); });
    return r ? num(r.dials) : 0;
  }

  function pipelineSVG(stages) {
    const st = stages.filter(function (s) { return s.name !== 'Lost'; });
    const n = st.length || 1;
    const W = 1100, H = 520, gap = 18;
    const pw = (W - gap * (n - 1)) / n;
    const dz = pw * 0.26;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sales pipeline">' +
      '<defs>' +
      '<linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8E80"/><stop offset=".55" stop-color="#1C3D37"/><stop offset="1" stop-color="#0A0D0C" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21463F"/><stop offset=".55" stop-color="#14231F"/><stop offset="1" stop-color="#0A0D0C" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity=".07"/></linearGradient>' +
      '</defs>';
    st.forEach(function (s, i) {
      const x = i * (pw + gap);
      const ty = H - 150 - i * 48;
      const cx = x + pw / 2;
      const won = s.name === 'Won';
      const top = won ? '#1DE9A0' : '#55B6A4';
      out += '<g class="pillar" data-stage="' + esc(s.name) + '" style="cursor:pointer">' +
        '<rect x="' + x + '" y="' + (ty - 175) + '" width="' + pw + '" height="175" fill="url(#gB)"/>' +
        '<polygon points="' + [x, ty, cx, ty + dz, cx, H, x, H].join(' ') + '" fill="url(#gL)"/>' +
        '<polygon points="' + [cx, ty + dz, x + pw, ty, x + pw, H, cx, H].join(' ') + '" fill="url(#gR)"/>' +
        '<polygon points="' + [x, ty, cx, ty - dz, x + pw, ty, cx, ty + dz].join(' ') + '" fill="' + top + '"/>' +
        '<text x="' + cx + '" y="' + (ty + 9) + '" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="#04221B">' + num(s.leads) + '</text>' +
        '<text x="' + cx + '" y="' + (ty - dz - 44) + '" text-anchor="middle" font-family="Inter" font-weight="600" font-size="21" fill="' + (won ? '#1DE9A0' : '#E8F0EE') + '">' + esc(s.name) + '</text>' +
        (num(s.value) && !won ? '<text x="' + cx + '" y="' + (ty - dz - 18) + '" text-anchor="middle" font-family="Inter" font-size="16" fill="#8C9A96">' + inrShort(s.value) + '</text>' : '') +
        '</g>';
    });
    return out + '</svg>';
  }

  function sourceTable(rows) {
    const used = rows.filter(function (r) { return r.leads || r.adSpend; });
    if (!used.length) return '<div class="empty">Abhi koi lead nahi hai. Pehla lead add karo.</div>';
    const t = used.reduce(function (a, r) {
      ['leads', 'connected', 'hot', 'won', 'revenue', 'adSpend'].forEach(function (k) { a[k] = (a[k] || 0) + num(r[k]); });
      return a;
    }, {});
    const td = function (v, txt) { return '<td' + (num(v) ? '' : ' class="zero"') + '>' + txt + '</td>'; };
    return '<div class="tbl-wrap"><table><thead><tr><th>Source</th><th>Leads</th><th>Connected</th><th>Hot</th><th>Won</th><th>Revenue</th><th>Conv.</th><th>Ad spend</th><th>Cost / lead</th></tr></thead><tbody>' +
      used.map(function (r) {
        return '<tr><td>' + esc(r.name) + '</td>' + td(r.leads, num(r.leads)) + td(r.connected, num(r.connected)) + td(r.hot, num(r.hot)) + td(r.won, num(r.won)) +
          td(r.revenue, inr(r.revenue)) + td(r.conversion, pct(r.conversion)) + td(r.adSpend, inr(r.adSpend)) + td(r.cpl, inr(r.cpl)) + '</tr>';
      }).join('') +
      '<tr class="total"><td>Total</td><td>' + t.leads + '</td><td>' + t.connected + '</td><td>' + t.hot + '</td><td>' + t.won + '</td><td>' + inr(t.revenue) + '</td><td>' + pct(t.leads ? t.won / t.leads : 0) + '</td><td>' + inr(t.adSpend) + '</td><td>' + inr(t.leads ? t.adSpend / t.leads : 0) + '</td></tr>' +
      '</tbody></table></div>';
  }

  function barList(rows, key, label) {
    if (!rows.length) return '<p class="muted" style="margin:0">Abhi data nahi hai.</p>';
    const max = Math.max.apply(null, rows.map(function (r) { return num(r[key]); })) || 1;
    rows = rows.slice().sort(function (a, b) { return num(b[key]) - num(a[key]); });
    return '<div class="barlist">' + rows.map(function (r) {
      return '<div class="barrow"><span>' + esc(r.name) + '</span><span class="val">' + esc(label(r)) + '</span><div class="bar"><span style="width:' + (num(r[key]) / max * 100) + '%"></span></div></div>';
    }).join('') + '</div>';
  }

  function drawCharts() {
    if (!window.Chart) return;
    const d = S.data.dashboard, k = d.kpis;
    Chart.defaults.color = '#8C9A96';
    Chart.defaults.font.family = 'Inter';
    Chart.defaults.borderColor = '#1F2A27';
    const src = d.sources.filter(function (s) { return s.leads; });
    const c1 = $('#chSource');
    if (c1) {
      S.charts.push(new Chart(c1, {
        type: 'bar',
        data: {
          labels: src.map(function (s) { return s.name; }),
          datasets: [
            { label: 'Leads', data: src.map(function (s) { return s.leads; }), backgroundColor: '#2F6B60', borderRadius: 5 },
            { label: 'Won', data: src.map(function (s) { return s.won; }), backgroundColor: '#1DE9A0', borderRadius: 5 }
          ]
        },
        options: {
          indexAxis: 'y', maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, boxHeight: 10 } } },
          scales: { x: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#16201D' } }, y: { grid: { display: false } } }
        }
      }));
    }
    const c2 = $('#chInterest');
    if (c2) {
      const vals = [k.hot, k.warm, k.cold, k.notInterested].map(num);
      S.charts.push(new Chart(c2, {
        type: 'doughnut',
        data: { labels: ['Hot', 'Warm', 'Cold', 'Not interested'], datasets: [{ data: vals, backgroundColor: ['#FF7A59', '#F5C451', '#5AA9E6', '#4B5563'], borderColor: '#111816', borderWidth: 3 }] },
        options: { maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, boxHeight: 10 } } } }
      }));
    }
  }

  /* ---------------- leads ---------------- */
  function leadsList() { return (S.data && S.data.leads) || []; }
  function isOpen(l) { return l.stage !== 'Won' && l.stage !== 'Lost'; }
  function fuOf(l) {
    if (!isOpen(l)) return 'Closed';
    if (!l.nextFollowUp) return 'No date set';
    const t = today();
    if (l.nextFollowUp < t) return 'Overdue';
    if (l.nextFollowUp === t) return 'Today';
    return 'Upcoming';
  }
  const FILTERS = [
    ['all', 'All', function () { return true; }],
    ['due', 'Today + overdue', function (l) { const f = fuOf(l); return f === 'Today' || f === 'Overdue'; }],
    ['hot', 'Hot', function (l) { return l.interest === 'Hot' && isOpen(l); }],
    ['new', 'Not called', function (l) { return !l.callStatus || l.callStatus === 'Not called'; }],
    ['quotes', 'Quotes', function (l) { return l.stage === 'Quotation sent' || l.stage === 'Negotiation'; }],
    ['nodate', 'No follow-up date', function (l) { return fuOf(l) === 'No date set'; }],
    ['won', 'Won', function (l) { return l.stage === 'Won'; }],
    ['lost', 'Lost', function (l) { return l.stage === 'Lost'; }]
  ];

  function viewLeads() {
    const all = leadsList();
    const f = FILTERS.find(function (x) { return x[0] === S.filter; }) || FILTERS[0];
    const q = S.search.trim().toLowerCase();
    let rows = all.filter(f[2]);
    if (S.stageFilter) rows = rows.filter(function (l) { return l.stage === S.stageFilter; });
    if (q) rows = rows.filter(function (l) {
      return [l.business, l.contact, l.phone, l.city, l.state, l.source, l.type, l.id].join(' ').toLowerCase().indexOf(q) > -1;
    });
    rows.sort(function (a, b) {
      const fa = fuOf(a), fb = fuOf(b);
      const rank = { Overdue: 0, Today: 1, Upcoming: 2, 'No date set': 3, Closed: 4 };
      if (rank[fa] !== rank[fb]) return rank[fa] - rank[fb];
      return String(a.nextFollowUp || '9').localeCompare(String(b.nextFollowUp || '9')) || String(b.date).localeCompare(String(a.date));
    });
    return '' +
      '<div class="page-head"><div><span class="pill">Leads</span><h1 style="margin-top:10px">Saare <span class="accent">leads</span></h1><p class="muted">' + all.length + ' leads · ' + rows.length + ' dikh rahe hain' + (S.stageFilter ? ' · Stage: ' + esc(S.stageFilter) + ' <a href="#" data-act="clear-stage" class="accent">hatao</a>' : '') + '</p></div>' +
      '<button class="btn primary desk-only" data-act="new-lead">' + I('plus') + ' New lead</button></div>' +
      '<div class="toolbar">' +
        '<label class="search">' + I('search') + '<input id="leadSearch" type="search" placeholder="Naam, phone, city, source..." value="' + esc(S.search) + '"></label>' +
        '<div class="chips">' + FILTERS.map(function (x) {
          return '<button class="fchip' + (S.filter === x[0] ? ' on' : '') + '" data-filter="' + x[0] + '">' + x[1] + '<b>' + all.filter(x[2]).length + '</b></button>';
        }).join('') + '</div>' +
      '</div>' +
      (rows.length ? '<div class="lead-grid">' + rows.map(leadCard).join('') + '</div>' : '<div class="empty">Koi lead nahi mila.<br><br><button class="btn ghost sm" data-act="new-lead">' + I('plus') + ' Naya lead add karo</button></div>');
  }

  function leadCard(l) {
    const fu = fuOf(l);
    const fuChip = fu === 'Closed' ? '' : '<span class="chip ' + cls(fu) + '">' + (l.nextFollowUp ? (fu === 'Overdue' ? 'Overdue · ' : fu === 'Today' ? 'Aaj · ' : '') + fmtD(l.nextFollowUp) : 'No date') + '</span>';
    const amount = l.stage === 'Won' ? num(l.orderValue) : num(l.quote);
    const tel = telLink(l.phone), wa = waLink(l.phone);
    return '<article class="lead-card">' +
      '<div class="lc-top" data-act="edit-lead" data-id="' + esc(l.id) + '"><div><h3>' + esc(l.business) + '</h3><p class="muted">' + esc([l.contact, l.city].filter(Boolean).join(' · ')) + '</p></div>' +
        (l.interest ? '<span class="badge ' + cls(l.interest) + '">' + esc(l.interest) + '</span>' : '') + '</div>' +
      '<div class="lc-meta"><span class="chip stage ' + cls(l.stage) + '">' + esc(l.stage || 'New') + '</span>' + fuChip +
        (l.source ? '<span class="chip">' + esc(l.source) + '</span>' : '') +
        (amount ? '<span class="amt">' + inrShort(amount) + '</span>' : '') + '</div>' +
      (l.notes ? '<p class="lc-note">' + esc(l.notes) + '</p>' : '') +
      '<div class="lc-actions">' +
        (tel ? '<a class="act" href="' + tel + '">' + I('phone') + 'Call</a>' : '<span class="act" style="opacity:.4">' + I('phone') + 'Call</span>') +
        (wa ? '<a class="act wa" href="' + wa + '" target="_blank" rel="noopener">' + I('wa') + 'WA</a>' : '<span class="act" style="opacity:.4">' + I('wa') + 'WA</span>') +
        '<button class="act done" data-act="call-done" data-id="' + esc(l.id) + '">' + I('check') + 'Call done</button>' +
        '<button class="act" data-act="edit-lead" data-id="' + esc(l.id) + '" aria-label="Edit">' + I('edit') + '</button>' +
      '</div></article>';
  }

  /* ---------------- follow-ups ---------------- */
  function viewFollowups() {
    const t = today();
    const open = leadsList().filter(isOpen);
    const overdue = open.filter(function (l) { return l.nextFollowUp && l.nextFollowUp < t; }).sort(byFu);
    const tod = open.filter(function (l) { return l.nextFollowUp === t; });
    const week = open.filter(function (l) { return l.nextFollowUp > t && l.nextFollowUp <= addDays(t, 7); }).sort(byFu);
    const nodate = open.filter(function (l) { return !l.nextFollowUp && l.callStatus && l.callStatus !== 'Not called'; });
    const grp = function (title, list, c, emptyMsg) {
      return '<div class="group-title ' + c + '">' + title + ' <span class="count">' + list.length + '</span></div>' +
        (list.length ? '<div class="lead-grid">' + list.map(leadCard).join('') + '</div>' : '<p class="muted" style="margin:0 0 6px">' + emptyMsg + '</p>');
    };
    return '<div class="page-head"><div><span class="pill">Follow-ups</span><h1 style="margin-top:10px">Aaj kisko <span class="accent">call</span> karna hai</h1><p class="muted">Call ke baad "Call done" dabao aur agli date set karo.</p></div></div>' +
      grp('Overdue', overdue, 'red', 'Koi overdue nahi. Badhiya!') +
      grp('Aaj', tod, 'amber', 'Aaj ka koi follow-up nahi.') +
      grp('Agle 7 din', week, '', 'Agle hafte ka koi follow-up nahi.') +
      (nodate.length ? grp('Follow-up date nahi hai', nodate, '', '') : '');
  }
  function byFu(a, b) { return String(a.nextFollowUp).localeCompare(String(b.nextFollowUp)); }

  /* ---------------- platforms ---------------- */
  function viewPlatforms() {
    const rows = (S.data.platforms || []).slice().sort(function (a, b) { return String(b.week).localeCompare(String(a.week)) || String(a.platform).localeCompare(String(b.platform)); });
    const e = S.editPlat || { week: monday(today()), platform: S.data.lists.sources[0] || '' };
    return '<div class="page-head"><div><span class="pill">Platforms</span><h1 style="margin-top:10px">Har hafte ka <span class="accent">platform</span> data</h1><p class="muted">Posts, reach, DMs aur ad spend bharo. Leads, won aur revenue Leads se apne aap aate hain.</p></div></div>' +
      '<div class="grid g2" style="align-items:start">' +
        '<form class="card" id="platForm"><div class="card-title"><h3>' + (S.editPlat ? 'Entry badlo' : 'Nayi weekly entry') + '</h3>' + (S.editPlat ? '<button type="button" class="btn subtle sm" data-act="plat-new">Nayi entry</button>' : '') + '</div>' +
          '<div class="frow"><label class="field"><span>Week start (Monday)</span><input type="date" name="week" value="' + esc(e.week) + '" required></label>' +
          '<label class="field"><span>Platform</span>' + select('platform', S.data.lists.sources, e.platform, false) + '</label></div>' +
          '<div class="frow3" style="margin-top:12px">' + ['posts:Posts / reels', 'reach:Reach', 'followers:Followers gained', 'dms:DMs / inquiries', 'adSpend:Ad spend (₹)'].map(function (f) {
            const p = f.split(':');
            return '<label class="field"><span>' + p[1] + '</span><input type="number" inputmode="numeric" min="0" name="' + p[0] + '" value="' + esc(e[p[0]] === undefined ? '' : e[p[0]]) + '"></label>';
          }).join('') + '</div>' +
          '<div class="m-foot" style="position:static;margin-top:16px">' + (S.editPlat ? '<button type="button" class="btn danger sm" data-act="plat-del">' + I('trash') + ' Delete</button>' : '') + '<span class="spacer"></span><button class="btn primary" type="submit">Save</button></div>' +
        '</form>' +
        '<div><div class="row-list">' + (rows.length ? rows.map(function (r) {
          return '<div class="row-item" data-act="plat-edit" data-week="' + esc(r.week) + '" data-platform="' + esc(r.platform) + '"><span class="t">' + esc(r.platform) + '</span><span class="muted">Week ' + fmtD(r.week) + '</span>' +
            '<div class="m"><span>Leads <b>' + num(r.leads) + '</b></span><span>Won <b>' + num(r.won) + '</b></span><span>Revenue <b>' + inrShort(r.revenue) + '</b></span><span>Spend <b>' + inrShort(r.adSpend) + '</b></span><span>CPL <b>' + inrShort(r.cpl) + '</b></span><span>ROAS <b>' + num(r.roas).toFixed(1) + 'x</b></span><span>Reach <b>' + num(r.reach).toLocaleString('en-IN') + '</b></span><span>DMs <b>' + num(r.dms) + '</b></span></div></div>';
        }).join('') : '<div class="empty">Abhi koi entry nahi hai.</div>') + '</div></div>' +
      '</div>';
  }

  /* ---------------- daily log ---------------- */
  const DAILY_F = [['dials', 'Dials'], ['connected', 'Connected'], ['hotWarm', 'Hot + warm leads'], ['catalogs', 'Catalogs sent'], ['quotes', 'Quotes sent'], ['orders', 'Orders']];
  function viewDaily() {
    const date = S.dailyDate || today();
    const r = (S.data.daily || []).find(function (x) { return x.date === date; }) || {};
    const target = num(S.data.lists.dialTarget);
    const p = target ? Math.min(100, Math.round(num(r.dials) / target * 100)) : 0;
    const rows = (S.data.daily || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 21);
    return '<div class="page-head"><div><span class="pill">Daily log</span><h1 style="margin-top:10px">Aaj ka <span class="accent">calling</span> hisaab</h1><p class="muted">Din bhar + dabate raho, shaam ko Save karo. Same date dobara save karoge to update ho jayega.</p></div></div>' +
      '<div class="grid g2" style="align-items:start">' +
        '<form class="card" id="dailyForm">' +
          '<div class="frow" style="align-items:center"><label class="field"><span>Date</span><input type="date" name="date" id="dailyDate" value="' + esc(date) + '" required></label>' +
          '<div class="ring" style="--p:' + p + '"><div><div><b>' + num(r.dials) + '</b><span>of ' + target + ' dials</span></div></div></div></div>' +
          '<div class="frow" style="margin-top:14px">' + DAILY_F.map(function (f) {
            return '<label class="field"><span>' + f[1] + '</span><div class="counter"><button type="button" data-step="-1" data-for="' + f[0] + '">−</button><input type="number" inputmode="numeric" min="0" name="' + f[0] + '" value="' + num(r[f[0]]) + '"><button type="button" data-step="1" data-for="' + f[0] + '">+</button></div></label>';
          }).join('') + '</div>' +
          '<div class="frow" style="margin-top:12px"><label class="field"><span>Order value (₹)</span><input type="number" inputmode="numeric" min="0" name="orderValue" value="' + esc(r.orderValue || '') + '"></label>' +
          '<label class="field"><span>Notes</span><input name="notes" value="' + esc(r.notes || '') + '"></label></div>' +
          '<div class="m-foot" style="position:static;margin-top:16px">' + (r.date ? '<button type="button" class="btn danger sm" data-act="daily-del">' + I('trash') + ' Delete</button>' : '') + '<span class="spacer"></span><button class="btn primary" type="submit">Save</button></div>' +
        '</form>' +
        '<div class="row-list">' + (rows.length ? rows.map(function (x) {
          return '<div class="row-item" data-act="daily-pick" data-date="' + esc(x.date) + '"><span class="t">' + fmtD(x.date) + '</span><span class="muted">' + pct(x.connectRate) + ' connect</span>' +
            '<div class="m"><span>Dials <b>' + num(x.dials) + '</b></span><span>Connected <b>' + num(x.connected) + '</b></span><span>Hot+warm <b>' + num(x.hotWarm) + '</b></span><span>Catalogs <b>' + num(x.catalogs) + '</b></span><span>Quotes <b>' + num(x.quotes) + '</b></span><span>Orders <b>' + num(x.orders) + '</b></span><span>Target <b>' + pct(x.targetPct) + '</b></span></div></div>';
        }).join('') : '<div class="empty">Abhi koi entry nahi hai.</div>') + '</div>' +
      '</div>';
  }

  /* ---------------- settings ---------------- */
  const LIST_KEYS = [['sources', 'Lead sources / platforms'], ['types', 'Business types'], ['products', 'Product interest'], ['callStatuses', 'Call status'], ['interests', 'Interest level'], ['stages', 'Stages'], ['lostReasons', 'Lost reasons']];
  function viewSettings() {
    const L = S.data.lists;
    return '<div class="page-head"><div><span class="pill">Settings</span><h1 style="margin-top:10px">Settings</h1></div></div>' +
      '<div class="grid g2" style="align-items:start">' +
        '<div class="card settings-list"><h3>Connection</h3>' +
          '<div class="kv"><span>Mode</span><span>' + (isDemo() ? 'Demo' : 'Google Sheet') + '</span></div>' +
          '<div class="kv"><span>Apps Script URL</span><span>' + esc(isDemo() ? 'nahi' : S.api) + '</span></div>' +
          '<div class="kv"><span>Leads</span><span>' + leadsList().length + '</span></div>' +
          (S.data.sheetUrl ? '<a class="btn ghost block" href="' + esc(S.data.sheetUrl) + '" target="_blank" rel="noopener">' + I('ext') + ' Google Sheet kholo</a>' : '') +
          '<button class="btn subtle block" data-act="sync">' + I('sync') + ' Abhi sync karo</button>' +
          '<button class="btn danger block" data-act="logout">' + I('logout') + ' Logout</button>' +
        '</div>' +
        '<form class="card" id="listsForm"><div class="card-title"><h3>Dropdown options</h3></div><p class="muted" style="margin:0 0 12px;font-size:13px">Har line me ek option. Ye sheet ke Lists tab me save hoga.</p>' +
          '<label class="field" style="margin-bottom:12px"><span>Daily dial target</span><input type="number" min="0" name="dialTarget" value="' + num(L.dialTarget) + '"></label>' +
          LIST_KEYS.map(function (k) {
            return '<label class="field" style="margin-bottom:12px"><span>' + k[1] + '</span><textarea name="' + k[0] + '" rows="4">' + esc((L[k[0]] || []).join('\n')) + '</textarea></label>';
          }).join('') +
          '<button class="btn primary block" type="submit">Save options</button>' +
        '</form>' +
      '</div>';
  }

  /* ---------------- modals ---------------- */
  function select(name, opts, val, blank) {
    opts = (opts || []).slice();
    if (val && opts.indexOf(val) === -1) opts.unshift(val);
    return '<select name="' + name + '">' + (blank ? '<option value=""></option>' : '') + opts.map(function (o) {
      return '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>';
    }).join('') + '</select>';
  }
  function openModal(html) {
    $('#modalCard').innerHTML = html;
    $('#modal').classList.remove('hidden');
    paintIcons($('#modalCard'));
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    $('#modal').classList.add('hidden');
    $('#modalCard').innerHTML = '';
    document.body.style.overflow = '';
  }

  function findLead(id) { return leadsList().find(function (l) { return String(l.id) === String(id); }); }

  function leadForm(l) {
    const isNew = !l;
    l = l || { date: today(), stage: 'New', callStatus: 'Not called', calls: 0 };
    const L = S.data.lists;
    const f = function (name, label, type, extra) {
      return '<label class="field"><span>' + label + '</span><input name="' + name + '" type="' + (type || 'text') + '" value="' + esc(l[name] === undefined ? '' : l[name]) + '"' + (extra || '') + '></label>';
    };
    const s = function (name, label, opts) { return '<label class="field"><span>' + label + '</span>' + select(name, opts, l[name] || '', true) + '</label>'; };
    openModal('<form id="leadForm" data-id="' + esc(l.id || '') + '">' +
      '<div class="m-head"><div><h2>' + (isNew ? 'Naya lead' : esc(l.business)) + '</h2><p class="muted">' + (isNew ? 'Save karte hi sheet me nayi row ban jayegi' : esc(l.id) + (l.updatedAt ? ' · updated ' + esc(String(l.updatedAt).replace('T', ' ')) : '')) + '</p></div><button type="button" class="icon-btn" data-act="close-modal">' + I('x') + '</button></div>' +
      '<div class="fsec"><div class="fsec-t">Business</div>' +
        f('business', 'Business name *', 'text', ' required') +
        '<div class="frow">' + f('contact', 'Contact person') + f('phone', 'Phone', 'tel', ' inputmode="tel"') + '</div>' +
        '<div class="frow">' + f('city', 'City') + f('state', 'State') + '</div>' +
        '<div class="frow">' + s('type', 'Business type', L.types) + s('product', 'Product interest', L.products) + '</div>' +
        '<div class="frow">' + f('qty', 'Approx qty', 'number', ' inputmode="numeric" min="0"') + s('source', 'Lead source', L.sources) + '</div>' +
      '</div>' +
      '<div class="fsec"><div class="fsec-t">Calling status</div>' +
        '<div class="frow">' + s('callStatus', 'Call status', L.callStatuses) + s('interest', 'Interest level', L.interests) + '</div>' +
        '<div class="frow">' + s('stage', 'Stage', L.stages) + f('calls', 'Total calls', 'number', ' inputmode="numeric" min="0"') + '</div>' +
        '<div class="frow">' + f('lastCall', 'Last call date', 'date') + f('nextFollowUp', 'Next follow-up', 'date') + '</div>' +
        quickDates('nextFollowUp') +
      '</div>' +
      '<div class="fsec"><div class="fsec-t">Deal</div>' +
        '<div class="frow">' + f('quote', 'Quote value (₹)', 'number', ' inputmode="numeric" min="0"') + f('orderValue', 'Order value (₹)', 'number', ' inputmode="numeric" min="0"') + '</div>' +
        '<div class="frow">' + f('orderDate', 'Order date', 'date') + s('lostReason', 'Lost reason', L.lostReasons) + '</div>' +
      '</div>' +
      '<div class="fsec"><div class="fsec-t">Notes</div>' +
        '<label class="field"><span>Notes</span><textarea name="notes" rows="3">' + esc(l.notes || '') + '</textarea></label>' +
        f('date', 'Date added', 'date') +
      '</div>' +
      '<div class="m-foot">' + (isNew ? '' : '<button type="button" class="btn danger sm" data-act="delete-lead" data-id="' + esc(l.id) + '">' + I('trash') + '</button>') +
        '<span class="spacer"></span><button type="button" class="btn subtle" data-act="close-modal">Cancel</button><button class="btn primary" type="submit">Save</button></div>' +
      '</form>');
  }

  function quickDates(field) {
    return '<div class="quick" data-quick="' + field + '">' + [[1, 'Kal'], [2, '+2 din'], [5, '+5 din'], [10, '+10 din'], [20, '+20 din'], [30, '+1 mahina']].map(function (q) {
      return '<button type="button" data-days="' + q[0] + '">' + q[1] + '</button>';
    }).join('') + '<button type="button" data-days="">Koi date nahi</button></div>';
  }

  function callDoneForm(l) {
    const L = S.data.lists;
    openModal('<form id="callForm" data-id="' + esc(l.id) + '">' +
      '<div class="m-head"><div><h2>Call done</h2><p class="muted">' + esc(l.business) + ' · ' + num(l.calls) + ' calls ab tak</p></div><button type="button" class="icon-btn" data-act="close-modal">' + I('x') + '</button></div>' +
      '<div class="fsec">' +
        '<div class="frow"><label class="field"><span>Call status</span>' + select('callStatus', L.callStatuses.filter(function (x) { return x !== 'Not called'; }), l.callStatus && l.callStatus !== 'Not called' ? l.callStatus : 'Connected', false) + '</label>' +
        '<label class="field"><span>Interest level</span>' + select('interest', L.interests, l.interest || '', true) + '</label></div>' +
        '<label class="field"><span>Stage</span>' + select('stage', L.stages, l.stage === 'New' || !l.stage ? 'Contacted' : l.stage, false) + '</label>' +
        '<div id="wonFields" class="frow' + (l.stage === 'Won' ? '' : ' hidden') + '"><label class="field"><span>Order value (₹)</span><input type="number" min="0" name="orderValue" value="' + esc(l.orderValue || l.quote || '') + '"></label><label class="field"><span>Order date</span><input type="date" name="orderDate" value="' + esc(l.orderDate || today()) + '"></label></div>' +
        '<div id="quoteField" class="' + (l.stage === 'Quotation sent' || l.stage === 'Negotiation' ? '' : 'hidden') + '"><label class="field"><span>Quote value (₹)</span><input type="number" min="0" name="quote" value="' + esc(l.quote || '') + '"></label></div>' +
        '<div id="lostField" class="' + (l.stage === 'Lost' ? '' : 'hidden') + '"><label class="field"><span>Lost reason</span>' + select('lostReason', L.lostReasons, l.lostReason || '', true) + '</label></div>' +
        '<label class="field"><span>Next follow-up</span><input type="date" name="nextFollowUp" value="' + esc(addDays(today(), 2)) + '"></label>' +
        quickDates('nextFollowUp') +
        '<label class="field"><span>Is call me kya hua? (note)</span><input name="note" placeholder="Jaise: catalog bheja, rate kam maanga..."></label>' +
      '</div>' +
      '<div class="m-foot"><span class="spacer"></span><button type="button" class="btn subtle" data-act="close-modal">Cancel</button><button class="btn primary" type="submit">' + I('check') + ' Save</button></div>' +
      '</form>');
    toggleStageFields($('#callForm'));
  }

  function toggleStageFields(form) {
    const st = form.querySelector('[name=stage]').value;
    const w = form.querySelector('#wonFields'), q = form.querySelector('#quoteField'), lo = form.querySelector('#lostField');
    if (w) w.classList.toggle('hidden', st !== 'Won');
    if (q) q.classList.toggle('hidden', !(st === 'Quotation sent' || st === 'Negotiation'));
    if (lo) lo.classList.toggle('hidden', st !== 'Lost');
  }

  function formData(form) {
    const o = {};
    Array.prototype.forEach.call(form.elements, function (el) { if (el.name) o[el.name] = el.value.trim(); });
    return o;
  }
  function setBusy(form, on) {
    form.querySelectorAll('button').forEach(function (b) { b.disabled = on; });
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-act],[data-filter],[data-step],[data-days],.pillar');
    if (!t) return;
    if (t.classList.contains('pillar')) {
      S.filter = 'all'; S.stageFilter = t.getAttribute('data-stage'); S.search = '';
      if (currentView() === 'leads') render(); else location.hash = 'leads';
      return;
    }
    if (t.dataset.filter) { S.filter = t.dataset.filter; S._focusSearch = false; render(); return; }
    if (t.dataset.step) {
      const inp = t.closest('form').querySelector('[name=' + t.dataset.for + ']');
      inp.value = Math.max(0, num(inp.value) + Number(t.dataset.step));
      return;
    }
    if (t.dataset.days !== undefined && t.closest('.quick')) {
      const box = t.closest('.quick');
      const inp = box.closest('form').querySelector('[name=' + box.dataset.quick + ']');
      inp.value = t.dataset.days ? addDays(today(), Number(t.dataset.days)) : '';
      box.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === t); });
      return;
    }
    const act = t.dataset.act;
    if (act === 'new-lead') leadForm(null);
    else if (act === 'edit-lead') { const l = findLead(t.dataset.id); if (l) leadForm(l); }
    else if (act === 'call-done') { const l = findLead(t.dataset.id); if (l) callDoneForm(l); }
    else if (act === 'close-modal') closeModal();
    else if (act === 'sync') sync();
    else if (act === 'logout') logout();
    else if (act === 'clear-stage') { e.preventDefault(); S.stageFilter = ''; render(); }
    else if (act === 'delete-lead') {
      const l = findLead(t.dataset.id);
      if (l && confirm('"' + l.business + '" ko sheet se delete karna hai?')) {
        write('deleteLead', { id: l.id }, 'Lead delete ho gaya').then(closeModal).catch(function () {});
      }
    }
    else if (act === 'plat-edit') {
      S.editPlat = (S.data.platforms || []).find(function (r) { return r.week === t.dataset.week && r.platform === t.dataset.platform; });
      render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    else if (act === 'plat-new') { S.editPlat = null; render(); }
    else if (act === 'plat-del') {
      const p = S.editPlat;
      if (p && confirm('Ye entry delete karni hai?')) write('savePlatform', { week: p.week, platform: p.platform, _delete: true }, 'Entry delete ho gayi').then(function () { S.editPlat = null; render(); }).catch(function () {});
    }
    else if (act === 'daily-pick') { S.dailyDate = t.dataset.date; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (act === 'daily-del') {
      const d = S.dailyDate || today();
      if (confirm(fmtD(d) + ' ki entry delete karni hai?')) write('saveDaily', { date: d, _delete: true }, 'Entry delete ho gayi').catch(function () {});
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.name === 'stage' && e.target.closest('#callForm')) toggleStageFields(e.target.closest('form'));
    if (e.target.id === 'dailyDate') { S.dailyDate = e.target.value; render(); }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'leadSearch') {
      S.search = e.target.value; S._focusSearch = true;
      clearTimeout(S._st);
      S._st = setTimeout(render, 180);
    }
  });

  document.addEventListener('submit', function (e) {
    const form = e.target;
    e.preventDefault();
    if (form.id === 'loginForm') return doLogin($('#apiUrl').value.trim(), $('#pinInput').value.trim());

    if (form.id === 'leadForm') {
      const d = formData(form);
      if (form.dataset.id) d.id = form.dataset.id;
      if (d.stage === 'Won' && !d.orderDate) d.orderDate = today();
      setBusy(form, true);
      write('saveLead', d, form.dataset.id ? 'Lead update ho gaya' : 'Naya lead sheet me add ho gaya')
        .then(closeModal).catch(function () { setBusy(form, false); });
    }

    if (form.id === 'callForm') {
      const l = findLead(form.dataset.id);
      const d = formData(form);
      const stamp = fmtD(today());
      const patch = {
        id: l.id, business: l.business,
        callStatus: d.callStatus, interest: d.interest, stage: d.stage,
        lastCall: today(), nextFollowUp: d.nextFollowUp,
        calls: num(l.calls) + 1
      };
      if (d.note) patch.notes = stamp + ': ' + d.note + (l.notes ? ' | ' + l.notes : '');
      if (d.stage === 'Won') { patch.orderValue = d.orderValue; patch.orderDate = d.orderDate || today(); patch.nextFollowUp = ''; }
      if (d.stage === 'Quotation sent' || d.stage === 'Negotiation') patch.quote = d.quote;
      if (d.stage === 'Lost') { patch.lostReason = d.lostReason; patch.nextFollowUp = ''; }
      setBusy(form, true);
      write('saveLead', patch, 'Call save ho gayi').then(closeModal).catch(function () { setBusy(form, false); });
    }

    if (form.id === 'platForm') {
      const d = formData(form);
      setBusy(form, true);
      write('savePlatform', d, 'Platform entry save ho gayi').then(function () {
        S.editPlat = (S.data.platforms || []).find(function (r) { return r.week === d.week && r.platform === d.platform; }) || null;
        render();
      }).catch(function () { setBusy(form, false); });
    }

    if (form.id === 'dailyForm') {
      const d = formData(form);
      setBusy(form, true);
      write('saveDaily', d, 'Daily log save ho gaya').then(function () { S.dailyDate = d.date; render(); }).catch(function () { setBusy(form, false); });
    }

    if (form.id === 'listsForm') {
      const d = formData(form);
      const out = { dialTarget: num(d.dialTarget) };
      LIST_KEYS.forEach(function (k) { out[k[0]] = d[k[0]].split('\n').map(function (x) { return x.trim(); }).filter(Boolean); });
      if (!out.stages.length || !out.sources.length) { toast('Stages aur sources khaali nahi ho sakte', true); return; }
      setBusy(form, true);
      write('saveLists', out, 'Options save ho gaye').catch(function () { setBusy(form, false); });
    }
  });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function doLogin(url, pin) {
    const err = $('#loginErr');
    err.textContent = '';
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) {
      err.textContent = 'URL script.google.com se shuru hona chahiye (Deploy > Web app wala URL).';
      return;
    }
    S.api = url; S.pin = pin;
    const btn = $('#loginForm button[type=submit]');
    btn.disabled = true; btn.textContent = 'Connect ho raha hai...';
    progress(true);
    api('bootstrap').then(function (res) {
      store.set('api', url); store.set('pin', pin);
      applyData(res);
      showApp();
      if (!location.hash) location.hash = 'dashboard';
      render();
    }).catch(function (e) {
      S.api = ''; S.pin = '';
      err.textContent = 'Connect nahi hua: ' + e.message;
    }).finally(function () {
      btn.disabled = false; btn.innerHTML = 'Connect karo ' + I('arrow');
      progress(false);
    });
  }

  $('#demoBtn').addEventListener('click', function () {
    S.api = 'demo'; S.pin = '';
    store.set('api', 'demo');
    showApp();
    sync();
  });
  $('#syncBtn').addEventListener('click', function () { sync(); });

  window.addEventListener('hashchange', function () {
    if (currentView() !== 'leads') S.stageFilter = '';
    S._focusSearch = false;
    if (S.data) render();
    window.scrollTo(0, 0);
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S.api && Date.now() - S.lastSync > 60000) sync(true);
  });

  /* ---------------- start ---------------- */
  paintIcons(document);
  if (!S.api) {
    showLogin();
  } else {
    showApp();
    if (!isDemo()) { const c = store.get('cache', null); if (c) { S.data = c; render(); } }
    else render();
    sync(!!S.data);
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
