/* Diya CRM v4: website <-> Apps Script <-> Google Sheet */
(() => {
  'use strict';

  /* ================= icons ================= */
  const P = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    megaphone: '<path d="M3 10v4l11 5V5z"/><path d="M14 9a3 3 0 0 1 0 6M6 15l1.5 5h3L9 16"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
    check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    chevU: '<path d="M6 15l6-6 6 6"/>',
    chevD: '<path d="M6 9l6 6 6-6"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',
    kanban: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    rupee: '<path d="M7 4h11M7 9h11M7 4c6 0 7.5 2.5 7.5 5S12 14 7 14l8 7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.5-.2-.8-.5-1.2-.3-.4-.5-.7-.5-1.2 0-.8.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    back: '<path d="M21 6H9l-6 6 6 6h12z"/><path d="m16 10-4 4M12 10l4 4"/>',
    fire: '<path d="M12 21c4 0 7-2.6 7-6.5 0-3.5-2.5-5.5-3.5-8.5-1.5 2-2.5 3-4 3 0-2.5-1-5-3.5-6C8.5 6.5 5 9 5 14.5 5 18.4 8 21 12 21z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
    fb: '<path d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .3-1.8 1.8-1.8h1.8V3a24 24 0 0 0-2.6-.1C12.4 2.9 10.6 4.5 10.6 7.4v2.1H7.6V13h3v8"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M7.5 10v7M7.5 7v.01M11.5 17v-7M11.5 13a3 3 0 0 1 6 0v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5V20h16V9.5M4 9.5c0 1.4 1.2 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.2 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1.2 2.5 2.6 2.5S20 10.9 20 9.5"/><path d="M10 20v-5h4v5"/>',
    merge: '<path d="M6 4v4a6 6 0 0 0 6 6h6M15 11l3 3-3 3M6 20v-6"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>',
    bars: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
  const I = n => `<i data-i="${n}">${ico(n)}</i>`;
  const paintIcons = root => (root || document).querySelectorAll('i[data-i]:empty').forEach(el => { el.innerHTML = ico(el.dataset.i); });

  /* ================= storage ================= */
  const mk = st => ({
    get(k, d) { try { const v = st().getItem('diya_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { st().setItem('diya_' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    del(k) { try { st().removeItem('diya_' + k); } catch (e) { /* ignore */ } }
  });
  const store = mk(() => localStorage);
  const sess = mk(() => sessionStorage);
  const loaded = {};
  const loadScript = src => loaded[src] || (loaded[src] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('Could not load ' + src)); };
    document.head.appendChild(s);
  }));

  /* ================= settings ================= */
  const CARDS = [
    { id: 'hello', col: 'main', name: 'Hello card', desc: 'Greeting with today\'s follow-ups' },
    { id: 'newLeads', col: 'main', name: 'New leads', desc: 'Count with trend graph' },
    { id: 'orders', col: 'main', name: 'Orders won', desc: 'Count with trend graph' },
    { id: 'tiles', col: 'main', name: 'Key numbers', desc: 'Revenue, connect rate, conversion, open quotes' },
    { id: 'followups', col: 'main', name: 'Today\'s follow-ups', desc: 'Overdue and today\'s calls' },
    { id: 'map', col: 'main', name: 'Sales by state', desc: 'India map with top states' },
    { id: 'sources', col: 'main', name: 'Lead sources', desc: 'Leads per source' },
    { id: 'activity', col: 'main', name: 'Recent activity', desc: 'Latest updates and call notes' },
    { id: 'schedule', col: 'side', name: 'Follow-up schedule', desc: 'Next 5 days' },
    { id: 'target', col: 'side', name: 'Daily target', desc: 'Today\'s dials vs target' },
    { id: 'hot', col: 'side', name: 'Hot leads', desc: 'Open hot leads' },
    { id: 'pipeline', col: 'side', name: 'Pipeline', desc: 'Leads in each stage' }
  ];
  const DEFAULTS = {
    theme: 'light', bg: 'aurora', bgUrl: '', bgBlur: 0, bgDim: 0,
    glass: 62, glassBlur: 22, accent: '#2563EB', highlight: '#FF6A13',
    radius: 8, fontSize: 'normal', density: 'comfortable',
    cards: CARDS.map(c => ({ id: c.id, on: true })),
    mapMetric: 'revenue', amountFormat: 'short', period: 'month',
    revenueTarget: 0, quickDays: [1, 2, 5, 10, 20, 30],
    waTemplates: [
      { name: 'Catalogue', text: 'Hi {contact}, this is {me} from {company}. Sharing our cafe and office chair catalogue as discussed. Let me know which models you like.' },
      { name: 'Follow-up', text: 'Hi {contact}, just following up on the chairs for {business}. Shall I share the final quotation?' },
      { name: 'Quotation', text: 'Hi {contact}, please find the quotation for {business}. Happy to adjust the quantity or finish as per your need.' }
    ],
    company: 'Diya Seating Solutions', userName: 'Shivam', logoUrl: '', avatarUrl: '',
    autoLock: 15
  };
  const BGS = [['aurora', 'Aurora'], ['sunset', 'Sunset'], ['ocean', 'Ocean'], ['mint', 'Mint'], ['lavender', 'Lavender'], ['peach', 'Peach'], ['midnight', 'Midnight'], ['plain', 'Plain']];
  const ACCENTS = ['#2563EB', '#7C3AED', '#0EA5E9', '#059669', '#DB2777', '#0F172A'];
  const HIGHLIGHTS = ['#FF6A13', '#F59E0B', '#EF4444', '#EC4899', '#10B981', '#8B5CF6'];

  function mergeSettings(s) {
    const out = Object.assign({}, DEFAULTS, s || {});
    const have = (out.cards || []).filter(c => CARDS.some(k => k.id === c.id));
    CARDS.forEach(k => { if (!have.some(c => c.id === k.id)) have.push({ id: k.id, on: true }); });
    out.cards = have;
    if (!Array.isArray(out.waTemplates)) out.waTemplates = DEFAULTS.waTemplates;
    if (!Array.isArray(out.quickDays) || !out.quickDays.length) out.quickDays = DEFAULTS.quickDays;
    return out;
  }

  /* ================= state ================= */
  const CFG = window.DIYA_CONFIG || {};
  const S = {
    api: sess.get('demo', false) ? 'demo' : (CFG.apiUrl || store.get('api', '')),
    pin: store.get('pin', '') || sess.get('pin', ''),
    data: null,
    settings: mergeSettings(store.get('settings', {})),
    queue: store.get('queue', []),
    flushing: false, offline: false,
    draft: null, period: null, mapMetric: null,
    filter: 'all', search: '', stageFilter: '', stateFilter: '', selState: '',
    setTab: 'appearance',
    lastSync: 0, lastActive: Date.now(), busy: false, locked: true,
    pinEntry: ''
  };
  S.period = S.settings.period;
  S.mapMetric = S.settings.mapMetric;
  const isDemo = () => S.api === 'demo';
  const isMobile = () => window.matchMedia('(max-width: 1080px)').matches;

  /* ================= helpers ================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => Number(v) || 0;
  const trim1 = x => (Math.round(x * 10) / 10).toString();
  function money(v) {
    v = num(v);
    if (S.settings.amountFormat === 'full') return '₹' + Math.round(v).toLocaleString('en-IN');
    if (v >= 1e7) return '₹' + trim1(v / 1e7) + 'Cr';
    if (v >= 1e5) return '₹' + trim1(v / 1e5) + 'L';
    if (v >= 1e3) return '₹' + trim1(v / 1e3) + 'K';
    return '₹' + Math.round(v);
  }
  const pct = v => (num(v) * 100).toFixed(1) + '%';
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const fmtD = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? `${+m[3]} ${MON[+m[2] - 1]}` : ''; };
  const localISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = () => (S.data && S.data.serverToday) || localISO(new Date());
  const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return localISO(d); };
  const monday = s => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return localISO(d); };
  const nowStamp = () => { const d = new Date(); return localISO(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const cls = s => String(s || '').replace(/\s+/g, '');
  const COLORS = ['#2563EB', '#EF4444', '#A855F7', '#F59E0B', '#22C55E', '#06B6D4', '#EC4899', '#64748B'];
  const hashColor = s => { let h = 0; String(s).split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) | 0; }); return COLORS[Math.abs(h) % COLORS.length]; };
  const initials = s => String(s || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const interestColor = i => ({ Hot: '#EA580C', Warm: '#F59E0B', Cold: '#2563EB', 'Not interested': '#94A3B8' }[i] || '#94A3B8');
  function hexRgb(h) { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h || ''); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235]; }
  function mixHex(a, b, t) { const x = hexRgb(a), y = hexRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
  const waNumber = p => { let d = String(p || '').replace(/\D/g, ''); if (d.length === 10) d = '91' + d; return d; };
  const telLink = p => { const d = String(p || '').replace(/[^\d+]/g, ''); return d ? 'tel:' + d : ''; };
  function timeAgo(stamp) {
    if (!stamp) return '';
    const t = new Date(String(stamp).length > 10 ? stamp : stamp + 'T12:00');
    const m = Math.round((Date.now() - t.getTime()) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60);
    if (h < 24) return h + 'h ago';
    const d = Math.round(h / 24);
    return d === 1 ? 'yesterday' : d + ' days ago';
  }
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.className = 'toast'; }, 2600);
  }
  function progress(on) {
    const p = $('#progress');
    if (on) { p.className = 'progress'; void p.offsetWidth; p.className = 'progress on'; } else p.className = 'progress done';
  }

  /* ================= look ================= */
  function applyLook(s) {
    const h = document.documentElement;
    h.setAttribute('data-theme', s.theme);
    h.setAttribute('data-fs', s.fontSize);
    h.setAttribute('data-density', s.density);
    const st = h.style;
    st.setProperty('--accent', s.accent);
    st.setProperty('--hl', s.highlight);
    st.setProperty('--hl2', mixHex(s.highlight, '#B91C1C', .35));
    st.setProperty('--r', s.radius + 'px');
    st.setProperty('--r-sm', Math.max(0, s.radius - 2) + 'px');
    st.setProperty('--r-xs', Math.max(0, s.radius - 4) + 'px');
    st.setProperty('--glass-a', (num(s.glass) / 100).toFixed(2));
    st.setProperty('--glass-blur', s.glassBlur + 'px');
    st.setProperty('--bg-blur', s.bgBlur + 'px');
    st.setProperty('--bg-dim', (num(s.bgDim) / 100).toFixed(2));
    const bg = $('#bg');
    let preset = s.bg === 'custom' ? 'aurora' : s.bg;
    if (s.theme === 'dark' && preset !== 'midnight' && preset !== 'plain' && s.bg !== 'custom') preset = 'midnight';
    if (s.bg === 'custom' && s.bgUrl) {
      bg.className = 'bg-custom';
      bg.style.backgroundImage = `url("${String(s.bgUrl).replace(/"/g, '')}")`;
    } else {
      bg.className = 'bg-' + preset;
      bg.style.backgroundImage = '';
    }
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = s.theme === 'dark' ? '#0B0E15' : '#E9EEF6';
    store.set('settings', s);
  }

  /* ================= API ================= */
  function api(action, data, opt) {
    opt = opt || {};
    if (isDemo()) return window.DemoAPI(action, data);
    if (!S.api) return Promise.reject(new Error('Server URL is not set. Tap "Server setup".'));
    return fetch(S.api, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ pin: opt.pin || S.pin, action, data: data || {}, light: !!opt.light })
    }).then(r => { if (!r.ok) throw new Error('Server error ' + r.status); return r.json(); }, () => { const e = new Error('No internet'); e.net = true; throw e; })
      .then(res => {
        if (!res.ok) { const e = new Error(res.error || 'Something went wrong'); e.auth = !!res.auth; e.conflict = !!res.conflict; throw e; }
        return res;
      });
  }
  function cacheData() { if (!isDemo() && S.data) store.set('cache', S.data); }
  const markSrv = l => { if (l) l._srv = l.updatedAt || ''; return l; };
  function applyData(res) {
    (res.leads || []).forEach(markSrv);
    if (!res.activities) res.activities = (S.data && S.data.activities) || [];
    if (!res.lists) res.lists = {};
    S.data = res;
    S.lastSync = Date.now();
    if (res.settings && !S.draft) S.settings = mergeSettings(res.settings);
    S.queue.forEach(applyLocal); // pending changes ko naye data pe dobara lagao
    applyLook(S.draft ? mergeSettings(S.draft) : S.settings);
    cacheData();
  }
  function sync(silent) {
    if (S.busy || S.locked) return Promise.resolve();
    if (S.queue.length) { processQueue(); return Promise.resolve(); }
    S.busy = true;
    document.querySelectorAll('[data-act=sync]').forEach(b => b.classList.add('spin'));
    if (!silent) progress(true);
    return api('bootstrap').then(res => { S.offline = false; applyData(res); render(); })
      .catch(e => {
        if (e.auth) { forgetPin(); showLock(e.message); }
        else if (e.net) { S.offline = true; renderStatus(); if (!silent) toast('You are offline. Showing saved data.', true); }
        else toast('Sync failed: ' + e.message, true);
      })
      .finally(() => {
        S.busy = false;
        document.querySelectorAll('[data-act=sync]').forEach(b => b.classList.remove('spin'));
        progress(false);
      });
  }
  // Blocking save (platforms, daily, lists)
  function write(action, data, okMsg) {
    progress(true);
    return api(action, data).then(res => {
      if (res.leads) applyData(res);
      render();
      if (okMsg) toast(okMsg);
      return res;
    }).catch(e => { toast(e.net ? 'No internet. Try again when online.' : 'Not saved: ' + e.message, true); throw e; })
      .finally(() => progress(false));
  }

  /* ================= instant saves + offline queue ================= */
  function applyLocal(op) {
    if (!S.data) return;
    const L = S.data.leads || (S.data.leads = []);
    if (op.action === 'saveLead') {
      const d = op.data;
      let l = L.find(x => String(x.id) === String(d.id));
      if (!l) { l = { id: d.id, date: d.date || today() }; L.push(l); }
      Object.keys(d).forEach(k => { if (k[0] !== '_' && k !== 'fuStatus' && k !== 'channels' && k !== 'dedupeKey') l[k] = d[k]; });
      l.updatedAt = op.at || nowStamp();
    } else if (op.action === 'logActivity') {
      const A = S.data.activities || (S.data.activities = []);
      if (!A.some(a => a.id === op.data.activity.id)) A.push(Object.assign({}, op.data.activity));
      if (op.data.lead) applyLocal({ action: 'saveLead', data: op.data.lead, at: op.at });
    } else if (op.action === 'deleteActivity') {
      S.data.activities = (S.data.activities || []).filter(a => a.id !== op.data.id);
      S.deletedActs = S.deletedActs || {};
      S.deletedActs[op.data.id] = 1;
    } else if (op.action === 'deleteLead') {
      S.data.leads = L.filter(x => String(x.id) !== String(op.data.id));
    } else if (op.action === 'saveSettings') {
      if (!S.draft) S.settings = mergeSettings(op.data.settings);
    }
  }
  function enqueue(action, data, okMsg) {
    const op = { action, data, at: nowStamp(), msg: okMsg };
    S.queue.push(op);
    store.set('queue', S.queue);
    applyLocal(op);
    cacheData();
    render();
    if (okMsg) toast(okMsg);
    processQueue();
  }
  function nextLeadId() {
    const max = (S.data.leads || []).reduce((a, l) => { const m = /^L(\d+)$/.exec(l.id || ''); return m ? Math.max(a, +m[1]) : a; }, 0);
    return 'L' + String(max + 1).padStart(4, '0');
  }
  function processQueue() {
    if (S.flushing || !S.queue.length || S.locked) { renderStatus(); return; }
    S.flushing = true;
    renderStatus();
    const op = S.queue[0];
    // Conflict check: server ko batao humne kis version ko edit kiya tha
    const ld = op.action === 'saveLead' ? op.data : op.action === 'logActivity' ? op.data.lead : null;
    if (ld && !ld._create) { const cur = findLead(ld.id); if (cur && cur._srv) ld._base = cur._srv; }
    api(op.action, op.data, { light: true }).then(res => {
      S.offline = false;
      S.queue.shift();
      store.set('queue', S.queue);
      if (res.leads) { applyData(res); }
      else {
        if (res.serverToday) S.data.serverToday = res.serverToday;
        if (op.action === 'logActivity' && res.activity) {
          const A = S.data.activities || (S.data.activities = []);
          const i = A.findIndex(a => a.id === res.activity.id);
          if (i > -1) A[i] = res.activity; else A.push(res.activity);
          const la = (S.leadActs || {})[res.activity.leadId];
          if (la && !la.some(a => a.id === res.activity.id)) la.push(res.activity);
        }
        if ((op.action === 'saveLead' || op.action === 'logActivity') && res.lead) {
          markSrv(res.lead);
          const oldId = (op.action === 'saveLead' ? op.data : op.data.lead).id;
          if (res.savedId && res.savedId !== oldId) S.queue.forEach(q => { if (q.data && q.data.id === oldId) q.data.id = res.savedId; });
          const L = S.data.leads;
          const i = L.findIndex(x => String(x.id) === String(oldId));
          if (i > -1) L[i] = res.lead; else L.push(res.lead);
          S.queue.forEach(q => { if ((q.action === 'saveLead' && q.data.id === res.lead.id) || (q.action === 'logActivity' && q.data.lead && q.data.lead.id === res.lead.id)) applyLocal(q); });
        }
        if (op.action === 'saveSettings' && res.settings && !S.draft) S.settings = mergeSettings(res.settings);
        S.lastSync = Date.now();
        cacheData();
      }
      S.flushing = false;
      if (!S.queue.length) render(); else renderStatus();
      processQueue();
    }).catch(e => {
      S.flushing = false;
      if (e.auth) { forgetPin(); showLock(e.message); return; }
      if (e.net) { S.offline = true; renderStatus(); setTimeout(processQueue, 15000); return; }
      S.queue.shift(); // server ne mana kiya: is change ko chhodo aur sheet se dobara lo
      store.set('queue', S.queue);
      if (e.conflict) { S.queue = S.queue.filter(q => !((q.action === 'saveLead' && q.data.id === (ld || {}).id) || (q.action === 'logActivity' && q.data.lead && q.data.lead.id === (ld || {}).id))); store.set('queue', S.queue); }
      toast((e.conflict ? 'Not saved: ' : 'Not saved: ') + e.message, true);
      if (!S.queue.length) sync(true); else processQueue();
    });
  }
  window.addEventListener('online', () => { S.offline = false; processQueue(); });
  function renderStatus() {
    const n = S.queue.length;
    const html = n ? (S.offline ? `<span class="save-chip off"><span class="dotc"></span>Offline · ${n} waiting</span>` : `<span class="save-chip saving"><span class="dotc"></span>Saving ${n > 1 ? n + '...' : '...'}</span>`)
      : `<span class="save-chip ok"><span class="dotc"></span>${isDemo() ? 'Demo' : 'Saved'}</span>`;
    document.querySelectorAll('.status-slot').forEach(el => { el.innerHTML = html; });
  }

  /* ================= PIN / lock ================= */
  function forgetPin() { S.pin = ''; store.del('pin'); sess.del('pin'); }
  function showLock(msg) {
    S.locked = true;
    S.pinEntry = '';
    closeModal();
    $('#app').classList.add('hidden');
    $('#lock').classList.remove('hidden');
    const s = S.settings;
    $('#lockTitle').textContent = s.company || 'Diya CRM';
    $('#lockLogo').innerHTML = s.logoUrl ? `<img src="${esc(s.logoUrl)}" alt="">` : esc(initials(s.company || 'D').slice(0, 1));
    const needServer = !S.api && !isDemo();
    $('#serverForm').classList.toggle('hidden', !needServer);
    $('#serverBtn').classList.toggle('hidden', !!CFG.apiUrl);
    $('#apiUrl').value = CFG.apiUrl ? '' : store.get('api', '');
    $('#lockSub').textContent = needServer ? 'First time: paste your Apps Script URL below' : (S.pin ? 'Locked. Enter your PIN' : 'Enter your PIN to continue');
    $('#rememberWrap').classList.toggle('hidden', !!S.pin);
    $('#lockErr').textContent = msg || '';
    drawDots();
  }
  function drawDots() {
    const n = Math.max(4, S.pinEntry.length);
    $('#pinDots').innerHTML = Array.from({ length: n }, (_, i) => `<span class="${i < S.pinEntry.length ? 'on' : ''}"></span>`).join('');
  }
  function buildKeypad() {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'ok'];
    $('#keypad').innerHTML = keys.map(k => k === 'back' ? `<button type="button" data-key="back" aria-label="Delete">${I('back')}</button>`
      : k === 'ok' ? `<button type="button" class="k-ok" data-key="ok" aria-label="Enter">${I('check')}</button>`
        : `<button type="button" data-key="${k}">${k}</button>`).join('');
  }
  function pinKey(k) {
    if (k === 'back') S.pinEntry = S.pinEntry.slice(0, -1);
    else if (k === 'ok') return submitPin();
    else if (/^\d$/.test(k) && S.pinEntry.length < 8) S.pinEntry += k;
    $('#lockErr').textContent = '';
    drawDots();
    if (S.pin && S.pinEntry.length === String(S.pin).length) submitPin();
  }
  function shake(msg) {
    const d = $('#pinDots');
    d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
    $('#lockErr').textContent = msg;
    S.pinEntry = '';
    drawDots();
  }
  function submitPin() {
    const entry = S.pinEntry;
    if (entry.length < 4) return shake('PIN must be at least 4 digits');
    if (S.pin) {
      if (entry === String(S.pin)) return unlock();
      return shake('Wrong PIN');
    }
    progress(true);
    $('#lockErr').textContent = 'Checking...';
    api('bootstrap', {}, { pin: entry }).then(res => {
      S.pin = entry;
      if ($('#remember').checked) store.set('pin', entry); else sess.set('pin', entry);
      applyData(res);
      unlock();
    }).catch(e => shake(e.message)).finally(() => progress(false));
  }
  function unlock() {
    S.locked = false;
    S.lastActive = Date.now();
    $('#lock').classList.add('hidden');
    $('#app').classList.remove('hidden');
    $('#demoBar').classList.toggle('hidden', !isDemo());
    if (!location.hash) history.replaceState(null, '', '#dashboard');
    render();
    if (S.queue.length) processQueue();
    else if (!S.data || Date.now() - S.lastSync > 30000) sync(!!S.data);
  }
  function lockNow() { if (!S.locked) showLock(); }
  function logout() {
    forgetPin();
    sess.del('demo');
    S.data = null;
    S.queue = []; store.del('queue');
    S.api = CFG.apiUrl || store.get('api', '');
    store.del('cache');
    showLock();
  }
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { S.lastActive = Date.now(); }, { passive: true }));
  setInterval(() => {
    const mins = num(S.settings.autoLock);
    if (!S.locked && mins > 0 && !isDemo() && Date.now() - S.lastActive > mins * 60000) lockNow();
  }, 20000);

  /* ================= computations ================= */
  const leads = () => (S.data && S.data.leads) || [];
  const isOpen = l => l.stage !== 'Won' && l.stage !== 'Lost';
  function fuOf(l) {
    if (!isOpen(l)) return 'Closed';
    if (!l.nextFollowUp) return 'No date';
    const t = today();
    return l.nextFollowUp < t ? 'Overdue' : l.nextFollowUp === t ? 'Today' : 'Upcoming';
  }
  function ranges(period) {
    const t = today();
    if (period === 'month') {
      const cur = [t.slice(0, 8) + '01', t];
      const pe = addDays(cur[0], -1);
      return { cur, prev: [pe.slice(0, 8) + '01', pe], label: 'vs last month' };
    }
    if (period === '30d') return { cur: [addDays(t, -29), t], prev: [addDays(t, -59), addDays(t, -30)], label: 'vs previous 30 days' };
    return { cur: ['0000-00-00', '9999-12-31'], prev: null, label: 'all time' };
  }
  const inR = (d, r) => !!d && r && d >= r[0] && d <= r[1];
  const change = (c, p) => (p ? (c - p) / p : (c ? 1 : 0));
  const leadValue = l => (l.stage === 'Won' ? num(l.orderValue) : num(l.quote));

  function compute() {
    const L = leads();
    const R = ranges(S.period);
    const won = l => l.stage === 'Won';
    const pick = r => {
      const ls = L.filter(l => inR(l.date, r));
      const os = L.filter(l => won(l) && inR(l.orderDate, r));
      return { leads: ls, orders: os, revenue: os.reduce((a, l) => a + num(l.orderValue), 0) };
    };
    const cur = pick(R.cur);
    const prev = R.prev ? pick(R.prev) : null;
    const t = today();
    const days = Array.from({ length: 30 }, (_, i) => addDays(t, i - 29));
    const pl = cur.leads;
    const called = pl.filter(l => l.callStatus && l.callStatus !== 'Not called').length;
    const connected = pl.filter(l => l.interest).length;
    const st = {};
    const add = (name, k, v) => {
      if (!name) return;
      st[name] = st[name] || { name, leads: 0, orders: 0, revenue: 0, pLeads: 0, pOrders: 0, pRevenue: 0 };
      st[name][k] += v;
    };
    cur.leads.forEach(l => add(l.state, 'leads', 1));
    cur.orders.forEach(l => { add(l.state, 'orders', 1); add(l.state, 'revenue', num(l.orderValue)); });
    if (prev) {
      prev.leads.forEach(l => add(l.state, 'pLeads', 1));
      prev.orders.forEach(l => { add(l.state, 'pOrders', 1); add(l.state, 'pRevenue', num(l.orderValue)); });
    }
    const sources = {};
    pl.forEach(l => { const k = l.source || 'Other'; sources[k] = (sources[k] || 0) + 1; });
    return {
      R, cur, prev,
      sparkLeads: days.map(d => L.filter(l => l.date === d).length),
      sparkOrders: days.map(d => L.filter(l => won(l) && l.orderDate === d).length),
      connectRate: called ? connected / called : 0, called, connected,
      conversion: pl.length ? pl.filter(won).length / pl.length : 0,
      openQuotes: L.filter(l => l.stage === 'Quotation sent' || l.stage === 'Negotiation').reduce((a, l) => a + num(l.quote), 0),
      states: st,
      sources: Object.entries(sources).sort((a, b) => b[1] - a[1]),
      overdue: L.filter(l => fuOf(l) === 'Overdue'),
      dueToday: L.filter(l => fuOf(l) === 'Today')
    };
  }

  /* ================= shell ================= */
  const NAV = [
    ['dashboard', 'Overview', 'grid'],
    ['leads', 'Leads', 'users'],
    ['followups', 'Follow-ups', 'bell'],
    ['pipeline', 'Pipeline', 'kanban'],
    ['states', 'Sales by state', 'map'],
    ['channels', 'Channels', 'chat'],
    ['analytics', 'Analytics', 'bars'],
    ['platforms', 'Social & ads', 'megaphone'],
    ['daily', 'Daily Log', 'calendar'],
    ['settings', 'Settings', 'gear']
  ];
  const MOB_NAV = ['dashboard', 'leads', 'followups', 'pipeline'];
  const currentView = () => {
    const h = decodeURIComponent(location.hash.replace('#', ''));
    if (h.startsWith('lead/')) { S.leadId = h.slice(5); return 'lead'; }
    return NAV.some(n => n[0] === h) ? h : 'dashboard';
  };
  const dueCount = () => leads().filter(l => ['Overdue', 'Today'].includes(fuOf(l))).length;
  function avatarHTML(extra) {
    const s = S.settings;
    return s.avatarUrl ? `<span class="av ${extra || ''}"><img src="${esc(s.avatarUrl)}" alt=""></span>`
      : `<span class="av ${extra || ''}" style="background:${hashColor(s.userName)}">${esc(initials(s.userName))}</span>`;
  }
  function logoHTML() {
    const s = S.settings;
    return `<span class="brand-mark">${s.logoUrl ? `<img src="${esc(s.logoUrl)}" alt="">` : esc(initials(s.company).slice(0, 1) || 'D')}</span>`;
  }
  const themeBtn = cls2 => `<button class="${cls2 || 'ibtn'}" data-act="theme" data-tip="${S.settings.theme === 'dark' ? 'Light mode' : 'Dark mode'}" aria-label="Toggle dark mode">${I(S.settings.theme === 'dark' ? 'sun' : 'moon')}</button>`;
  function renderShell() {
    const v = currentView();
    const due = dueCount();
    const s = S.settings;
    const badge = id => (id === 'followups' && due ? `<span class="badge">${due}</span>` : '');
    const link = n => `<a href="#${n[0]}" class="${v === n[0] || (v === 'lead' && n[0] === 'leads') ? 'on' : ''}" data-tip="${n[1]}" aria-label="${n[1]}">${I(n[2])}${badge(n[0])}</a>`;
    $('#side').innerHTML = `<a href="#dashboard" data-tip="${esc(s.company)}">${logoHTML()}</a>
      <nav class="rail">${NAV.filter(n => n[0] !== 'settings').map(link).join('')}</nav>
      <div class="rail rail-bottom"><span class="sep"></span>${themeBtn('')}${link(NAV.find(n => n[0] === 'settings'))}<a href="#settings" data-tip="${esc(s.userName)}" aria-label="Profile">${avatarHTML()}</a></div>`;
    const bell = `<a class="ibtn" href="#followups" title="Follow-ups">${I('bell')}${due ? `<span class="dot">${due}</span>` : ''}</a>`;
    $('#topRight').innerHTML = `<span class="status-slot"></span><button class="ibtn" data-act="sync" title="Sync">${I('sync')}</button>${themeBtn()}${bell}
      <button class="btn orange" data-act="new-lead">${I('plus')} New lead</button>
      <a class="profile" href="#settings">${avatarHTML('lg')}<span class="pt"><small>${esc(s.company)}</small><b>${esc(s.userName)}</b></span></a>`;
    $('#mobTop').innerHTML = `<a class="brand" href="#dashboard">${logoHTML()}<span class="bt">${esc(s.company)}</span></a>
      <div style="display:flex;gap:8px;align-items:center"><span class="status-slot"></span>${themeBtn()}${bell}</div>`;
    const moreOn = !MOB_NAV.includes(v) && v !== 'lead';
    $('#bottomnav').innerHTML = MOB_NAV.map(id => { const n = NAV.find(x => x[0] === id); return `<a href="#${id}" class="${v === id || (v === 'lead' && id === 'leads') ? 'on' : ''}">${I(n[2])}<span>${n[1]}</span>${badge(id)}</a>`; }).join('') +
      `<button class="${moreOn ? 'on' : ''}" data-act="more">${I('more')}<span>More</span></button>`;
    const gs = $('#globalSearch');
    if (document.activeElement !== gs) gs.value = S.search;
    renderStatus();
  }

  function skeleton() {
    const blk = h => `<div class="glass card skel" style="min-height:${h}px"><div class="skel-line" style="width:40%"></div><div class="skel-line" style="width:70%"></div><div class="skel-line" style="width:55%"></div></div>`;
    return `<div class="page-h"><div><h1>Loading...</h1><p>Getting the latest data from your sheet</p></div></div><div class="row3">${blk(140)}${blk(140)}${blk(140)}</div><div class="tiles">${blk(110)}${blk(110)}${blk(110)}${blk(110)}</div>${blk(260)}`;
  }

  function render() {
    if (S.locked) return;
    hideTip();
    renderShell();
    const el = $('#view');
    if (!S.data) { el.innerHTML = skeleton(); return; }
    const v = currentView();
    const views = { lead: viewLead, channels: viewChannels, analytics: viewAnalytics, dashboard: viewDashboard, leads: viewLeads, followups: viewFollowups, pipeline: viewPipeline, states: viewStates, platforms: viewPlatforms, daily: viewDaily, settings: viewSettings };
    el.innerHTML = views[v]();
    paintIcons(el);
  }
  const periodSeg = () => `<div class="period">${[['month', 'This month'], ['30d', '30 days'], ['all', 'All time']].map(p => `<button data-period="${p[0]}" class="${S.period === p[0] ? 'on' : ''}">${p[1]}</button>`).join('')}</div>`;
  const metricSeg = () => `<div class="period">${METRICS.map(x => `<button data-metric="${x[0]}" class="${S.mapMetric === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>`;

  /* ================= overview ================= */
  function viewDashboard() {
    const c = compute();
    const order = col => S.settings.cards.filter(x => x.on !== false && (CARDS.find(k => k.id === x.id) || {}).col === col).map(x => x.id);
    const dt = new Date(today() + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const head = `<div class="page-h"><div><h1>Overview</h1><p>${esc(dt)}</p></div>${periodSeg()}</div>`;
    const R = {
      hello: () => cardHello(c),
      newLeads: () => cardKpi('New leads', c.cur.leads.length, c.prev ? c.prev.leads.length : null, c.sparkLeads, c.R.label),
      orders: () => cardKpi('Orders won', c.cur.orders.length, c.prev ? c.prev.orders.length : null, c.sparkOrders, c.R.label),
      tiles: () => cardTiles(c), followups: () => cardFollowups(c), map: () => cardMap(c), sources: () => cardSources(c), activity: () => cardActivity(),
      schedule: () => cardSchedule(), target: () => cardTarget(), hot: () => cardHot(), pipeline: () => cardPipeline()
    };
    const top3 = ['hello', 'newLeads', 'orders'];
    const build = ids => {
      const out = [];
      let row = [];
      const flush = () => { if (row.length) { out.push(`<div class="row3" style="grid-template-columns:repeat(${row.length},minmax(0,1fr))">${row.join('')}</div>`); row = []; } };
      ids.forEach(id => { if (top3.includes(id) && !isMobile()) row.push(R[id]()); else { flush(); out.push(R[id]()); } });
      flush();
      return out.join('');
    };
    if (isMobile()) {
      const m = order('main'), sd = order('side');
      return head + `<div class="col">${build(m.slice(0, 5))}${build(sd.slice(0, 1))}${build(m.slice(5))}${build(sd.slice(1))}</div>`;
    }
    return head + `<div class="dash"><div class="col">${build(order('main'))}</div><div class="col">${build(order('side'))}</div></div>`;
  }

  function cardHello(c) {
    const n = c.overdue.length + c.dueToday.length;
    return `<div class="glass hero" id="card-hello"><div class="orb"></div>
      <div class="frost"><h2>Hello ${esc(S.settings.userName)}</h2>
        <p>${n ? `${c.overdue.length ? c.overdue.length + ' overdue, ' : ''}${c.dueToday.length} due today` : 'No follow-ups pending. Time to add new leads.'}</p>
        <div class="hero-num">${n}<small>calls</small></div>
        <a class="go" href="#followups">Start ${I('arrowR')}</a></div></div>`;
  }
  function spark(vals, color) {
    const W = 96, H = 40, max = Math.max(1, ...vals), n = vals.length;
    const pts = vals.map((v, i) => [i / (n - 1) * W, H - 4 - (v / max) * (H - 8)]);
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1], p1 = pts[i], mx = ((p0[0] + p1[0]) / 2).toFixed(1);
      d += ` C${mx},${p0[1].toFixed(1)} ${mx},${p1[1].toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
    }
    return `<svg class="spark" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  }
  function cardKpi(label, cur, prev, sp, cmpLabel) {
    const ch = prev === null ? null : change(cur, prev);
    const color = ch === null ? S.settings.accent : ch >= 0 ? '#16A34A' : '#E5383B';
    return `<div class="glass card kpi"><span class="cap">${label}</span>${spark(sp, color)}
      <div class="v">${cur}</div>
      <div class="foot"><span>${ch === null ? 'All time' : 'Trend ' + cmpLabel}</span>${ch === null ? '' : `<span class="${ch >= 0 ? 'up' : 'down'}">${ch >= 0 ? '+' : ''}${(ch * 100).toFixed(1)}%</span>`}</div></div>`;
  }
  function cardTiles(c) {
    const tgt = num(S.settings.revenueTarget);
    const p = tgt && S.period === 'month' ? Math.min(100, Math.round(c.cur.revenue / tgt * 100)) : null;
    const revCh = c.prev ? change(c.cur.revenue, c.prev.revenue) : null;
    const tile = (icon, label, val, sub, hl) => `<div class="glass card tile${hl ? ' hl' : ''}"><div class="row"><span class="ico">${I(icon)}</span><span class="cap">${label}</span></div><div class="v">${val}</div>${sub}</div>`;
    const revSub = p !== null ? `<div class="bar-target"><span style="width:${p}%"></span></div><div class="s">${p}% of ${money(tgt)} target</div>`
      : `<div class="s">${revCh === null ? 'Won orders, all time' : `<span class="${revCh >= 0 ? 'up' : 'down'}">${revCh >= 0 ? '↑' : '↓'} ${Math.abs(revCh * 100).toFixed(1)}%</span> ${c.R.label}`}</div>`;
    return `<div class="tiles">${tile('rupee', 'Revenue', money(c.cur.revenue), revSub, true)}
      ${tile('target', 'Connect rate', pct(c.connectRate), `<div class="s">${c.connected} of ${c.called} called</div>`)}
      ${tile('trend', 'Conversion', pct(c.conversion), '<div class="s">Won / leads added</div>')}
      ${tile('file', 'Open quotes', money(c.openQuotes), '<div class="s">Quotation + negotiation</div>')}</div>`;
  }
  function cardFollowups(c) {
    const list = c.overdue.concat(c.dueToday).sort((a, b) => String(a.nextFollowUp).localeCompare(String(b.nextFollowUp)));
    return `<div class="glass card"><div class="card-h"><span class="cap">Today's follow-ups · ${list.length}</span><a class="more" href="#followups">Full list ${I('chevR')}</a></div>
      ${list.length ? (isMobile() ? `<div class="mini-list">${list.slice(0, 6).map(l => `<div class="it" data-act="call-done" data-id="${esc(l.id)}"><span class="dotc" style="background:${fuOf(l) === 'Overdue' ? '#E5383B' : '#F59E0B'}"></span><span>${esc(l.business)}</span><em>${fuOf(l) === 'Overdue' ? fmtD(l.nextFollowUp) : 'Today'}</em></div>`).join('')}</div>`
        : `<div class="tbl-wrap capped">${leadTable(list, true)}</div>`) : '<div class="empty">No calls due today.</div>'}</div>`;
  }
  function cardActivity() {
    const L = leads().filter(l => l.updatedAt).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 6);
    return `<div class="glass card"><div class="card-h"><span class="cap">Recent activity</span><a class="more" href="#leads">See all ${I('chevR')}</a></div>
      ${L.length ? `<div class="feed">${L.map(l => {
        const note = String(l.notes || '').split(' | ')[0] || `${l.stage || 'New'}${l.interest ? ' · ' + l.interest : ''}${l.callStatus ? ' · ' + l.callStatus : ''}`;
        return `<div class="feed-item" data-act="open-lead" data-id="${esc(l.id)}"><b>${esc(l.business)}</b><p>${esc(note)}</p><span class="t">${esc(timeAgo(l.updatedAt))}<span class="dotc" style="background:${fuOf(l) === 'Overdue' ? '#E5383B' : interestColor(l.interest)}"></span></span></div>`;
      }).join('')}</div>` : '<div class="empty">Updates you make will show up here.</div>'}</div>`;
  }
  function niceMax(v) { if (v <= 4) return 4; const p = Math.pow(10, Math.floor(Math.log10(v))); const m = Math.ceil(v / p); return (m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
  function cardSources(c) {
    const rows = c.sources.slice(0, 6);
    if (c.sources.length > 6) rows.push(['Others', c.sources.slice(6).reduce((a, x) => a + x[1], 0)]);
    const max = niceMax(Math.max(1, ...rows.map(r => r[1])));
    return `<div class="glass card"><div class="card-h"><span class="cap">Lead sources</span><a class="more" href="#platforms">Platforms ${I('chevR')}</a></div>
      ${rows.length ? `<div class="breakdown"><div class="thinbars"><div class="ax">${[1, .75, .5, .25, 0].map(f => `<div style="top:${(1 - f) * 100}%"><span>${Math.round(max * f)}</span></div>`).join('')}</div>
        ${rows.map((r, i) => `<div class="b" title="${esc(r[0])}: ${r[1]}" style="height:${r[1] / max * 100}%;background:${COLORS[i % COLORS.length]}"></div>`).join('')}</div>
        <div class="legend">${rows.map((r, i) => `<div><span class="dotc" style="background:${COLORS[i % COLORS.length]}"></span><span>${esc(r[0])}</span><b>${r[1]}</b></div>`).join('')}</div></div>`
        : '<div class="empty">No leads in this period.</div>'}</div>`;
  }

  /* ---------- map ---------- */
  const METRICS = [['revenue', 'Revenue'], ['orders', 'Orders'], ['leads', 'Leads']];
  function mapSVG(c, opts) {
    opts = opts || {};
    const map = window.INDIA_MAP;
    if (!map) {
      loadScript('india-map.js').then(render).catch(() => {});
      return '<div class="skel" style="height:360px;border-radius:var(--r-sm);background:var(--line)"></div>';
    }
    const m = S.mapMetric;
    const ranked = Object.values(c.states).filter(s => s[m] > 0).sort((a, b) => b[m] - a[m]);
    const max = ranked.length ? ranked[0][m] : 0;
    const top = ranked[0] ? ranked[0].name : '';
    const acc = hexRgb(S.settings.accent);
    const base = S.settings.theme === 'dark' ? 'rgba(148,163,184,.16)' : 'rgba(148,163,184,.26)';
    const fill = name => {
      const s = c.states[name];
      if (name === top) return S.settings.highlight;
      if (!s || !s[m]) return base;
      return `rgba(${acc},${(.25 + .6 * Math.sqrt(s[m] / max)).toFixed(2)})`;
    };
    const classes = n => [n === top ? 'top' : '', opts.sel === n ? 'sel' : ''].filter(Boolean).join(' ');
    return `<svg viewBox="${map.viewBox}" role="img" aria-label="India sales map">${Object.keys(map.states).map(n => `<path d="${map.states[n]}" data-state="${esc(n)}" fill="${fill(n)}"${classes(n) ? ` class="${classes(n)}"` : ''}/>`).join('')}</svg>
      <div class="map-legend"><span>Less</span><span class="grad" style="background:linear-gradient(90deg,rgba(${acc},.25),rgba(${acc},.85))"></span><span>More</span><span class="dotc" style="background:var(--hl);border-radius:2px"></span><span>Top</span></div>`;
  }
  function rankedStates(c) { const m = S.mapMetric; return Object.values(c.states).filter(s => s[m] > 0).sort((a, b) => b[m] - a[m]); }
  const fmtMetric = v => (S.mapMetric === 'revenue' ? money(v) : String(v));
  function stateRankTable(c, limit) {
    const m = S.mapMetric;
    const ranked = rankedStates(c);
    if (!ranked.length) return `<div class="empty">No ${m === 'leads' ? 'leads' : 'won orders'} with a state in this period.<br>Pick the State on each lead to fill the map.</div>`;
    const prevKey = 'p' + m[0].toUpperCase() + m.slice(1);
    const total = ranked.reduce((a, x) => a + x[m], 0);
    return `<table><thead><tr><th>#</th><th>State</th><th class="num">${METRICS.find(x => x[0] === m)[1]}</th><th class="num">${c.prev ? 'Change' : 'Share'}</th></tr></thead><tbody>
      ${ranked.slice(0, limit).map((s, i) => {
        const ch = c.prev && (s[m] || s[prevKey]) ? change(s[m], s[prevKey]) : null;
        return `<tr class="clickable" data-act="open-state" data-state="${esc(s.name)}"><td><span class="rank${i === 0 ? ' r1' : ''}">${i + 1}</span></td><td><span class="nm">${esc(s.name)}</span><div class="sub">${plural(s.leads, 'lead')} · ${plural(s.orders, 'order')}</div></td><td class="num"><b>${fmtMetric(s[m])}</b></td>
          <td class="num">${ch === null ? (total ? Math.round(s[m] / total * 100) + '%' : '') : `<span class="${ch >= 0 ? 'up' : 'down'}">${ch >= 0 ? '↑' : '↓'} ${Math.abs(ch * 100).toFixed(1)}%</span>`}</td></tr>`;
      }).join('')}</tbody></table>`;
  }
  function cardMap(c) {
    return `<div class="glass card"><div class="card-h"><span class="cap">${I('map')} Sales by state</span>${metricSeg()}</div>
      <div class="mapgrid"><div class="map-box">${mapSVG(c)}</div><div>${stateRankTable(c, 6)}<div style="margin-top:10px"><a class="more" href="#states" style="font-size:12.5px;color:var(--accent);font-weight:600">Open state report ${I('chevR')}</a></div></div></div></div>`;
  }
  function stateInfo(name) {
    const s = compute().states[name] || { leads: 0, orders: 0, revenue: 0 };
    return `<b>${esc(name)}</b><div><span class="muted">Leads</span><span>${s.leads}</span></div><div><span class="muted">Orders</span><span>${s.orders}</span></div><div><span class="muted">Revenue</span><span>${money(s.revenue)}</span></div>`;
  }
  function showTip(name, x, y, pinned) {
    const tip = $('#mapTip');
    tip.innerHTML = stateInfo(name) + (pinned ? `<button class="btn line sm" data-act="open-state" data-state="${esc(name)}">State report ${I('arrowR')}</button>` : '');
    tip.classList.remove('hidden');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.min(window.innerWidth - w - 8, Math.max(8, x + 14)) + 'px';
    tip.style.top = Math.min(window.innerHeight - h - 8, Math.max(8, y + 14)) + 'px';
    tip.dataset.pinned = pinned ? '1' : '';
  }
  function hideTip() { const t = $('#mapTip'); if (t) { t.classList.add('hidden'); t.dataset.pinned = ''; } }

  /* ---------- side cards ---------- */
  function schedItem(l) {
    return `<div class="sched-item" data-act="call-done" data-id="${esc(l.id)}"><span class="bar" style="background:${interestColor(l.interest)}"></span><div><b>${esc(l.business)}</b><span>${esc([l.contact, l.city].filter(Boolean).join(' · ') || l.stage)}</span></div></div>`;
  }
  function cardSchedule() {
    const t = today();
    const L = leads().filter(isOpen);
    const overdue = L.filter(l => l.nextFollowUp && l.nextFollowUp < t);
    const more = n => `<a class="muted" href="#followups" style="font-size:12px">+${n} more</a>`;
    let html = '';
    if (overdue.length) html += '<div class="sched-day" style="color:var(--red)">Overdue</div>' + overdue.slice(0, 3).map(schedItem).join('') + (overdue.length > 3 ? more(overdue.length - 3) : '');
    for (let i = 0; i < 5; i++) {
      const d = addDays(t, i);
      const items = L.filter(l => l.nextFollowUp === d);
      if (!items.length) continue;
      const dd = new Date(d + 'T00:00:00');
      html += `<div class="sched-day">${i === 0 ? 'Today' : DOW[dd.getDay()] + ' ' + dd.getDate()}</div>` + items.slice(0, 3).map(schedItem).join('') + (items.length > 3 ? more(items.length - 3) : '');
    }
    return `<div class="glass card"><div class="card-h"><span class="cap">Follow-up schedule</span><button class="plus" data-act="new-lead" title="New lead">${I('plus')}</button></div>${html || '<div class="empty">Nothing planned for the next 5 days.</div>'}</div>`;
  }
  function cardTarget() {
    const r = (S.data.daily || []).find(x => x.date === today()) || {};
    const tgt = num(S.data.lists.dialTarget);
    const p = tgt ? Math.min(100, Math.round(num(r.dials) / tgt * 100)) : 0;
    return `<div class="glass card"><div class="card-h"><span class="cap">Daily target</span><a class="more" href="#daily">Log ${I('chevR')}</a></div>
      <div class="ring" style="--p:${p}"><div><div><b>${num(r.dials)}</b><span>of ${tgt} dials</span></div></div></div>
      <div style="display:flex;justify-content:space-around;font-size:12.5px;text-align:center"><div><b>${num(r.connected)}</b><div class="muted">Connected</div></div><div><b>${num(r.catalogs)}</b><div class="muted">Catalogs</div></div><div><b>${num(r.orders)}</b><div class="muted">Orders</div></div></div></div>`;
  }
  function cardHot() {
    const L = leads().filter(l => l.interest === 'Hot' && isOpen(l)).sort((a, b) => num(b.quote) - num(a.quote)).slice(0, 6);
    return `<div class="glass card"><div class="card-h"><span class="cap">${I('fire')} Hot leads</span><button class="more" data-act="goto-filter" data-f="hot">All ${I('chevR')}</button></div>
      ${L.length ? `<div class="mini-list">${L.map(l => `<div class="it" data-act="edit-lead" data-id="${esc(l.id)}"><span class="dotc" style="background:#EA580C"></span><span>${esc(l.business)}</span><em>${num(l.quote) ? money(l.quote) : esc(l.stage)}</em></div>`).join('')}</div>` : '<div class="empty">No open hot leads.</div>'}</div>`;
  }
  function cardPipeline() {
    const counts = (S.data.lists.stages || []).map(s => [s, leads().filter(l => (l.stage || 'New') === s).length]);
    const max = Math.max(1, ...counts.map(x => x[1]));
    return `<div class="glass card"><div class="card-h"><span class="cap">${I('layers')} Pipeline</span><a class="more" href="#pipeline">Board ${I('chevR')}</a></div>
      <div class="pipe">${counts.map(x => `<div class="st${x[0] === 'Won' ? ' won' : ''}" data-act="stage-leads" data-stage="${esc(x[0])}"><span>${esc(x[0])}</span><b>${x[1]}</b><div class="tr"><span style="width:${x[1] / max * 100}%"></span></div></div>`).join('')}</div></div>`;
  }

  /* ================= pipeline page ================= */
  function viewPipeline() {
    const stages = S.data.lists.stages || [];
    const L = leads();
    const flow = stages.filter(s => s !== 'Lost');
    const idx = l => flow.indexOf(l.stage || 'New');
    const notLost = L.filter(l => l.stage !== 'Lost');
    const reached = flow.map((s, i) => notLost.filter(l => idx(l) >= i).length);
    const totalOpen = L.filter(isOpen).reduce((a, l) => a + num(l.quote), 0);
    const funnel = flow.map((s, i) => {
      const next = i < flow.length - 1 ? (reached[i] ? Math.round(reached[i + 1] / reached[i] * 100) : 0) : null;
      return `<div class="glass fs"><span class="cap">${esc(s)}</span><b>${reached[i]}</b><span>${next === null ? 'Final stage' : next + '% move to ' + esc(flow[i + 1])}</span></div>`;
    }).join('');
    const col = s => {
      const items = L.filter(l => (l.stage || 'New') === s).sort((a, b) => leadValue(b) - leadValue(a));
      const total = items.reduce((a, l) => a + leadValue(l), 0);
      return `<div class="glass kcol${s === 'Won' ? ' won' : s === 'Lost' ? ' lost' : ''}" data-drop="${esc(s)}">
        <div class="kcol-h"><b>${esc(s)}</b><span class="n">${items.length}</span><small>${total ? money(total) : 'No value yet'}</small></div>
        ${items.length ? items.map(l => `<div class="kcard" draggable="true" data-drag="${esc(l.id)}" data-act="move-lead" data-id="${esc(l.id)}">
          <b>${esc(l.business)}</b><span class="sub">${esc([l.contact, l.city].filter(Boolean).join(' · '))}</span>
          <div class="meta">${l.interest ? `<span class="pill ${cls(l.interest)}">${esc(l.interest)}</span>` : ''}${fuPill(l)}${leadValue(l) ? `<span class="amt">${money(leadValue(l))}</span>` : ''}</div></div>`).join('') : '<div class="kempty">Drop leads here</div>'}</div>`;
    };
    return `<div class="page-h"><div><h1>Pipeline</h1><p>${L.filter(isOpen).length} open leads · ${money(totalOpen)} in open quotes. ${isMobile() ? 'Tap a card to move it.' : 'Drag a card to another stage, or click it.'}</p></div><button class="btn orange hide-m" data-act="new-lead">${I('plus')} New lead</button></div>
      <div class="funnel">${funnel}</div>
      <div class="kanban">${stages.map(col).join('')}</div>`;
  }
  function moveForm(l, toStage) {
    const L = S.data.lists;
    const st = toStage || l.stage || 'New';
    openModal(`<form id="moveForm" data-id="${esc(l.id)}">
      <div class="m-head"><div><h2>${esc(l.business)}</h2><p>Now in ${esc(l.stage || 'New')}${leadValue(l) ? ' · ' + money(leadValue(l)) : ''}</p></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="fsec"><span class="cap">Move to stage</span>
        <div class="stage-btns">${(L.stages || []).map(s => `<button type="button" data-pick-stage="${esc(s)}" class="${s === st ? 'on' : ''}">${esc(s)}</button>`).join('')}</div>
        <input type="hidden" name="stage" value="${esc(st)}">
        <div id="wonFields" class="f2 ${st === 'Won' ? '' : 'hidden'}"><label class="field"><span>Order value (₹)</span><input type="number" min="0" name="orderValue" value="${esc(l.orderValue || l.quote || '')}"></label><label class="field"><span>Order date</span><input type="date" name="orderDate" value="${esc(l.orderDate || today())}"></label></div>
        <div id="quoteField" class="${st === 'Quotation sent' || st === 'Negotiation' ? '' : 'hidden'}"><label class="field"><span>Quote value (₹)</span><input type="number" min="0" name="quote" value="${esc(l.quote || '')}"></label></div>
        <div id="lostField" class="${st === 'Lost' ? '' : 'hidden'}"><label class="field"><span>Lost reason</span>${select('lostReason', L.lostReasons, l.lostReason || '', true)}</label></div>
      </div>
      <div class="m-foot"><button type="button" class="btn line sm" data-act="edit-lead" data-id="${esc(l.id)}">${I('edit')} Edit</button><button type="button" class="btn line sm" data-act="call-done" data-id="${esc(l.id)}">${I('check')} Call done</button><span class="sp"></span><button class="btn primary" type="submit">Move</button></div></form>`);
  }

  /* ================= states page ================= */
  function viewStates() {
    const c = compute();
    const m = S.mapMetric;
    const ranked = rankedStates(c);
    const sel = S.selState;
    const allRows = Object.values(c.states).filter(s => s.leads || s.orders).sort((a, b) => b[m] - a[m] || b.leads - a.leads);
    let detail;
    if (sel) {
      const s = c.states[sel] || { leads: 0, orders: 0, revenue: 0 };
      const L = leads().filter(l => l.state === sel);
      const cities = {};
      L.forEach(l => { const k = l.city || 'Unknown'; cities[k] = cities[k] || { n: 0, rev: 0 }; cities[k].n++; if (l.stage === 'Won') cities[k].rev += num(l.orderValue); });
      const cityRows = Object.entries(cities).sort((a, b) => b[1].n - a[1].n).slice(0, 6);
      const cmax = Math.max(1, ...cityRows.map(x => x[1].n));
      const conv = s.leads ? s.orders / s.leads : 0;
      detail = `<div class="glass card"><div class="card-h"><span class="cap">${I('pin')} ${esc(sel)}</span><button class="more" data-act="clear-sel">Clear ${I('x')}</button></div>
        <div class="kv3"><div><b>${s.leads}</b><span>Leads</span></div><div><b>${s.orders}</b><span>Orders</span></div><div><b>${money(s.revenue)}</b><span>Revenue</span></div></div>
        <div class="kv3" style="margin-top:8px"><div><b>${pct(conv)}</b><span>Conversion</span></div><div><b>${money(s.orders ? s.revenue / s.orders : 0)}</b><span>Avg order</span></div><div><b>${L.filter(l => l.interest === 'Hot' && isOpen(l)).length}</b><span>Hot open</span></div></div>
        <div class="cap" style="margin:16px 0 10px">Top cities (all time)</div>
        ${cityRows.length ? `<div class="hbars">${cityRows.map(([k, v]) => `<div class="hbar"><span>${esc(k)}</span><span class="tr"><span style="width:${v.n / cmax * 100}%;background:var(--accent)"></span></span><em>${plural(v.n, 'lead')}</em></div>`).join('')}</div>` : '<p class="hint">No leads from this state yet.</p>'}
        <div class="cap" style="margin:16px 0 4px">Leads</div>
        <div class="mini-list">${L.slice(0, 8).map(l => `<div class="it" data-act="edit-lead" data-id="${esc(l.id)}"><span class="dotc" style="background:${interestColor(l.interest)}"></span><span>${esc(l.business)}</span><em>${esc(l.stage || 'New')}</em></div>`).join('') || '<p class="hint">None</p>'}</div>
        ${L.length ? `<button class="btn line sm" style="margin-top:10px" data-act="state-leads" data-state="${esc(sel)}">See all ${L.length} in Leads ${I('arrowR')}</button>` : ''}</div>`;
    } else {
      detail = `<div class="glass card"><div class="card-h"><span class="cap">Top states</span></div>${stateRankTable(c, 8)}<p class="hint" style="margin-top:10px">Tap a state on the map or in the table for its report.</p></div>`;
    }
    return `<div class="page-h"><div><h1>Sales by state</h1><p>${ranked.length ? `${ranked[0].name} is on top with ${fmtMetric(ranked[0][m])}` : 'Add the State on your leads to see the map fill up'}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${metricSeg()}${periodSeg()}</div></div>
      <div class="state-grid"><div class="glass card"><div class="map-box big">${mapSVG(c, { sel })}</div></div>${detail}</div>
      <div class="glass card"><div class="card-h"><span class="cap">All states · ${allRows.length}</span></div>
        ${allRows.length ? `<div class="tbl-wrap"><table><thead><tr><th>State</th><th class="num">Leads</th><th class="num">Orders</th><th class="num">Revenue</th><th class="num">Conversion</th><th class="num">Avg order</th>${c.prev ? '<th class="num">Change</th>' : ''}</tr></thead><tbody>
          ${allRows.map(s => {
            const pv = s['p' + m[0].toUpperCase() + m.slice(1)];
            const ch = c.prev ? ((s[m] || pv) ? change(s[m], pv) : 'none') : null;
            return `<tr class="clickable" data-act="open-state" data-state="${esc(s.name)}"><td class="nm">${esc(s.name)}</td><td class="num">${s.leads}</td><td class="num">${s.orders}</td><td class="num"><b>${money(s.revenue)}</b></td><td class="num">${pct(s.leads ? s.orders / s.leads : 0)}</td><td class="num">${money(s.orders ? s.revenue / s.orders : 0)}</td>${ch === null ? '' : ch === 'none' ? '<td class="num muted">–</td>' : `<td class="num"><span class="${ch >= 0 ? 'up' : 'down'}">${ch >= 0 ? '↑' : '↓'} ${Math.abs(ch * 100).toFixed(1)}%</span></td>`}</tr>`;
          }).join('')}</tbody></table></div>` : '<div class="empty">No data for this period.</div>'}</div>`;
  }

  /* ================= leads ================= */
  const FILTERS = [
    ['all', 'All', () => true],
    ['never', 'Never contacted', l => isOpen(l) && !l.lastContact && (!l.callStatus || l.callStatus === 'Not called')],
    ['due', 'Today + overdue', l => ['Today', 'Overdue'].includes(fuOf(l))],
    ['hot', 'Hot', l => l.interest === 'Hot' && isOpen(l)],
    ['new', 'Not called', l => !l.callStatus || l.callStatus === 'Not called'],
    ['quotes', 'Quotes', l => l.stage === 'Quotation sent' || l.stage === 'Negotiation'],
    ['nodate', 'No follow-up date', l => fuOf(l) === 'No date'],
    ['won', 'Won', l => l.stage === 'Won'],
    ['lost', 'Lost', l => l.stage === 'Lost']
  ];
  function filteredLeads() {
    const f = (FILTERS.find(x => x[0] === S.filter) || FILTERS[0])[2];
    const q = S.search.trim().toLowerCase();
    const rank = { Overdue: 0, Today: 1, Upcoming: 2, 'No date': 3, Closed: 4 };
    return leads().filter(f)
      .filter(l => !S.stageFilter || (l.stage || 'New') === S.stageFilter)
      .filter(l => !S.stateFilter || l.state === S.stateFilter)
      .filter(l => !q || [l.business, l.contact, l.phone, l.whatsapp, l.altPhone, l.email, l.instagram, l.website, l.area, l.address, l.city, l.state, l.source, l.type, l.segment, l.id, l.notes].join(' ').toLowerCase().includes(q))
      .sort((a, b) => (rank[fuOf(a)] - rank[fuOf(b)]) || String(a.nextFollowUp || '9').localeCompare(String(b.nextFollowUp || '9')) || String(b.date).localeCompare(String(a.date)));
  }
  function fuPill(l) {
    const f = fuOf(l);
    if (f === 'Closed') return '';
    if (f === 'No date') return '<span class="pill">No date</span>';
    return `<span class="pill ${f === 'Overdue' || f === 'Today' ? f : ''}">${f === 'Today' ? 'Today' : fmtD(l.nextFollowUp)}</span>`;
  }
  const stagePill = l => `<span class="pill ${l.stage === 'Won' || l.stage === 'Lost' ? l.stage : ''}">${esc(l.stage || 'New')}</span>`;
  function actBtns(l, small) {
    const tel = telLink(l.phone);
    if (small) {
      return `<div class="row-act">${tel ? `<a class="ibtn" href="${tel}" title="Call">${I('phone')}</a>` : ''}${l.phone ? `<button class="ibtn wa" data-act="wa" data-id="${esc(l.id)}" title="WhatsApp">${I('wa')}</button>` : ''}<button class="ibtn ok" data-act="log" data-id="${esc(l.id)}" title="Log activity">${I('plus')}</button></div>`;
    }
    return `<div class="acts">${tel ? `<a class="act" href="${tel}">${I('phone')}Call</a>` : `<span class="act" style="opacity:.4">${I('phone')}Call</span>`}
      ${l.phone ? `<button class="act wa" data-act="wa" data-id="${esc(l.id)}">${I('wa')}WhatsApp</button>` : `<span class="act" style="opacity:.4">${I('wa')}WhatsApp</span>`}
      <button class="act done" data-act="log" data-id="${esc(l.id)}">${I('plus')}Log activity</button>
      <button class="act" data-act="open-lead" data-id="${esc(l.id)}" aria-label="Open">${I('chevR')}</button></div>`;
  }
  function leadTable(list, compact) {
    return `<table><thead><tr><th>Name</th>${compact ? '' : '<th>Phone</th><th>Location</th><th>Source</th>'}<th>Interest</th><th>Stage</th><th>Follow-up</th>${compact ? '' : '<th class="num">Value</th>'}<th class="num"></th></tr></thead><tbody>
      ${list.map(l => `<tr><td class="clickable" data-act="open-lead" data-id="${esc(l.id)}"><div class="nm">${esc(l.business)}</div><div class="sub">${esc(l.contact || '')}${compact && l.city ? ' · ' + esc(l.city) : ''}${l.lastPlatform ? ' · ' + esc(l.lastPlatform) + ' ' + esc(fmtD(l.lastContact)) : ''}</div>${compact ? '' : `<div class="lis">${linkIcons(l)}</div>`}</td>
          ${compact ? '' : `<td class="sub">${esc(l.phone || '')}</td><td><div>${esc(l.city || '')}</div><div class="sub">${esc(l.state || '')}</div></td><td class="sub">${esc(l.source || '')}</td>`}
          <td>${l.interest ? `<span class="pill ${cls(l.interest)}">${esc(l.interest)}</span>` : ''}</td><td>${stagePill(l)}</td><td>${fuPill(l)}</td>
          ${compact ? '' : `<td class="num"><b>${leadValue(l) ? money(leadValue(l)) : ''}</b></td>`}<td class="num">${actBtns(l, true)}</td></tr>`).join('')}</tbody></table>`;
  }
  function leadCard(l) {
    return `<article class="glass lcard"><div class="top" data-act="open-lead" data-id="${esc(l.id)}"><div><h3>${esc(l.business)}</h3><p>${esc([l.contact, l.city, l.state].filter(Boolean).join(' · '))}</p></div>${l.interest ? `<span class="pill ${cls(l.interest)}">${esc(l.interest)}</span>` : ''}</div>
      <div class="meta">${stagePill(l)}${fuPill(l)}${l.source ? `<span class="pill">${esc(l.source)}</span>` : ''}${leadValue(l) ? `<span class="amt">${money(leadValue(l))}</span>` : ''}</div>
      ${linkIcons(l) ? `<div class="lis">${linkIcons(l)}</div>` : ''}${l.notes ? `<p class="note">${esc(l.notes)}</p>` : ''}${actBtns(l)}</article>`;
  }
  function viewLeads() {
    const all = leads();
    const rows = filteredLeads();
    const active = [];
    if (S.stageFilter) active.push(`<button class="active-filter" data-act="clear-stage">Stage: ${esc(S.stageFilter)} ${I('x')}</button>`);
    if (S.stateFilter) active.push(`<button class="active-filter" data-act="clear-state">State: ${esc(S.stateFilter)} ${I('x')}</button>`);
    if (S.search) active.push(`<button class="active-filter" data-act="clear-search">Search: "${esc(S.search)}" ${I('x')}</button>`);
    const shown = rows.slice(0, S.leadLimit || 150);
    return `<div class="page-h"><div><h1>Leads</h1><p>${all.length} leads · ${rows.length} shown</p></div><button class="btn orange hide-m" data-act="new-lead">${I('plus')} New lead</button></div>
      <div class="fchips">${FILTERS.map(x => `<button class="fchip${S.filter === x[0] ? ' on' : ''}" data-filter="${x[0]}">${x[1]} <b>${all.filter(x[2]).length}</b></button>`).join('')}</div>
      ${active.length ? `<div class="toolbar">${active.join('')}</div>` : ''}
      ${rows.length ? (isMobile() ? `<div class="lead-cards">${shown.map(leadCard).join('')}</div>` : `<div class="glass card" style="padding:6px 8px"><div class="tbl-wrap">${leadTable(shown)}</div></div>`)
        : `<div class="glass card empty">No leads found.<br><br><button class="btn orange sm" data-act="new-lead">${I('plus')} Add a lead</button></div>`}
      ${rows.length > shown.length ? `<button class="btn line block" data-act="more-leads">Show more (${rows.length - shown.length} left)</button>` : ''}`;
  }

  /* ================= follow-ups ================= */
  function viewFollowups() {
    const t = today();
    const open = leads().filter(isOpen);
    const by = (a, b) => String(a.nextFollowUp).localeCompare(String(b.nextFollowUp));
    const groups = [
      ['Overdue', open.filter(l => l.nextFollowUp && l.nextFollowUp < t).sort(by), 'red', 'Nothing overdue.'],
      ['Today', open.filter(l => l.nextFollowUp === t), 'amber', 'No calls planned for today.'],
      ['Next 7 days', open.filter(l => l.nextFollowUp > t && l.nextFollowUp <= addDays(t, 7)).sort(by), '', 'Nothing planned for next week.'],
      ['No follow-up date', open.filter(l => !l.nextFollowUp && l.callStatus && l.callStatus !== 'Not called'), '', '']
    ];
    return '<div class="page-h"><div><h1>Follow-ups</h1><p>Tap + after each call or DM, write what you learned and pick the next date.</p></div></div>' +
      groups.filter(g => g[1].length || g[3]).map(g => `<div class="grp-t ${g[2]}">${g[0]} <span class="n">${g[1].length}</span></div>` +
        (g[1].length ? (isMobile() ? `<div class="lead-cards">${g[1].map(leadCard).join('')}</div>` : `<div class="glass card" style="padding:6px 8px"><div class="tbl-wrap">${leadTable(g[1])}</div></div>`) : `<p class="muted" style="margin:0">${g[3]}</p>`)).join('');
  }

  /* ================= platforms ================= */
  function viewPlatforms() {
    const rows = (S.data.platforms || []).slice().sort((a, b) => String(b.week).localeCompare(String(a.week)) || String(a.platform).localeCompare(String(b.platform)));
    const e = S.editPlat || { week: monday(today()), platform: (S.data.lists.sources || [])[0] || '' };
    const numF = (k, label) => `<label class="field"><span>${label}</span><input type="number" inputmode="numeric" min="0" name="${k}" value="${esc(e[k] == null ? '' : e[k])}"></label>`;
    // per platform totals (all weeks) + leads from all leads
    const agg = {};
    rows.forEach(r => { const a = agg[r.platform] = agg[r.platform] || { spend: 0, reach: 0, dms: 0 }; a.spend += num(r.adSpend); a.reach += num(r.reach); a.dms += num(r.dms); });
    leads().forEach(l => { if (!l.source) return; const a = agg[l.source] = agg[l.source] || { spend: 0, reach: 0, dms: 0 }; a.leads = (a.leads || 0) + 1; if (l.stage === 'Won') { a.won = (a.won || 0) + 1; a.rev = (a.rev || 0) + num(l.orderValue); } });
    const perf = Object.entries(agg).map(([k, a]) => ({ name: k, leads: a.leads || 0, won: a.won || 0, rev: a.rev || 0, spend: a.spend })).sort((x, y) => y.leads - x.leads);
    const pmax = Math.max(1, ...perf.map(p => p.leads));
    const perfCard = `<div class="glass card"><div class="card-h"><span class="cap">Platform performance (all time)</span></div>
      ${perf.length ? `<div class="hbars">${perf.map((p, i) => `<div class="hbar"><span>${esc(p.name)}</span><span class="tr"><span style="width:${p.leads / pmax * 100}%;background:${COLORS[i % COLORS.length]}"></span></span><em>${plural(p.leads, 'lead')} · ${p.won} won${p.spend ? ` · CPL ${money(p.leads ? p.spend / p.leads : 0)} · ROAS ${(p.spend ? p.rev / p.spend : 0).toFixed(1)}x` : ''}</em></div>`).join('')}</div>` : '<div class="empty">No data yet.</div>'}</div>`;
    const table = `<div class="glass card">${rows.length ? `<div class="tbl-wrap"><table><thead><tr><th>Week</th><th>Platform</th><th class="num">Posts</th><th class="num">Reach</th><th class="num">DMs</th><th class="num">Spend</th><th class="num">Leads</th><th class="num">Won</th><th class="num">Revenue</th><th class="num">CPL</th><th class="num">ROAS</th></tr></thead><tbody>
          ${rows.map(r => `<tr class="clickable" data-act="plat-edit" data-week="${esc(r.week)}" data-platform="${esc(r.platform)}"><td>${fmtD(r.week)}</td><td class="nm">${esc(r.platform)}</td><td class="num">${num(r.posts)}</td><td class="num">${num(r.reach).toLocaleString('en-IN')}</td><td class="num">${num(r.dms)}</td><td class="num">${money(r.adSpend)}</td><td class="num"><b>${num(r.leads)}</b></td><td class="num">${num(r.won)}</td><td class="num">${money(r.revenue)}</td><td class="num">${money(r.cpl)}</td><td class="num">${num(r.roas).toFixed(1)}x</td></tr>`).join('')}
          </tbody></table></div>` : '<div class="empty">No weekly entries yet.</div>'}</div>`;
    const form = `<form class="glass card" id="platForm"><div class="card-h"><span class="cap">${S.editPlat ? 'Edit entry' : 'New weekly entry'}</span>${S.editPlat ? '<button type="button" class="btn line sm" data-act="plat-new">New</button>' : ''}</div>
        <div style="display:grid;gap:12px"><label class="field"><span>Week starting (Monday)</span><input type="date" name="week" value="${esc(e.week)}" required></label>
        <label class="field"><span>Platform</span>${select('platform', S.data.lists.sources, e.platform)}</label>
        <div class="f2">${numF('posts', 'Posts / reels')}${numF('reach', 'Reach')}${numF('followers', 'Followers gained')}${numF('dms', 'DMs / inquiries')}</div>
        ${numF('adSpend', 'Ad spend (₹)')}</div>
        <div class="m-foot" style="position:static;background:none">${S.editPlat ? `<button type="button" class="btn danger sm" data-act="plat-del">${I('trash')}</button>` : ''}<span class="sp"></span><button class="btn primary" type="submit">Save</button></div></form>`;
    return `<div class="page-h"><div><h1>Platforms</h1><p>Weekly numbers per platform. Leads, orders and revenue come from your leads automatically.</p></div></div>
      ${isMobile() ? perfCard + form + table : `<div class="dash"><div class="col">${perfCard}${table}</div><div class="col">${form}</div></div>`}`;
  }

  /* ================= daily log ================= */
  const DAILY_F = [['dials', 'Dials'], ['connected', 'Connected'], ['hotWarm', 'Hot + warm'], ['catalogs', 'Catalogs sent'], ['quotes', 'Quotes sent'], ['orders', 'Orders']];
  function dailyChart() {
    const t = today();
    const days = Array.from({ length: 30 }, (_, i) => addDays(t, i - 29));
    const byDate = {};
    (S.data.daily || []).forEach(r => { byDate[r.date] = r; });
    const dials = days.map(d => num((byDate[d] || {}).dials));
    const conn = days.map(d => num((byDate[d] || {}).connected));
    const tgt = num(S.data.lists.dialTarget);
    const W = 1000, H = 230, pl = 34, pb = 24, pt = 10;
    const max = niceMax(Math.max(tgt, ...dials, 1));
    const bw = (W - pl) / days.length;
    const y = v => pt + (H - pt - pb) * (1 - v / max);
    const grid = [0, .5, 1].map(f => `<line x1="${pl}" x2="${W}" y1="${y(max * f)}" y2="${y(max * f)}"/><text x="0" y="${y(max * f) + 3}">${Math.round(max * f)}</text>`).join('');
    const bars = dials.map((v, i) => `<rect x="${pl + i * bw + bw * .2}" y="${y(v)}" width="${bw * .6}" height="${Math.max(0, H - pb - y(v))}" rx="2" fill="${S.settings.accent}" opacity=".85"><title>${fmtD(days[i])}: ${v} dials</title></rect>`).join('');
    const line = conn.map((v, i) => `${i ? 'L' : 'M'}${(pl + i * bw + bw / 2).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const labels = days.map((d, i) => (i % 5 === 0 || i === days.length - 1) ? `<text x="${pl + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${fmtD(d)}</text>` : '').join('');
    return `<div class="glass card chart"><div class="card-h"><span class="cap">Last 30 days</span></div>
      <svg viewBox="0 0 ${W} ${H}"><g class="grid">${grid}</g>${tgt ? `<line x1="${pl}" x2="${W}" y1="${y(tgt)}" y2="${y(tgt)}" stroke="${S.settings.highlight}" stroke-dasharray="5 4" stroke-width="1.5"/>` : ''}${bars}<path d="${line}" fill="none" stroke="#16A34A" stroke-width="2"/>${labels}</svg>
      <div class="legend-inline"><span><span class="dotc" style="background:${S.settings.accent};border-radius:2px"></span>Dials</span><span><span class="dotc" style="background:#16A34A"></span>Connected</span>${tgt ? `<span><span class="dotc" style="background:${S.settings.highlight};border-radius:2px"></span>Target ${tgt}</span>` : ''}</div></div>`;
  }
  function viewDaily() {
    const date = S.dailyDate || today();
    const r = (S.data.daily || []).find(x => x.date === date) || {};
    const tgt = num(S.data.lists.dialTarget);
    const p = tgt ? Math.min(100, Math.round(num(r.dials) / tgt * 100)) : 0;
    const rows = (S.data.daily || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 30);
    const form = `<form class="glass card" id="dailyForm"><div class="card-h"><span class="cap">Day entry</span></div>
        <label class="field"><span>Date</span><input type="date" name="date" id="dailyDate" value="${esc(date)}" required></label>
        <div class="ring" style="--p:${p};margin-top:14px"><div><div><b>${num(r.dials)}</b><span>of ${tgt} dials</span></div></div></div>
        <div class="f2">${DAILY_F.map(f => `<label class="field"><span>${f[1]}</span><div class="counter"><button type="button" data-step="-1" data-for="${f[0]}">−</button><input type="number" inputmode="numeric" min="0" name="${f[0]}" value="${num(r[f[0]])}"><button type="button" data-step="1" data-for="${f[0]}">+</button></div></label>`).join('')}</div>
        <div style="display:grid;gap:12px;margin-top:12px"><label class="field"><span>Order value (₹)</span><input type="number" inputmode="numeric" min="0" name="orderValue" value="${esc(r.orderValue || '')}"></label>
        <label class="field"><span>Notes</span><input name="notes" value="${esc(r.notes || '')}"></label></div>
        <div class="m-foot" style="position:static;background:none">${r.date ? `<button type="button" class="btn danger sm" data-act="daily-del">${I('trash')}</button>` : ''}<span class="sp"></span><button class="btn primary" type="submit">Save</button></div></form>`;
    const table = `<div class="glass card">${rows.length ? `<div class="tbl-wrap"><table><thead><tr><th>Date</th><th class="num">Dials</th><th class="num">Connected</th><th class="num">Hot+warm</th><th class="num">Catalogs</th><th class="num">Quotes</th><th class="num">Orders</th><th class="num">Connect</th><th class="num">Target</th></tr></thead><tbody>
          ${rows.map(x => `<tr class="clickable" data-act="daily-pick" data-date="${esc(x.date)}"><td class="nm">${fmtD(x.date)}</td><td class="num"><b>${num(x.dials)}</b></td><td class="num">${num(x.connected)}</td><td class="num">${num(x.hotWarm)}</td><td class="num">${num(x.catalogs)}</td><td class="num">${num(x.quotes)}</td><td class="num">${num(x.orders)}</td><td class="num">${pct(x.connectRate)}</td><td class="num">${pct(x.targetPct)}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="empty">No entries yet.</div>'}</div>`;
    return `<div class="page-h"><div><h1>Daily Log</h1><p>Tap + during the day, save in the evening. Saving the same date again updates it.</p></div></div>
      ${isMobile() ? form + dailyChart() + table : `<div class="dash"><div class="col">${dailyChart()}${table}</div><div class="col">${form}</div></div>`}`;
  }

  /* ================= settings ================= */
  const TABS = [['appearance', 'Appearance', 'palette'], ['dashboard', 'Dashboard', 'layout'], ['business', 'Business', 'briefcase'], ['lists', 'Dropdown lists', 'list'], ['security', 'Security', 'shield'], ['connection', 'Connection', 'link']];
  const LIST_KEYS = [['sources', 'Lead sources / platforms'], ['stages', 'Stages'], ['types', 'Business types'], ['products', 'Product interest'], ['callStatuses', 'Call status'], ['interests', 'Interest level'], ['lostReasons', 'Lost reasons'], ['states', 'States (used by the map)'], ['platforms', 'Activity platforms (Channels page)'], ['outcomes', 'Activity results']];
  function viewSettings() {
    if (!S.draft) S.draft = JSON.parse(JSON.stringify(S.settings));
    const d = S.draft;
    const t = S.setTab;
    const seg = (key, opts) => `<div class="seg">${opts.map(o => `<button type="button" data-set="${key}" data-val="${o[0]}" class="${String(d[key]) === String(o[0]) ? 'on' : ''}">${o[1]}</button>`).join('')}</div>`;
    const range = (key, min, max, unit) => `<div class="range"><input type="range" min="${min}" max="${max}" value="${num(d[key])}" data-range="${key}" data-unit="${unit}"><output id="out-${key}">${num(d[key])}${unit}</output></div>`;
    const row = (label, sub, ctl) => `<div class="set-row"><div class="l">${label}${sub ? `<small>${sub}</small>` : ''}</div><div>${ctl}</div></div>`;
    const colorRow = (key, label, sub, list) => row(label, sub, `<div class="colors">${list.map(c => `<button type="button" data-color="${key}" data-val="${c}" class="${d[key] === c ? 'on' : ''}" style="background:${c}"></button>`).join('')}<input type="color" data-colorpick="${key}" value="${esc(d[key])}"></div>`);
    let body = '';
    if (t === 'appearance') {
      body = `<div class="glass card"><div class="card-h"><span class="cap">Background</span></div>
          <div class="swatches">${BGS.map(b => `<button type="button" class="swatch bg-${b[0]}${d.bg === b[0] ? ' on' : ''}" data-bg="${b[0]}"><span>${b[1]}</span></button>`).join('')}
            ${d.bgUrl ? `<button type="button" class="swatch${d.bg === 'custom' ? ' on' : ''}" data-bg="custom" style="background-image:url('${esc(d.bgUrl)}')"><span>My photo</span></button>` : ''}</div>
          <p class="hint" style="margin-top:8px">In dark mode, colourful presets switch to Midnight automatically.</p>
          <div class="upload-row" style="margin-top:12px"><label class="btn line sm">${I('upload')} Upload your photo<input type="file" accept="image/*" data-upload="bg" hidden></label><span class="hint">Saved to your Google Drive, shows on all devices.</span></div>
          ${row('Background blur', '', range('bgBlur', 0, 30, 'px'))}${row('Background dim', '', range('bgDim', 0, 70, '%'))}</div>
        <div class="glass card"><div class="card-h"><span class="cap">Glass and shape</span></div>
          ${row('Theme', '', seg('theme', [['light', 'Light'], ['dark', 'Dark']]))}
          ${row('Card transparency', 'Lower = more see-through', range('glass', 20, 95, '%'))}
          ${row('Glass blur', '', range('glassBlur', 0, 40, 'px'))}
          ${row('Corner roundness', '', range('radius', 0, 12, 'px'))}
          ${row('Text size', '', seg('fontSize', [['small', 'Small'], ['normal', 'Normal'], ['large', 'Large']]))}
          ${row('Layout', '', seg('density', [['compact', 'Compact'], ['comfortable', 'Comfortable']]))}</div>
        <div class="glass card"><div class="card-h"><span class="cap">Colours</span></div>
          ${colorRow('accent', 'Main colour', 'Buttons, links, map', ACCENTS)}
          ${colorRow('highlight', 'Highlight colour', 'Hello card, revenue, top state, New lead', HIGHLIGHTS)}</div>`;
    } else if (t === 'dashboard') {
      body = `<div class="glass card card-order"><div class="card-h"><span class="cap">Cards on the overview</span></div><p class="hint" style="margin-bottom:6px">Turn cards on or off and move them up or down.</p>
          ${['main', 'side'].map(col => `<div class="cap" style="margin:12px 0 2px">${col === 'main' ? 'Main column' : 'Right column'}</div>` + d.cards.filter(c => (CARDS.find(k => k.id === c.id) || {}).col === col).map(c => {
            const k = CARDS.find(x => x.id === c.id);
            return `<div class="set-row"><div class="l">${k.name}<small>${k.desc}</small></div><div class="ctl"><button type="button" class="ibtn" data-move="${c.id}" data-dir="-1" title="Move up">${I('chevU')}</button><button type="button" class="ibtn" data-move="${c.id}" data-dir="1" title="Move down">${I('chevD')}</button><label class="switch"><input type="checkbox" data-card="${c.id}" ${c.on !== false ? 'checked' : ''}><span></span></label></div></div>`;
          }).join('')).join('')}</div>
        <div class="glass card"><div class="card-h"><span class="cap">Defaults</span></div>
          ${row('Default time period', '', seg('period', [['month', 'This month'], ['30d', '30 days'], ['all', 'All time']]))}
          ${row('Map shows', '', seg('mapMetric', [['revenue', 'Revenue'], ['orders', 'Orders'], ['leads', 'Leads']]))}
          ${row('Amount format', '', seg('amountFormat', [['short', '₹1.2L'], ['full', '₹1,20,000']]))}</div>`;
    } else if (t === 'business') {
      body = `<div class="glass card"><div class="card-h"><span class="cap">Profile</span></div><div style="display:grid;gap:12px">
          <div class="f2"><label class="field"><span>Company name</span><input data-text="company" value="${esc(d.company)}"></label><label class="field"><span>Your name</span><input data-text="userName" value="${esc(d.userName)}"></label></div>
          <div class="upload-row"><span class="prev" style="background-image:url('${esc(d.logoUrl)}')"></span><label class="btn line sm">${I('upload')} Logo<input type="file" accept="image/*" data-upload="logo" hidden></label>
            <span class="prev" style="background-image:url('${esc(d.avatarUrl)}')"></span><label class="btn line sm">${I('upload')} Profile photo<input type="file" accept="image/*" data-upload="avatar" hidden></label>
            ${d.logoUrl || d.avatarUrl ? '<button type="button" class="btn line sm" data-act="clear-photos">Remove photos</button>' : ''}</div></div></div>
        <div class="glass card"><div class="card-h"><span class="cap">Targets</span></div><div class="f2">
          <label class="field"><span>Monthly revenue target (₹)</span><input type="number" min="0" data-text="revenueTarget" value="${esc(d.revenueTarget || '')}"></label>
          <label class="field"><span>Daily dial target</span><input type="number" min="0" id="dialTarget" value="${num(S.data.lists.dialTarget)}"></label></div>
          <p class="hint" style="margin-top:8px">The daily dial target is saved in the Lists tab of your sheet.</p></div>
        <div class="glass card"><div class="card-h"><span class="cap">Follow-up quick buttons</span></div>
          <label class="field"><span>Days, separated by commas</span><input data-text="quickDays" value="${esc(Array.isArray(d.quickDays) ? d.quickDays.join(', ') : d.quickDays)}"></label></div>
        <div class="glass card"><div class="card-h"><span class="cap">WhatsApp templates</span><button type="button" class="btn line sm" data-act="tpl-add">${I('plus')} Add</button></div>
          <p class="hint" style="margin-bottom:10px">Use {contact}, {business}, {city}, {company}, {me}. They are filled in from the lead.</p>
          <div style="display:grid;gap:10px">${(d.waTemplates || []).map((tp, i) => `<div class="tpl"><div class="tpl-head"><label class="field" style="flex:1"><input data-tpl="${i}" data-k="name" value="${esc(tp.name)}" placeholder="Template name"></label><button type="button" class="ibtn" data-act="tpl-del" data-ti="${i}" title="Delete">${I('trash')}</button></div><label class="field"><textarea data-tpl="${i}" data-k="text" rows="3">${esc(tp.text)}</textarea></label></div>`).join('') || '<p class="hint">No templates.</p>'}</div></div>`;
    } else if (t === 'lists') {
      body = `<form class="glass card" id="listsForm" style="grid-column:1/-1"><div class="card-h"><span class="cap">Dropdown lists</span></div><p class="hint" style="margin-bottom:12px">One option per line. Saved to the Lists tab of your sheet.</p>
          <div class="f2">${LIST_KEYS.map(k => `<label class="field"><span>${k[1]}</span><textarea name="${k[0]}" rows="6">${esc((S.data.lists[k[0]] || []).join('\n'))}</textarea></label>`).join('')}</div>
          <div class="m-foot" style="position:static;background:none"><span class="sp"></span><button class="btn primary" type="submit">Save lists</button></div></form>`;
    } else if (t === 'security') {
      body = `<form class="glass card" id="pinForm"><div class="card-h"><span class="cap">Change PIN</span></div><div class="f2">
          <label class="field"><span>New PIN (4 to 8 digits)</span><input type="password" inputmode="numeric" name="p1" maxlength="8" required></label>
          <label class="field"><span>Confirm new PIN</span><input type="password" inputmode="numeric" name="p2" maxlength="8" required></label></div>
          <div class="m-foot" style="position:static;background:none"><span class="sp"></span><button class="btn primary" type="submit">Update PIN</button></div></form>
        <div class="glass card"><div class="card-h"><span class="cap">Lock</span></div>
          ${row('Auto-lock', 'Ask for the PIN after no activity', `<label class="field"><select data-select="autoLock">${[[0, 'Never'], [5, '5 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour']].map(o => `<option value="${o[0]}" ${num(d.autoLock) === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label>`)}
          ${row('Remember this device', 'Open without the PIN on this phone or laptop', `<label class="switch"><input type="checkbox" id="rememberDev" ${store.get('pin', '') ? 'checked' : ''}><span></span></label>`)}
          <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn line" data-act="lock-now">${I('lock')} Lock now</button><button type="button" class="btn danger" data-act="logout">${I('logout')} Log out</button></div></div>`;
    } else {
      body = `<div class="glass card"><div class="card-h"><span class="cap">Connection</span></div>
          ${row('Mode', '', isDemo() ? 'Demo' : 'Google Sheet')}
          ${row('Server', CFG.apiUrl ? 'Set in config.js' : 'Saved on this device', `<span class="muted" style="font-size:12px;max-width:200px;display:inline-block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle">${esc(isDemo() ? 'none' : S.api)}</span>`)}
          ${row('Leads in sheet', '', String(leads().length))}
          ${row('Changes waiting to save', '', String(S.queue.length))}
          ${row('Last sync', '', S.lastSync ? new Date(S.lastSync).toLocaleString('en-IN') : '')}
          <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">${S.data.sheetUrl ? `<a class="btn line" href="${esc(S.data.sheetUrl)}" target="_blank" rel="noopener">${I('ext')} Open Google Sheet</a>` : ''}<button type="button" class="btn line" data-act="sync">${I('sync')} Sync now</button></div></div>`;
    }
    const showSave = ['appearance', 'dashboard', 'business', 'security'].includes(t);
    return `<div class="page-h"><div><h1>Settings</h1><p>Changes preview instantly. Press Save to keep them on all your devices.</p></div></div>
      <div class="tabs">${TABS.map(x => `<button type="button" data-tab="${x[0]}" class="${t === x[0] ? 'on' : ''}">${I(x[2])}${x[1]}</button>`).join('')}</div>
      <div class="row2" style="align-items:start">${body}</div>
      ${showSave ? `<div class="sticky-save glass"><button type="button" class="btn line hide-m" data-act="set-reset">Reset to default</button><button type="button" class="btn line" data-act="set-cancel">Cancel</button><button type="button" class="btn primary" data-act="set-save">${I('check')} Save settings</button></div>` : ''}`;
  }
  const previewDraft = () => applyLook(mergeSettings(S.draft));

  function compressImage(file, maxW) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const sc = Math.min(1, maxW / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/jpeg', .82));
      };
      img.onerror = () => reject(new Error('Could not read the image'));
      img.src = url;
    });
  }

  /* ================= v4: links, activities, channels, analytics ================= */
  const SEGMENTS = ['Cafe Chair Buyer', 'Office Chair Buyer', 'Chair Parts Buyer', 'Designer', 'Architect'];
  const PRIORITIES = ['A', 'B', 'C'];
  const BIZ_STATUS = ['Opening soon', 'New (under 6 months)', 'Running', 'Renovation', 'Expanding'];
  const DECISION = ['Owner', 'Manager', 'Purchase', 'Procurement', 'Admin', 'Facility', 'Principal', 'Director', 'Designer', 'Architect', 'Unknown'];
  const DEF_PLATFORMS = ['Call', 'WhatsApp', 'Instagram DM', 'Facebook', 'JustDial', 'IndiaMART', 'Email', 'Visit / Meeting', 'LinkedIn'];
  const DEF_OUTCOMES = ['No reply', 'Replied', 'Interested', 'Catalog sent', 'Quote asked', 'Meeting fixed', 'Call back later', 'Not interested', 'Order confirmed'];
  const POSITIVE = ['Replied', 'Interested', 'Catalog sent', 'Quote asked', 'Meeting fixed', 'Order confirmed'];
  const platformsList = () => ((S.data && S.data.lists.platforms) || []).length ? S.data.lists.platforms : DEF_PLATFORMS;
  const outcomesList = () => ((S.data && S.data.lists.outcomes) || []).length ? S.data.lists.outcomes : DEF_OUTCOMES;
  const acts = () => (S.data && S.data.activities) || [];
  const safeHref = u => (/^(https?:\/\/|tel:|mailto:)/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const isLinkedIn = u => /linkedin\.com/i.test(u || '');
  const PMETA = {
    'Call': { i: 'phone', c: '#2563EB', link: l => telLink(l.phone) },
    'WhatsApp': { i: 'wa', c: '#16A34A', link: l => (waNumber(l.whatsapp || l.phone).length >= 12 ? 'https://wa.me/' + waNumber(l.whatsapp || l.phone) : '') },
    'Instagram DM': { i: 'insta', c: '#DB2777', link: l => safeHref(l.instagram) },
    'Facebook': { i: 'fb', c: '#1D4ED8', link: l => (isLinkedIn(l.facebook) ? '' : safeHref(l.facebook)) },
    'JustDial': { i: 'star', c: '#F59E0B', link: l => safeHref(l.justdial) },
    'IndiaMART': { i: 'store', c: '#7C3AED', link: l => safeHref(l.indiamart) },
    'Email': { i: 'mail', c: '#0EA5E9', link: l => (l.email ? 'mailto:' + l.email : '') },
    'Visit / Meeting': { i: 'pin', c: '#059669', link: l => safeHref(l.maps) || (l.address ? 'https://maps.google.com/?q=' + encodeURIComponent(l.address) : '') },
    'LinkedIn': { i: 'linkedin', c: '#0A66C2', link: l => (isLinkedIn(l.facebook) ? safeHref(l.facebook) : '') }
  };
  const pmeta = p => PMETA[p] || { i: 'chat', c: hashColor(p), link: () => '' };
  const pIcon = (p, size) => `<span class="pdot" style="background:${pmeta(p).c}${size ? ';width:' + size + 'px;height:' + size + 'px' : ''}">${ico(pmeta(p).i)}</span>`;

  // Links: "@brewcafe" -> https://instagram.com/brewcafe, "brew.in" -> https://brew.in
  function normLink(key, v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (key === 'email') return v.replace(/^mailto:/i, '').toLowerCase();
    if (key === 'instagram') {
      const h = /^@?([A-Za-z0-9_.]{2,30})$/.exec(v);
      if (h) return 'https://instagram.com/' + h[1];
    }
    if (['website', 'instagram', 'facebook', 'justdial', 'indiamart', 'maps'].includes(key)) {
      v = v.replace(/\s+/g, '');
      if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
    }
    return v;
  }
  const last10 = p => { const d = String(p || '').replace(/\D/g, ''); return d.length >= 10 ? d.slice(-10) : ''; };
  const igHandle = v => { const m = /instagram\.com\/([A-Za-z0-9_.]+)/i.exec(v || '') || /^@?([A-Za-z0-9_.]{2,30})$/.exec(String(v || '').trim()); return m ? m[1].toLowerCase() : ''; };
  const SHARED_HOSTS = /(instagram|facebook|justdial|indiamart|google|goo\.gl|wa\.me|whatsapp|linktr\.ee|linkedin|zomato|swiggy|youtube)\./i;
  const domainOf = v => { try { const h = new URL(normLink('website', v)).hostname.replace(/^www\./, '').toLowerCase(); return SHARED_HOSTS.test(h + '.') ? '' : h; } catch (e) { return ''; } };
  const normName = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  function findDupes(d, exceptId) {
    const phones = [d.phone, d.whatsapp, d.altPhone].map(last10).filter(Boolean);
    const ig = igHandle(d.instagram), dom = domainOf(d.website), nm = normName(d.business), city = normName(d.city);
    const out = [];
    leads().forEach(l => {
      if (exceptId && String(l.id) === String(exceptId)) return;
      const why = [];
      const lp = [l.phone, l.whatsapp, l.altPhone].map(last10).filter(Boolean);
      if (phones.some(p => lp.includes(p))) why.push('same phone');
      if (ig && igHandle(l.instagram) === ig) why.push('same Instagram');
      if (dom && domainOf(l.website) === dom) why.push('same website');
      if (nm.length > 3 && normName(l.business) === nm && (!city || !l.city || normName(l.city) === city)) why.push('same name' + (city && l.city ? ' and city' : ''));
      if (why.length) out.push({ l, why });
    });
    return out;
  }
  function dupeModal(d, dupes) {
    S.pendingLead = d;
    openModal(`<div class="m-head"><div><h2>Already in your list?</h2><p>${esc(d.business)} looks like a lead you already have.</p></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="dupes">${dupes.slice(0, 4).map(x => `<div class="dupe"><div><b>${esc(x.l.business)}</b><small>${esc([x.l.id, x.l.city, x.l.phone].filter(Boolean).join(' · '))}</small><span class="pill Today">${esc(x.why.join(', '))}</span></div>
        <div class="dupe-b"><button class="btn primary sm" data-act="dupe-merge" data-id="${esc(x.l.id)}">${I('merge')} Add info to this lead</button><button class="btn line sm" data-act="open-lead" data-id="${esc(x.l.id)}">Open</button></div></div>`).join('')}</div>
      <p class="hint">"Add info" only fills the empty fields of the old lead and keeps your notes. Nothing is overwritten.</p>
      <div class="m-foot"><span class="sp"></span><button type="button" class="btn line" data-act="close-modal">Cancel</button><button type="button" class="btn line" data-act="dupe-new">Save as new lead</button></div>`);
  }
  function mergeInto(l, d) {
    const skip = ['id', '_create', 'date', 'business', 'stage', 'callStatus', 'calls', 'notes', 'updatedAt'];
    const patch = { id: l.id, business: l.business };
    Object.keys(d).forEach(k => { if (!skip.includes(k) && d[k] !== '' && d[k] != null && (l[k] === '' || l[k] == null)) patch[k] = d[k]; });
    if (d.notes && !String(l.notes || '').includes(d.notes)) patch.notes = (l.notes ? l.notes + ' | ' : '') + d.notes;
    const n = Object.keys(patch).length - 2;
    if (n) saveLeadPatch(patch, `Added ${plural(n, 'detail')} to ${l.business}`); else toast('Nothing new to add');
  }

  /* ---------- activities ---------- */
  const actSort = (a, b) => String(b.date).localeCompare(String(a.date)) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
  function leadActs(id) {
    const map = {};
    ((S.leadActs || {})[id] || []).forEach(a => { map[a.id] = a; });
    acts().forEach(a => { if (String(a.leadId) === String(id)) map[a.id] = a; });
    return Object.values(map).filter(a => !(S.deletedActs || {})[a.id]).sort(actSort);
  }
  function loadLeadActs(id) {
    S.leadActs = S.leadActs || {};
    if (isDemo() || S.leadActs[id] || S.offline) return;
    S.leadActs[id] = [];
    api('leadActivities', { id }).then(res => { S.leadActs[id] = res.activities || []; if (currentView() === 'lead' && S.leadId === id) render(); }).catch(() => { delete S.leadActs[id]; });
  }
  const newActId = () => 'A' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
  // Result se stage ka sujhav
  function suggestStage(l, result) {
    const st = l.stage || 'New';
    if (result === 'Order confirmed') return 'Won';
    if (result === 'Not interested') return st === 'Won' ? st : 'Lost';
    if (result === 'Catalog sent' && ['New', 'Contacted'].includes(st)) return 'Catalog sent';
    if (['Replied', 'Interested', 'Quote asked', 'Meeting fixed', 'Call back later'].includes(result) && st === 'New') return 'Contacted';
    return st;
  }
  function actForm(l, platform) {
    const L = S.data.lists;
    const p = platform || l.lastPlatform || platformsList()[0];
    const res0 = '';
    openModal(`<form id="actForm" data-id="${esc(l.id)}">
      <div class="m-head"><div><h2>Log activity</h2><p>${esc(l.business)}${l.lastContact ? ' · last contact ' + esc(fmtD(l.lastContact)) + (l.lastPlatform ? ' on ' + esc(l.lastPlatform) : '') : ' · first contact'}</p></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="fsec"><span class="cap">Where</span><input type="hidden" name="platform" value="${esc(p)}">
        <div class="pchips">${platformsList().map(x => `<button type="button" class="pchip${x === p ? ' on' : ''}" data-pick-plat="${esc(x)}">${pIcon(x)}${esc(x)}</button>`).join('')}</div>
        <div class="f2"><label class="field"><span>Direction</span><select name="direction"><option>Outgoing</option><option>Incoming</option></select></label>
          <label class="field"><span>Result</span>${select('result', outcomesList(), res0, true)}</label></div>
        <div id="callFields" class="${p === 'Call' ? '' : 'hidden'}"><label class="field"><span>Call status</span>${select('callStatus', (L.callStatuses || []).filter(x => x !== 'Not called'), l.callStatus && l.callStatus !== 'Not called' ? l.callStatus : 'Connected')}</label></div>
        <label class="field"><span>What did you send / what info did you get?</span><textarea name="info" rows="3" placeholder="e.g. Sent catalog. Owner wants 40 wooden chairs, opening in Jan, budget 2,500 per chair"></textarea></label></div>
      <div class="fsec"><span class="cap">Next step</span>
        <div class="f2"><label class="field"><span>Next action</span><input name="nextAction" placeholder="e.g. Send quote, call owner"></label><label class="field"><span>Next date</span><input type="date" name="nextDate" value="${esc(addDays(today(), 2))}"></label></div>${quickDates('nextDate')}</div>
      <details class="fsec more-sec"${l.stage === 'New' || !l.interest ? '' : ''}><summary><span class="cap">Update lead</span><em>interest, stage, quote</em></summary>
        <div class="f2"><label class="field"><span>Interest level</span>${select('interest', L.interests, l.interest || '', true)}</label><label class="field"><span>Stage</span>${select('stage', L.stages, l.stage || 'New')}</label></div>
        <div id="wonFields" class="f2 hidden"><label class="field"><span>Order value (₹)</span><input type="number" min="0" name="orderValue" value="${esc(l.orderValue || l.quote || '')}"></label><label class="field"><span>Order date</span><input type="date" name="orderDate" value="${esc(l.orderDate || today())}"></label></div>
        <div id="quoteField" class="hidden"><label class="field"><span>Quote value (₹)</span><input type="number" min="0" name="quote" value="${esc(l.quote || '')}"></label></div>
        <div id="lostField" class="hidden"><label class="field"><span>Lost reason</span>${select('lostReason', L.lostReasons, l.lostReason || '', true)}</label></div></details>
      <div class="m-foot"><span class="sp"></span><button type="button" class="btn line" data-act="close-modal">Cancel</button><button class="btn primary" type="submit">${I('check')} Save</button></div></form>`);
    toggleStageFields($('#actForm'));
  }
  function submitActivity(form) {
    const l = findLead(form.dataset.id);
    if (!l) return;
    const d = formData(form);
    if (!d.platform) { toast('Pick a platform', true); return; }
    const t = today();
    const activity = { id: newActId(), date: t, leadId: l.id, platform: d.platform, direction: d.direction, info: d.info, result: d.result, nextAction: d.nextAction, nextDate: d.nextDate, createdAt: nowStamp() };
    const lead = { id: l.id, business: l.business, lastContact: t, lastPlatform: d.platform };
    if (!l.firstSource) lead.firstSource = d.platform;
    if (d.nextDate) lead.nextFollowUp = d.nextDate;
    if (d.interest !== (l.interest || '')) lead.interest = d.interest;
    if (d.result === 'Not interested' && !d.interest) lead.interest = 'Not interested';
    if (d.stage && d.stage !== (l.stage || 'New')) lead.stage = d.stage;
    const st = lead.stage || l.stage;
    if (st === 'Won') { lead.orderValue = d.orderValue; lead.orderDate = d.orderDate || t; lead.nextFollowUp = ''; }
    if ((st === 'Quotation sent' || st === 'Negotiation') && d.quote) lead.quote = d.quote;
    if (st === 'Lost') { lead.lostReason = d.lostReason; lead.nextFollowUp = ''; }
    if (d.platform === 'Call') { lead.calls = num(l.calls) + 1; lead.lastCall = t; lead.callStatus = d.callStatus || 'Connected'; }
    else if (!l.callStatus || l.callStatus === 'Not called') { /* DM se bhi lead "contacted" maana jaaye */ }
    closeModal();
    enqueue('logActivity', { activity, lead }, `${d.platform} activity saved`);
  }

  /* ---------- lead profile ---------- */
  const LINKS = [
    ['phone', 'Call', 'phone', l => telLink(l.phone)], ['whatsapp', 'WhatsApp', 'wa', l => PMETA.WhatsApp.link(l)],
    ['altPhone', 'Alt phone', 'phone', l => telLink(l.altPhone)], ['email', 'Email', 'mail', l => (l.email ? 'mailto:' + l.email : '')],
    ['website', 'Website', 'globe', l => safeHref(l.website)], ['instagram', 'Instagram', 'insta', l => safeHref(l.instagram)],
    ['facebook', 'Facebook', 'fb', l => safeHref(l.facebook)], ['justdial', 'JustDial', 'star', l => safeHref(l.justdial)],
    ['indiamart', 'IndiaMART', 'store', l => safeHref(l.indiamart)], ['maps', 'Maps', 'pin', l => PMETA['Visit / Meeting'].link(l)]
  ];
  const linkIcons = l => LINKS.slice(4).map(x => { const h = x[3](l); return h ? `<a class="li" href="${esc(h)}" target="_blank" rel="noopener" title="${x[0] === 'facebook' && isLinkedIn(l.facebook) ? 'LinkedIn' : x[1]}">${ico(x[0] === 'facebook' && isLinkedIn(l.facebook) ? 'linkedin' : x[2])}</a>` : ''; }).join('');
  function tlItem(a) {
    const res = a.result ? `<span class="pill ${POSITIVE.includes(a.result) ? 'Won' : a.result === 'Not interested' ? 'Lost' : ''}">${esc(a.result)}</span>` : '';
    const time = a.createdAt && String(a.createdAt).length > 10 ? ' · ' + String(a.createdAt).slice(11, 16) : '';
    return `<div class="tl-item">${pIcon(a.platform)}<div class="tl-b"><div class="tl-h"><b>${esc(a.platform)}</b><span class="dir ${a.direction === 'Incoming' ? 'in' : ''}">${a.direction === 'Incoming' ? 'Incoming' : 'Outgoing'}</span>${res}<span class="sp"></span><small>${esc(fmtD(a.date))}${esc(time)}</small>
      <button class="tl-del" data-act="act-del" data-aid="${esc(a.id)}" title="Delete">${I('x')}</button></div>
      ${a.info ? `<p>${esc(a.info)}</p>` : ''}${a.nextAction || a.nextDate ? `<div class="tl-next">${I('arrowR')}${esc(a.nextAction || 'Follow up')}${a.nextDate ? ' · ' + esc(fmtD(a.nextDate)) : ''}</div>` : ''}</div></div>`;
  }
  function viewLead() {
    const l = findLead(S.leadId);
    if (!l) return `<div class="page-h"><div><a class="back" href="#leads">${I('chevL')} Leads</a><h1>Lead not found</h1><p>It may have been deleted or merged.</p></div></div>`;
    loadLeadActs(l.id);
    const list = leadActs(l.id);
    const links = LINKS.map(x => { const h = x[3](l); if (!h) return ''; const li = x[0] === 'facebook' && isLinkedIn(l.facebook); return `<a class="lnk" href="${esc(h)}" target="_blank" rel="noopener">${I(li ? 'linkedin' : x[2])}${li ? 'LinkedIn' : x[1]}</a>`; }).join('');
    const kv = (k, v) => (v === '' || v == null ? '' : `<div><span>${k}</span><b>${esc(v)}</b></div>`);
    const extra = ((S.data.leadFields || []).filter(f => f.key.startsWith('col:'))).map(f => kv(f.label, l[f.key])).join('');
    const info = [kv('Contact', l.contact), kv('Phone', l.phone), kv('Decision maker', l.decisionMaker), kv('Business type', l.type), kv('Segment', l.segment), kv('Business status', l.bizStatus), kv('Opening date', fmtD(l.openingDate)),
      kv('Area', l.area), kv('City', [l.city, l.state].filter(Boolean).join(', ')), kv('Address', l.address), kv('Size / seats', l.size), kv('Rating', l.rating), kv('Product', l.product), kv('Approx qty', l.qty),
      kv('Lead source', l.source), kv('First contact on', l.firstSource), kv('Total calls', num(l.calls) || ''), kv('Date added', fmtD(l.date)), kv('Contact channels', l.channels ? l.channels + ' of 10' : ''), extra].join('');
    const deal = [kv('Quote', num(l.quote) ? money(l.quote) : ''), kv('Order value', num(l.orderValue) ? money(l.orderValue) : ''), kv('Order date', fmtD(l.orderDate)), kv('Lost reason', l.lostReason)].join('');
    const quick = platformsList().slice(0, 6).map(p => `<button class="qp" data-act="log" data-id="${esc(l.id)}" data-p="${esc(p)}" title="Log ${esc(p)}">${pIcon(p, 26)}</button>`).join('');
    const timeline = `<div class="glass card"><div class="card-h"><span class="cap">Timeline · ${list.length}</span><div class="qps">${quick}</div></div>
      ${list.length ? `<div class="tl">${list.map(tlItem).join('')}</div>` : `<div class="empty">No activity yet. Tap a platform above after you call, DM or meet them.</div>`}</div>`;
    const right = `<div class="glass card"><div class="card-h"><span class="cap">Details</span><button class="more" data-act="edit-lead" data-id="${esc(l.id)}">${I('edit')} Edit</button></div><div class="kv">${info || '<div class="muted">No details yet.</div>'}</div></div>
      ${deal ? `<div class="glass card"><div class="card-h"><span class="cap">Deal</span></div><div class="kv">${deal}</div></div>` : ''}
      ${l.notes ? `<div class="glass card"><div class="card-h"><span class="cap">Notes</span></div><p class="note-full">${esc(l.notes)}</p></div>` : ''}`;
    return `<div class="page-h"><div><a class="back" href="#leads" data-act="back">${I('chevL')} Leads</a><h1>${esc(l.business)}</h1><p>${esc([l.contact, l.area, l.city, l.state].filter(Boolean).join(' · '))} · ${esc(l.id)}${l.updatedAt ? ' · updated ' + esc(timeAgo(l.updatedAt)) : ''}</p></div>
        <div class="ph-act"><button class="btn line" data-act="edit-lead" data-id="${esc(l.id)}">${I('edit')} Edit</button><button class="btn orange" data-act="log" data-id="${esc(l.id)}">${I('plus')} Log activity</button></div></div>
      <div class="meta-row">${l.interest ? `<span class="pill ${cls(l.interest)}">${esc(l.interest)}</span>` : ''}${stagePill(l)}${fuPill(l)}${l.priority ? `<span class="pill">Priority ${esc(l.priority)}</span>` : ''}${l.lastPlatform ? `<span class="pill">Last: ${esc(l.lastPlatform)}${l.lastContact ? ' · ' + esc(fmtD(l.lastContact)) : ''}</span>` : '<span class="pill Today">Never contacted</span>'}</div>
      ${links ? `<div class="lnks">${links}</div>` : `<div class="lnks"><button class="lnk add" data-act="edit-lead" data-id="${esc(l.id)}">${I('plus')} Add website, Instagram, address...</button></div>`}
      ${isMobile() ? timeline + right : `<div class="dash"><div class="col">${timeline}</div><div class="col">${right}</div></div>`}`;
  }

  /* ---------- channels ---------- */
  function chanStats(p, since) {
    const A = acts().filter(a => a.platform === p && (!since || a.date >= since));
    const reached = new Set(A.map(a => a.leadId));
    const replied = new Set(A.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)).map(a => a.leadId));
    return { A, total: A.length, reached: reached.size, replied: replied.size, positive: A.filter(a => POSITIVE.includes(a.result)).length, rate: reached.size ? replied.size / reached.size : 0 };
  }
  function chanRow(l, sub, p) {
    const h = p ? pmeta(p).link(l) : '';
    return `<div class="crow"><div class="cr-m clickable" data-act="open-lead" data-id="${esc(l.id)}"><b>${esc(l.business)}</b><small>${esc(sub)}</small></div>
      <div class="cr-a">${h ? `<a class="ibtn" href="${esc(h)}" target="_blank" rel="noopener" title="Open ${esc(p)}">${I('ext')}</a>` : ''}<button class="ibtn ok" data-act="log" data-id="${esc(l.id)}" data-p="${esc(p || '')}" title="Log activity">${I('plus')}</button></div></div>`;
  }
  const listCard = (title, rows, empty, more) => `<div class="glass card"><div class="card-h"><span class="cap">${title} · ${rows.length}</span>${more || ''}</div>${rows.length ? `<div class="clist">${rows.slice(0, 25).join('')}</div>${rows.length > 25 ? `<p class="hint">+${rows.length - 25} more</p>` : ''}` : `<div class="empty">${empty}</div>`}</div>`;
  function viewChannels() {
    const P = platformsList();
    const ch = P.includes(S.chan) ? S.chan : 'all';
    const since = addDays(today(), -29);
    const tabs = `<div class="fchips"><button class="fchip${ch === 'all' ? ' on' : ''}" data-chan="all">All channels</button>${P.map(p => `<button class="fchip${ch === p ? ' on' : ''}" data-chan="${esc(p)}">${pIcon(p, 18)}${esc(p)} <b>${chanStats(p, since).total}</b></button>`).join('')}</div>`;
    const head = `<div class="page-h"><div><h1>Channels</h1><p>Every call, DM and visit, per platform. Last 30 days. All of it is saved in the Activity Log sheet and the platform tabs.</p></div></div>`;
    const open = leads().filter(isOpen);
    const everOn = p => { const s = new Set(acts().filter(a => a.platform === p).map(a => String(a.leadId))); leads().forEach(l => { if (l.lastPlatform === p) s.add(String(l.id)); }); return s; };
    if (ch === 'all') {
      const cards = P.map(p => {
        const s = chanStats(p, since), on = everOn(p);
        const todo = open.filter(l => pmeta(p).link(l) && !on.has(String(l.id))).length;
        return `<button class="glass card ccard" data-chan="${esc(p)}"><div class="cc-h">${pIcon(p, 30)}<b>${esc(p)}</b></div>
          <div class="cc-n"><div><b>${s.total}</b><span>activities</span></div><div><b>${s.reached}</b><span>reached</span></div><div><b>${s.replied}</b><span>replied</span></div></div>
          <div class="cc-f"><span>${s.reached ? Math.round(s.rate * 100) + '% reply rate' : 'No outreach yet'}</span>${todo ? `<span class="pill Today">${todo} to contact</span>` : ''}</div></button>`;
      }).join('');
      const recent = acts().slice().sort(actSort).slice(0, 15).map(a => { const l = findLead(a.leadId); return l ? `<div class="feed-item" data-act="open-lead" data-id="${esc(l.id)}"><b>${esc(l.business)}</b><p>${esc(a.platform)} · ${esc(a.result || a.direction)}${a.info ? ' · ' + esc(a.info) : ''}</p><span class="t">${esc(fmtD(a.date))}${pIcon(a.platform, 18)}</span></div>` : ''; }).join('');
      return head + tabs + `<div class="cgrid">${cards}</div><div class="glass card"><div class="card-h"><span class="cap">Latest activity</span></div>${recent ? `<div class="feed">${recent}</div>` : '<div class="empty">Open a lead and tap "Log activity" after you call or DM them.</div>'}</div>`;
    }
    const p = ch, s = chanStats(p, since), on = everOn(p), t = today();
    const tile = (label, v, ic, hl) => `<div class="glass card tile${hl ? ' hl' : ''}"><div class="row"><span class="ico">${I(ic)}</span><span class="cap">${label}</span></div><div class="v">${v}</div></div>`;
    const tiles = `<div class="tiles">${tile('Activities', s.total, 'chat')}${tile('Leads reached', s.reached, 'users')}${tile('Replied', s.replied, 'check')}${tile('Reply rate', s.reached ? Math.round(s.rate * 100) + '%' : '–', 'trend', true)}</div>`;
    const prioRank = l => ({ A: 0, B: 1, C: 2 }[l.priority] ?? 3);
    const todo = open.filter(l => pmeta(p).link(l) && !on.has(String(l.id))).sort((a, b) => prioRank(a) - prioRank(b) || String(b.date).localeCompare(String(a.date)))
      .map(l => chanRow(l, [l.priority ? 'Priority ' + l.priority : '', l.type, l.city].filter(Boolean).join(' · '), p));
    const lastOn = {};
    acts().filter(a => a.platform === p).sort(actSort).forEach(a => { if (!lastOn[a.leadId]) lastOn[a.leadId] = a; });
    const waiting = Object.values(lastOn).filter(a => a.direction !== 'Incoming' && (!a.result || a.result === 'No reply') && a.date <= addDays(t, -2))
      .map(a => findLead(a.leadId)).filter(l => l && isOpen(l)).map(l => chanRow(l, `Sent ${fmtD(lastOn[l.id].date)}${lastOn[l.id].info ? ' · ' + lastOn[l.id].info : ''}`, p));
    const due = open.filter(l => l.lastPlatform === p && l.nextFollowUp && l.nextFollowUp <= t).sort((a, b) => String(a.nextFollowUp).localeCompare(String(b.nextFollowUp)))
      .map(l => chanRow(l, (l.nextFollowUp < t ? 'Overdue · ' : 'Today · ') + fmtD(l.nextFollowUp), p));
    const recent = s.A.slice().sort(actSort).slice(0, 30).map(a => { const l = findLead(a.leadId); return l ? `<div class="feed-item" data-act="open-lead" data-id="${esc(l.id)}"><b>${esc(l.business)}</b><p>${esc(a.direction)}${a.result ? ' · ' + esc(a.result) : ''}${a.info ? ' · ' + esc(a.info) : ''}</p><span class="t">${esc(fmtD(a.date))}</span></div>` : ''; }).join('');
    const noLink = p === 'Call' || p === 'WhatsApp' ? 'phone number' : p === 'Email' ? 'email' : p === 'Visit / Meeting' ? 'address or Maps link' : p + ' link';
    const left = listCard('To contact', todo, `No open lead with a ${esc(noLink)} is waiting. Add links in a lead's Edit form.`, '') + listCard('Waiting for reply', waiting, 'No one is waiting. Messages with no reply for 2+ days show here.');
    const right = listCard('Follow-up due', due, 'No follow-ups due on this channel.') + `<div class="glass card"><div class="card-h"><span class="cap">Recent on ${esc(p)}</span></div>${recent ? `<div class="feed">${recent}</div>` : '<div class="empty">Nothing in the last 90 days.</div>'}</div>`;
    return head + tabs + tiles + (isMobile() ? left + right : `<div class="row2">${'<div class="col">' + left + '</div><div class="col">' + right + '</div>'}</div>`);
  }

  /* ---------- analytics ---------- */
  function heatmap(list) {
    const H0 = 8, H1 = 22, days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const g = days.map(() => new Array(H1 - H0 + 1).fill(0));
    list.forEach(a => {
      const m = /^(\d{4}-\d{2}-\d{2})T(\d{2})/.exec(a.createdAt || '');
      if (!m) return;
      const h = +m[2]; if (h < H0 || h > H1) return;
      const dw = (new Date(m[1] + 'T00:00:00').getDay() + 6) % 7;
      g[dw][h - H0]++;
    });
    const max = Math.max(1, ...g.flat());
    let best = null;
    g.forEach((r, d) => r.forEach((v, h) => { if (v && (!best || v > best.v)) best = { v, d, h }; }));
    const lab = h => (h % 12 || 12) + (h < 12 ? 'a' : 'p');
    return { html: `<div class="heat"><div class="hr"><span></span>${g[0].map((_, i) => `<em>${i % 2 === 0 ? lab(H0 + i) : ''}</em>`).join('')}</div>
      ${g.map((r, d) => `<div class="hr"><span>${days[d]}</span>${r.map((v, i) => `<i title="${days[d]} ${lab(H0 + i)}: ${v}" style="opacity:${v ? .18 + .82 * v / max : 1};background:${v ? 'var(--accent)' : 'var(--line)'}"></i>`).join('')}</div>`).join('')}</div>`,
      best: best ? `${days[best.d]} around ${lab(H0 + best.h)}` : '' };
  }
  function monthBars(L, A) {
    const t = today(); const months = [];
    for (let i = 5; i >= 0; i--) { const d = new Date(t.slice(0, 7) + '-01T00:00:00'); d.setMonth(d.getMonth() - i); months.push(localISO(d).slice(0, 7)); }
    const rows = months.map(m => ({ m, leads: L.filter(l => String(l.date).startsWith(m)).length, won: L.filter(l => l.stage === 'Won' && String(l.orderDate).startsWith(m)).length, acts: A.filter(a => String(a.date).startsWith(m)).length, rev: L.filter(l => l.stage === 'Won' && String(l.orderDate).startsWith(m)).reduce((s, l) => s + num(l.orderValue), 0) }));
    const W = 600, H = 200, pb = 34, pt = 8, pl = 30, max = niceMax(Math.max(1, ...rows.map(r => Math.max(r.leads, r.acts))));
    const bw = (W - pl) / rows.length, y = v => pt + (H - pt - pb) * (1 - v / max);
    const grid = [0, .5, 1].map(f => `<line x1="${pl}" x2="${W}" y1="${y(max * f)}" y2="${y(max * f)}"/><text x="0" y="${y(max * f) + 3}">${Math.round(max * f)}</text>`).join('');
    const ser = [['acts', 'Activities', S.settings.accent], ['leads', 'New leads', '#94A3B8'], ['won', 'Won', S.settings.highlight]];
    const bars = rows.map((r, i) => ser.map((s, j) => { const w = bw * .2, x = pl + i * bw + bw * .17 + j * (w + 2); return `<rect x="${x}" y="${y(r[s[0]])}" width="${w}" height="${Math.max(0, H - pb - y(r[s[0]]))}" rx="2" fill="${s[2]}"><title>${MON[+r.m.slice(5) - 1]}: ${r[s[0]]} ${s[1].toLowerCase()}</title></rect>`; }).join('') +
      `<text x="${pl + i * bw + bw / 2}" y="${H - 18}" text-anchor="middle">${MON[+r.m.slice(5) - 1]}</text><text x="${pl + i * bw + bw / 2}" y="${H - 4}" text-anchor="middle">${r.rev ? money(r.rev) : ''}</text>`).join('');
    return `<div class="glass card chart"><div class="card-h"><span class="cap">Last 6 months</span></div><svg viewBox="0 0 ${W} ${H}"><g class="grid">${grid}</g>${bars}</svg>
      <div class="legend-inline">${ser.map(s => `<span><span class="dotc" style="background:${s[2]};border-radius:2px"></span>${s[1]}</span>`).join('')}<span>Revenue under each month</span></div></div>`;
  }
  function viewAnalytics() {
    const R = ranges(S.period).cur;
    const L = leads(), A = acts();
    const AR = A.filter(a => inR(a.date, R)), LR = L.filter(l => inR(l.date, R));
    const firstAct = {};
    A.forEach(a => { if (!firstAct[a.leadId] || a.date < firstAct[a.leadId]) firstAct[a.leadId] = a.date; });
    const dd = (a, b) => Math.max(0, Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000));
    const avg = arr => (arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : null);
    const toFirst = avg(LR.filter(l => l.date && (firstAct[l.id] || l.lastContact)).map(l => dd(l.date, firstAct[l.id] || l.lastContact)));
    const wonR = L.filter(l => l.stage === 'Won' && inR(l.orderDate, R));
    const toWin = avg(wonR.filter(l => l.date && l.orderDate).map(l => dd(l.date, l.orderDate)));
    const reached = new Set(AR.map(a => a.leadId));
    const replied = new Set(AR.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)).map(a => a.leadId));
    const tile = (label, v, sub, ic, hl) => `<div class="glass card tile${hl ? ' hl' : ''}"><div class="row"><span class="ico">${I(ic)}</span><span class="cap">${label}</span></div><div class="v">${v}</div><div class="s">${sub}</div></div>`;
    const tiles = `<div class="tiles">${tile('Activities', AR.length, `${reached.size} leads reached`, 'chat')}${tile('Reply rate', reached.size ? Math.round([...replied].filter(x => reached.has(x)).length / reached.size * 100) + '%' : '–', `${replied.size} leads replied`, 'trend')}
      ${tile('Days to first contact', toFirst == null ? '–' : trim1(toFirst), 'average, after adding a lead', 'bell')}${tile('Days to win', toWin == null ? '–' : trim1(toWin), `${plural(wonR.length, 'order')} · ${money(wonR.reduce((s, l) => s + num(l.orderValue), 0))}`, 'rupee', true)}</div>`;
    // Channel comparison
    const leadWonBy = {};
    L.filter(l => l.stage === 'Won' && inR(l.orderDate, R)).forEach(l => { const k = l.lastPlatform || '—'; leadWonBy[k] = (leadWonBy[k] || 0) + 1; });
    const chRows = platformsList().map(p => { const s = AR.filter(a => a.platform === p); const re = new Set(s.map(a => a.leadId)); const rp = new Set(s.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)).map(a => a.leadId)); return { p, n: s.length, re: re.size, rp: rp.size, pos: s.filter(a => POSITIVE.includes(a.result)).length, won: leadWonBy[p] || 0, rate: re.size ? [...rp].filter(x => re.has(x)).length / re.size : 0 }; }).filter(r => r.n || r.won);
    const chTable = `<div class="glass card"><div class="card-h"><span class="cap">Channel comparison</span><a class="more" href="#channels">Channels ${I('chevR')}</a></div>${chRows.length ? `<div class="tbl-wrap"><table><thead><tr><th>Channel</th><th class="num">Activities</th><th class="num">Reached</th><th class="num">Replied</th><th class="num">Reply rate</th><th class="num">Positive</th><th class="num" title="Orders where this was the last channel used">Won</th></tr></thead><tbody>
      ${chRows.sort((a, b) => b.n - a.n).map(r => `<tr class="clickable" data-chan="${esc(r.p)}"><td><span class="pcell">${pIcon(r.p, 20)}${esc(r.p)}</span></td><td class="num">${r.n}</td><td class="num">${r.re}</td><td class="num">${r.rp}</td><td class="num"><b>${r.re ? Math.round(r.rate * 100) + '%' : '–'}</b></td><td class="num">${r.pos}</td><td class="num">${r.won}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Log activities on leads to compare channels.</div>'}</div>`;
    // First source / type / segment performance
    const perf = (keyFn, title, note) => {
      const g = {};
      LR.forEach(l => { const k = keyFn(l) || 'Not set'; const x = g[k] = g[k] || { k, n: 0, c: 0, w: 0, rev: 0 }; x.n++; if (l.lastContact || firstAct[l.id] || (l.callStatus && l.callStatus !== 'Not called')) x.c++; if (l.stage === 'Won') { x.w++; x.rev += num(l.orderValue); } });
      const rows = Object.values(g).sort((a, b) => b.n - a.n);
      const max = Math.max(1, ...rows.map(r => r.n));
      return `<div class="glass card"><div class="card-h"><span class="cap">${title}</span>${note ? `<span class="hint">${note}</span>` : ''}</div>${rows.length ? `<div class="hbars">${rows.slice(0, 10).map((r, i) => `<div class="hbar"><span title="${esc(r.k)}">${esc(r.k)}</span><span class="tr"><span style="width:${r.n / max * 100}%;background:${COLORS[i % COLORS.length]}"></span></span><em>${plural(r.n, 'lead')} · ${r.w} won${r.n ? ' · ' + Math.round(r.w / r.n * 100) + '%' : ''}${r.rev ? ' · ' + money(r.rev) : ''}</em></div>`).join('')}</div>` : '<div class="empty">No leads in this period.</div>'}</div>`;
    };
    const hm = heatmap(A.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)).length >= 5 ? A.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)) : A);
    const heatCard = `<div class="glass card"><div class="card-h"><span class="cap">Best time to reach out</span></div>${hm.best ? `<p class="hint" style="margin:0 0 10px">Most ${A.filter(a => a.direction === 'Incoming' || POSITIVE.includes(a.result)).length >= 5 ? 'replies' : 'activity'}: <b>${esc(hm.best)}</b> (last 90 days)</p>` : ''}${hm.html}</div>`;
    const hasSeg = L.some(l => l.segment);
    return `<div class="page-h"><div><h1>Analytics</h1><p>How each channel, source and business type is working.</p></div>${periodSeg()}</div>${tiles}${chTable}
      ${isMobile() ? monthBars(L, A) + heatCard : `<div class="row2">${monthBars(L, A)}${heatCard}</div>`}
      <div class="row2">${perf(l => l.firstSource || l.source, 'Where leads came from', 'first contact, else lead source')}${perf(l => l.type, 'Business type conversion')}</div>
      ${hasSeg ? `<div class="row2">${perf(l => l.segment, 'Segment')}${perf(l => l.priority ? 'Priority ' + l.priority : '', 'Priority')}</div>` : ''}`;
  }

  /* ================= modals ================= */
  function select(name, opts, val, blank) {
    opts = (opts || []).slice();
    if (val && !opts.includes(val)) opts.unshift(val);
    return `<select name="${name}">${blank ? '<option value=""></option>' : ''}${opts.map(o => `<option${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  }
  function openModal(html) {
    hideTip();
    $('#modalCard').innerHTML = html;
    $('#modal').classList.remove('hidden');
    paintIcons($('#modalCard'));
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { $('#modal').classList.add('hidden'); $('#modalCard').innerHTML = ''; document.body.style.overflow = ''; }
  const findLead = id => leads().find(l => String(l.id) === String(id));
  const quickDates = f => `<div class="quick" data-quick="${f}">${(S.settings.quickDays || []).map(d => `<button type="button" data-days="${d}">${num(d) === 1 ? 'Tomorrow' : num(d) === 30 ? '+1 month' : '+' + d + ' days'}</button>`).join('')}<button type="button" data-days="">No date</button></div>`;

  function leadForm(l) {
    const isNew = !l;
    l = l || { date: today(), stage: 'New', callStatus: 'Not called', calls: 0 };
    const L = S.data.lists;
    const f = (n, label, type, extra) => `<label class="field"><span>${label}</span><input name="${esc(n)}" type="${type || 'text'}" value="${esc(l[n] == null ? '' : l[n])}"${extra || ''}></label>`;
    const s = (n, label, opts) => `<label class="field"><span>${label}</span>${select(n, opts, l[n] || '', true)}</label>`;
    openModal(`<form id="leadForm" data-id="${esc(l.id || '')}">
      <div class="m-head"><div><h2>${isNew ? 'New lead' : esc(l.business)}</h2><p>${isNew ? 'A new row is added to your sheet on save' : esc(l.id) + (l.updatedAt ? ' · updated ' + esc(timeAgo(l.updatedAt)) : '')}</p></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="fsec"><span class="cap">Business</span>${f('business', 'Business name *', 'text', ' required')}
        <div class="f2">${f('contact', 'Contact person')}${f('phone', 'Phone', 'tel', ' inputmode="tel"')}</div>
        <div class="f2">${f('city', 'City')}${s('state', 'State', L.states)}</div>
        <div class="f2">${s('type', 'Business type', L.types)}${s('product', 'Product interest', L.products)}</div>
        <div class="f2">${f('qty', 'Approx qty', 'number', ' inputmode="numeric" min="0"')}${s('source', 'Lead source', L.sources)}</div></div>
      <div class="fsec"><span class="cap">Calling status</span>
        <div class="f2">${s('callStatus', 'Call status', L.callStatuses)}${s('interest', 'Interest level', L.interests)}</div>
        <div class="f2">${s('stage', 'Stage', L.stages)}${f('calls', 'Total calls', 'number', ' inputmode="numeric" min="0"')}</div>
        <div class="f2">${f('lastCall', 'Last call date', 'date')}${f('nextFollowUp', 'Next follow-up', 'date')}</div>${quickDates('nextFollowUp')}</div>
      <div class="fsec"><span class="cap">Deal</span>
        <div class="f2">${f('quote', 'Quote value (₹)', 'number', ' inputmode="numeric" min="0"')}${f('orderValue', 'Order value (₹)', 'number', ' inputmode="numeric" min="0"')}</div>
        <div class="f2">${f('orderDate', 'Order date', 'date')}${s('lostReason', 'Lost reason', L.lostReasons)}</div></div>
      <details class="fsec more-sec"${['website', 'instagram', 'facebook', 'justdial', 'indiamart', 'maps', 'email', 'whatsapp', 'address', 'area'].some(k => l[k]) || isNew ? ' open' : ''}><summary><span class="cap">Links and address</span><em>website, Instagram, JustDial...</em></summary>
        <div class="f2">${f('whatsapp', 'WhatsApp (if different)', 'tel', ' inputmode="tel"')}${f('altPhone', 'Alt phone / landline', 'tel', ' inputmode="tel"')}</div>
        <div class="f2">${f('email', 'Email', 'text', ' inputmode="email"')}${f('website', 'Website', 'text', ' inputmode="url" placeholder="brewcafe.in"')}</div>
        <div class="f2">${f('instagram', 'Instagram', 'text', ' placeholder="@handle or link"')}${f('facebook', 'Facebook / LinkedIn', 'text', ' inputmode="url"')}</div>
        <div class="f2">${f('justdial', 'JustDial link', 'text', ' inputmode="url"')}${f('indiamart', 'IndiaMART link', 'text', ' inputmode="url"')}</div>
        <div class="f2">${f('maps', 'Google Maps link', 'text', ' inputmode="url"')}${f('area', 'Area / locality')}</div>
        <label class="field"><span>Full address</span><textarea name="address" rows="2">${esc(l.address || '')}</textarea></label></details>
      <details class="fsec more-sec"${['segment', 'priority', 'bizStatus', 'decisionMaker', 'size', 'rating', 'openingDate', 'firstSource'].some(k => l[k]) ? ' open' : ''}><summary><span class="cap">Profile</span><em>segment, priority, decision maker...</em></summary>
        <div class="f2">${s('segment', 'Segment', SEGMENTS)}${s('priority', 'Priority', PRIORITIES)}</div>
        <div class="f2">${s('bizStatus', 'Business status', BIZ_STATUS)}${f('openingDate', 'Opening date', 'date')}</div>
        <div class="f2">${s('decisionMaker', 'Decision maker', DECISION)}${f('size', 'Size / seats / staff')}</div>
        <div class="f2">${f('rating', 'Rating (reviews)', 'text', ' placeholder="4.3 (210)"')}${s('firstSource', 'First contact on', platformsList())}</div>
        ${((S.data.leadFields || []).filter(x => x.key.startsWith('col:') && !x.readonly)).map(x => f(x.key, esc(x.label))).join('')}</details>
      <div class="fsec"><span class="cap">Notes</span><label class="field"><textarea name="notes" rows="3" placeholder="Anything to remember about this lead">${esc(l.notes || '')}</textarea></label>${f('date', 'Date added', 'date')}</div>
      <div class="m-foot">${isNew ? '' : `<button type="button" class="btn danger sm" data-act="delete-lead" data-id="${esc(l.id)}">${I('trash')}</button>`}<span class="sp"></span><button type="button" class="btn line" data-act="close-modal">Cancel</button><button class="btn primary" type="submit">Save</button></div></form>`);
  }
  function toggleStageFields(form) {
    const st = form.querySelector('[name=stage]').value;
    const tg = (id, show) => { const e = form.querySelector(id); if (e) e.classList.toggle('hidden', !show); };
    tg('#wonFields', st === 'Won');
    tg('#quoteField', st === 'Quotation sent' || st === 'Negotiation');
    tg('#lostField', st === 'Lost');
  }
  function fillTpl(text, l) {
    const s = S.settings;
    const map = { contact: l.contact || 'there', business: l.business || '', city: l.city || '', company: s.company || '', me: s.userName || '' };
    return String(text).replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
  }
  function waPicker(l) {
    if (!waNumber(l.phone)) { toast('This lead has no phone number', true); return; }
    const tpls = S.settings.waTemplates || [];
    openModal(`<div class="m-head"><div><h2>WhatsApp ${esc(l.contact || l.business)}</h2><p>${esc(l.phone)}</p></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="tpl-pick">${tpls.map((tp, i) => `<button type="button" data-act="wa-send" data-id="${esc(l.id)}" data-ti="${i}"><b>${esc(tp.name)}</b><span>${esc(fillTpl(tp.text, l))}</span></button>`).join('')}
        <button type="button" data-act="wa-send" data-id="${esc(l.id)}" data-ti="-1"><b>Blank message</b><span>Open the chat without text</span></button></div>
      <p class="hint" style="margin-top:12px">Edit templates in Settings › Business.</p>`);
  }
  function moreMenu() {
    openModal(`<div class="m-head"><div><h2>Menu</h2></div><button type="button" class="ibtn" data-act="close-modal">${I('x')}</button></div>
      <div class="menu-list">${NAV.filter(n => !MOB_NAV.includes(n[0])).map(n => `<a href="#${n[0]}" data-act="close-modal">${I(n[2])}${n[1]}</a>`).join('')}
        <button type="button" data-act="theme">${I(S.settings.theme === 'dark' ? 'sun' : 'moon')}${S.settings.theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
        <button type="button" data-act="lock-now">${I('lock')}Lock now</button></div>`);
  }

  const formData = form => { const o = {}; Array.from(form.elements).forEach(el => { if (el.name) o[el.name] = el.value.trim(); }); return o; };
  const setBusy = (form, on) => form.querySelectorAll('button').forEach(b => { b.disabled = on; });
  function go(view) { if (currentView() === view) render(); else location.hash = view; }
  function saveLeadPatch(patch, msg) {
    if (patch.stage === 'Won' && !patch.orderDate) patch.orderDate = today();
    enqueue('saveLead', patch, msg);
  }
  function toggleTheme() {
    const t = S.settings.theme === 'dark' ? 'light' : 'dark';
    S.settings = mergeSettings(Object.assign({}, S.settings, { theme: t }));
    if (S.draft) S.draft.theme = t;
    applyLook(S.draft ? mergeSettings(S.draft) : S.settings);
    render();
    enqueue('saveSettings', { settings: S.settings });
  }

  /* ================= events ================= */
  document.addEventListener('click', e => {
    const k = e.target.closest('[data-key]');
    if (k && k.closest('#keypad')) { pinKey(k.dataset.key); return; }

    const tip = $('#mapTip');
    if (tip && !tip.classList.contains('hidden') && !e.target.closest('#mapTip') && !e.target.closest('path[data-state]')) hideTip();
    const path = e.target.closest('path[data-state]');
    if (path) {
      if (currentView() === 'states') { S.selState = path.dataset.state; render(); }
      else showTip(path.dataset.state, e.clientX, e.clientY, true);
      return;
    }
    const ps = e.target.closest('[data-pick-stage]');
    if (ps) {
      const form = ps.closest('form');
      form.querySelector('[name=stage]').value = ps.dataset.pickStage;
      form.querySelectorAll('[data-pick-stage]').forEach(b => b.classList.toggle('on', b === ps));
      toggleStageFields(form);
      return;
    }

    const pp = e.target.closest('[data-pick-plat]');
    if (pp) {
      const form = pp.closest('form');
      form.querySelector('[name=platform]').value = pp.dataset.pickPlat;
      form.querySelectorAll('[data-pick-plat]').forEach(b => b.classList.toggle('on', b === pp));
      const cf = form.querySelector('#callFields'); if (cf) cf.classList.toggle('hidden', pp.dataset.pickPlat !== 'Call');
      return;
    }
    const chn = e.target.closest('[data-chan]');
    if (chn) { S.chan = chn.dataset.chan; go('channels'); return; }
    const t = e.target.closest('[data-act],[data-filter],[data-step],[data-days],[data-period],[data-metric],[data-tab],[data-set],[data-bg],[data-color],[data-move]');
    if (!t) return;
    const ds = t.dataset;
    if (ds.set) {
      S.draft[ds.set] = ds.val;
      if (ds.set === 'period') S.period = ds.val;
      if (ds.set === 'mapMetric') S.mapMetric = ds.val;
      previewDraft(); render(); return;
    }
    if (ds.period) { S.period = ds.period; render(); return; }
    if (ds.metric) { S.mapMetric = ds.metric; render(); return; }
    if (ds.tab) { S.setTab = ds.tab; render(); return; }
    if (ds.bg) { S.draft.bg = ds.bg; previewDraft(); render(); return; }
    if (ds.color) { S.draft[ds.color] = ds.val; previewDraft(); render(); return; }
    if (ds.move) {
      const arr = S.draft.cards;
      const i = arr.findIndex(c => c.id === ds.move);
      const col = (CARDS.find(x => x.id === ds.move) || {}).col;
      const dir = Number(ds.dir);
      let j = i + dir;
      while (j >= 0 && j < arr.length && (CARDS.find(x => x.id === arr[j].id) || {}).col !== col) j += dir;
      if (j >= 0 && j < arr.length) { [arr[i], arr[j]] = [arr[j], arr[i]]; render(); }
      return;
    }
    if (ds.filter) { S.filter = ds.filter; S.leadLimit = 0; render(); return; }
    if (ds.step) { const inp = t.closest('form').querySelector(`[name=${ds.for}]`); inp.value = Math.max(0, num(inp.value) + Number(ds.step)); return; }
    if (ds.days !== undefined && t.closest('.quick')) {
      const box = t.closest('.quick');
      box.closest('form').querySelector(`[name=${box.dataset.quick}]`).value = ds.days ? addDays(today(), Number(ds.days)) : '';
      box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === t));
      return;
    }

    const act = ds.act;
    if (!act) return;
    if (t.tagName === 'A' && t.getAttribute('href') === '#') e.preventDefault();
    if (act === 'new-lead') leadForm(null);
    else if (act === 'edit-lead') { const l = findLead(ds.id); if (l) leadForm(l); }
    else if (act === 'open-lead') { closeModal(); location.hash = 'lead/' + encodeURIComponent(ds.id); }
    else if (act === 'back') { if (history.length > 1 && S.cameFrom) { e.preventDefault(); history.back(); } }
    else if (act === 'log' || act === 'call-done') { const l = findLead(ds.id); if (l) actForm(l, act === 'call-done' ? 'Call' : ds.p); }
    else if (act === 'act-del') { if (confirm('Delete this activity from the sheet?')) enqueue('deleteActivity', { id: ds.aid }, 'Activity deleted'); }
    else if (act === 'dupe-merge') { const l = findLead(ds.id); const d = S.pendingLead; closeModal(); if (l && d) { mergeInto(l, d); location.hash = 'lead/' + encodeURIComponent(l.id); } S.pendingLead = null; }
    else if (act === 'dupe-new') { const d = S.pendingLead; closeModal(); S.pendingLead = null; if (d) saveLeadPatch(d, 'Lead added'); }
    else if (act === 'move-lead') { const l = findLead(ds.id); if (l) moveForm(l); }
    else if (act === 'wa') { const l = findLead(ds.id); if (l) waPicker(l); }
    else if (act === 'wa-send') {
      const l = findLead(ds.id);
      const tp = (S.settings.waTemplates || [])[Number(ds.ti)];
      window.open('https://wa.me/' + waNumber(l.phone) + (tp ? '?text=' + encodeURIComponent(fillTpl(tp.text, l)) : ''), '_blank', 'noopener');
      closeModal();
    }
    else if (act === 'close-modal') closeModal();
    else if (act === 'more') moreMenu();
    else if (act === 'theme') { closeModal(); toggleTheme(); }
    else if (act === 'sync') sync();
    else if (act === 'logout') { if (confirm('Log out from this device?')) logout(); }
    else if (act === 'lock-now') { closeModal(); lockNow(); }
    else if (act === 'clear-stage') { S.stageFilter = ''; render(); }
    else if (act === 'clear-state') { S.stateFilter = ''; render(); }
    else if (act === 'clear-search') { S.search = ''; render(); }
    else if (act === 'clear-sel') { S.selState = ''; render(); }
    else if (act === 'more-leads') { S.leadLimit = (S.leadLimit || 150) + 150; render(); }
    else if (act === 'stage-leads') { S.filter = 'all'; S.stateFilter = ''; S.stageFilter = ds.stage; go('leads'); }
    else if (act === 'state-leads') { hideTip(); S.filter = 'all'; S.stageFilter = ''; S.stateFilter = ds.state; go('leads'); }
    else if (act === 'open-state') { hideTip(); S.selState = ds.state; go('states'); }
    else if (act === 'goto-filter') { S.filter = ds.f; S.stageFilter = ''; S.stateFilter = ''; go('leads'); }
    else if (act === 'delete-lead') {
      const l = findLead(ds.id);
      if (l && confirm(`Delete "${l.business}" from the sheet?`)) { closeModal(); enqueue('deleteLead', { id: l.id }, 'Lead deleted'); }
    }
    else if (act === 'plat-edit') { S.editPlat = (S.data.platforms || []).find(r => r.week === ds.week && r.platform === ds.platform); render(); }
    else if (act === 'plat-new') { S.editPlat = null; render(); }
    else if (act === 'plat-del') { const p = S.editPlat; if (p && confirm('Delete this entry?')) write('savePlatform', { week: p.week, platform: p.platform, _delete: true }, 'Entry deleted').then(() => { S.editPlat = null; render(); }).catch(() => {}); }
    else if (act === 'daily-pick') { S.dailyDate = ds.date; render(); }
    else if (act === 'daily-del') { const d = S.dailyDate || today(); if (confirm(`Delete the entry for ${fmtD(d)}?`)) write('saveDaily', { date: d, _delete: true }, 'Entry deleted').catch(() => {}); }
    else if (act === 'tpl-add') { S.draft.waTemplates = (S.draft.waTemplates || []).concat([{ name: 'New template', text: 'Hi {contact}, ' }]); render(); }
    else if (act === 'tpl-del') { S.draft.waTemplates.splice(Number(ds.ti), 1); render(); }
    else if (act === 'clear-photos') { S.draft.logoUrl = ''; S.draft.avatarUrl = ''; render(); }
    else if (act === 'set-cancel') { S.draft = null; applyLook(S.settings); S.period = S.settings.period; S.mapMetric = S.settings.mapMetric; render(); toast('Changes discarded'); }
    else if (act === 'set-reset') {
      if (confirm('Reset the look and overview to default? Names, photos and templates are kept.')) {
        const d = S.draft;
        S.draft = Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), { company: d.company, userName: d.userName, logoUrl: d.logoUrl, avatarUrl: d.avatarUrl, waTemplates: d.waTemplates, revenueTarget: d.revenueTarget, bgUrl: d.bgUrl, autoLock: d.autoLock });
        previewDraft(); render();
      }
    }
    else if (act === 'set-save') saveSettings();
  });

  // Pipeline drag and drop (desktop)
  document.addEventListener('dragstart', e => {
    const c = e.target.closest && e.target.closest('[data-drag]');
    if (!c) return;
    e.dataTransfer.setData('text/plain', c.dataset.drag);
    e.dataTransfer.effectAllowed = 'move';
    c.classList.add('drag');
  });
  document.addEventListener('dragend', e => { const c = e.target.closest && e.target.closest('[data-drag]'); if (c) c.classList.remove('drag'); document.querySelectorAll('.kcol.over').forEach(x => x.classList.remove('over')); });
  document.addEventListener('dragover', e => {
    const col = e.target.closest && e.target.closest('[data-drop]');
    if (!col) return;
    e.preventDefault();
    document.querySelectorAll('.kcol.over').forEach(x => { if (x !== col) x.classList.remove('over'); });
    col.classList.add('over');
  });
  document.addEventListener('drop', e => {
    const col = e.target.closest && e.target.closest('[data-drop]');
    if (!col) return;
    e.preventDefault();
    col.classList.remove('over');
    const l = findLead(e.dataTransfer.getData('text/plain'));
    const to = col.dataset.drop;
    if (!l || (l.stage || 'New') === to) return;
    if (to === 'Won' || to === 'Lost' || to === 'Quotation sent') moveForm(l, to);
    else saveLeadPatch({ id: l.id, business: l.business, stage: to }, `Moved to ${to}`);
  });

  function saveSettings() {
    const d = mergeSettings(S.draft);
    if (!Array.isArray(d.quickDays)) d.quickDays = String(d.quickDays).split(',').map(x => parseInt(x, 10)).filter(x => x > 0 && x < 366).slice(0, 8);
    if (!d.quickDays.length) d.quickDays = DEFAULTS.quickDays;
    d.revenueTarget = num(d.revenueTarget);
    d.autoLock = num(d.autoLock);
    const dial = $('#dialTarget');
    const newDial = dial ? num(dial.value) : null;
    const rem = $('#rememberDev');
    if (rem && S.pin) { if (rem.checked) { store.set('pin', S.pin); sess.del('pin'); } else { store.del('pin'); sess.set('pin', S.pin); } }
    S.settings = d;
    S.draft = null;
    applyLook(d);
    enqueue('saveSettings', { settings: d }, 'Settings saved');
    if (newDial !== null && newDial !== num(S.data.lists.dialTarget)) write('saveLists', Object.assign({}, S.data.lists, { dialTarget: newDial }), null).catch(() => {});
  }

  document.addEventListener('pointermove', e => {
    const path = e.target.closest && e.target.closest('path[data-state]');
    const tip = $('#mapTip');
    if (path && e.pointerType === 'mouse') showTip(path.dataset.state, e.clientX, e.clientY, false);
    else if (tip && !tip.dataset.pinned && !tip.classList.contains('hidden') && !(e.target.closest && e.target.closest('#mapTip'))) hideTip();
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'globalSearch') {
      S.search = t.value;
      clearTimeout(S._st);
      S._st = setTimeout(() => {
        if (currentView() !== 'leads' && S.search) { S.filter = 'all'; location.hash = 'leads'; } else render();
        setTimeout(() => { const g = $('#globalSearch'); g.focus(); g.setSelectionRange(g.value.length, g.value.length); }, 0);
      }, 250);
      return;
    }
    if (t.dataset.range) {
      S.draft[t.dataset.range] = num(t.value);
      const o = document.getElementById('out-' + t.dataset.range);
      if (o) o.textContent = t.value + t.dataset.unit;
      previewDraft();
      return;
    }
    if (t.dataset.text) { S.draft[t.dataset.text] = t.value; return; }
    if (t.dataset.tpl !== undefined) { S.draft.waTemplates[Number(t.dataset.tpl)][t.dataset.k] = t.value; return; }
    if (t.dataset.colorpick) { S.draft[t.dataset.colorpick] = t.value; previewDraft(); }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'stage' && t.closest('#actForm')) toggleStageFields(t.closest('form'));
    if (t.name === 'result' && t.closest('#actForm')) {
      const form = t.closest('form'), l = findLead(form.dataset.id);
      if (l) {
        const st = suggestStage(l, t.value), sel = form.querySelector('[name=stage]');
        if (sel.value !== st) { sel.value = st; toggleStageFields(form); if (st !== (l.stage || 'New')) form.querySelector('.more-sec').open = true; }
        if (t.value === 'Not interested' || t.value === 'Order confirmed') form.querySelector('[name=nextDate]').value = '';
        if (t.value === 'Replied' || t.value === 'Interested') form.querySelector('[name=direction]').value = 'Incoming';
      }
    }
    if (t.id === 'dailyDate') { S.dailyDate = t.value; render(); }
    if (t.dataset.card) { const c = S.draft.cards.find(x => x.id === t.dataset.card); if (c) c.on = t.checked; }
    if (t.dataset.select) S.draft[t.dataset.select] = num(t.value);
    if (t.dataset.upload && t.files && t.files[0]) {
      const kind = t.dataset.upload;
      progress(true);
      toast('Uploading photo...');
      compressImage(t.files[0], kind === 'bg' ? 1920 : 400)
        .then(dataUrl => api('uploadImage', { dataUrl, kind }))
        .then(res => {
          if (kind === 'bg') { S.draft.bgUrl = res.url; S.draft.bg = 'custom'; }
          if (kind === 'logo') S.draft.logoUrl = res.url;
          if (kind === 'avatar') S.draft.avatarUrl = res.url;
          previewDraft(); render(); toast('Photo uploaded. Press Save to keep it.');
        }).catch(err => toast('Upload failed: ' + err.message, true)).finally(() => progress(false));
    }
  });

  document.addEventListener('submit', e => {
    const form = e.target;
    e.preventDefault();
    if (form.id === 'serverForm') {
      const url = $('#apiUrl').value.trim();
      if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) { $('#lockErr').textContent = 'The URL should start with https://script.google.com/'; return; }
      store.set('api', url); S.api = url; showLock(); $('#lockSub').textContent = 'Saved. Now enter your PIN';
      return;
    }
    if (form.id === 'leadForm') {
      const d = formData(form);
      if (!d.business) { toast('Business name is required', true); return; }
      ['website', 'instagram', 'facebook', 'justdial', 'indiamart', 'maps', 'email'].forEach(k => { if (k in d) d[k] = normLink(k, d[k]); });
      if (form.dataset.id) {
        const l = findLead(form.dataset.id);
        const patch = { id: l.id, business: d.business };
        Object.keys(d).forEach(k => { if (String(d[k]) !== String(l[k] == null ? '' : l[k])) patch[k] = d[k]; });
        closeModal();
        if (Object.keys(patch).length > 2 || patch.business !== l.business) saveLeadPatch(patch, 'Lead updated');
        return;
      }
      d.id = nextLeadId(); d._create = true; if (!d.date) d.date = today();
      const dupes = findDupes(d);
      if (dupes.length) { dupeModal(d, dupes); return; }
      closeModal();
      saveLeadPatch(d, 'Lead added');
    }
    if (form.id === 'actForm') submitActivity(form);
    if (form.id === 'moveForm') {
      const l = findLead(form.dataset.id);
      const d = formData(form);
      const patch = { id: l.id, business: l.business, stage: d.stage };
      if (d.stage === 'Won') { patch.orderValue = d.orderValue; patch.orderDate = d.orderDate || today(); patch.nextFollowUp = ''; }
      if (d.stage === 'Quotation sent' || d.stage === 'Negotiation') patch.quote = d.quote;
      if (d.stage === 'Lost') { patch.lostReason = d.lostReason; patch.nextFollowUp = ''; }
      closeModal();
      if ((l.stage || 'New') !== d.stage || d.quote || d.orderValue) saveLeadPatch(patch, `Moved to ${d.stage}`);
    }
    if (form.id === 'platForm') {
      const d = formData(form);
      setBusy(form, true);
      write('savePlatform', d, 'Weekly entry saved').then(() => { S.editPlat = (S.data.platforms || []).find(r => r.week === d.week && r.platform === d.platform) || null; render(); }).catch(() => setBusy(form, false));
    }
    if (form.id === 'dailyForm') {
      const d = formData(form);
      setBusy(form, true);
      write('saveDaily', d, 'Daily log saved').then(() => { S.dailyDate = d.date; render(); }).catch(() => setBusy(form, false));
    }
    if (form.id === 'listsForm') {
      const d = formData(form);
      const out = { dialTarget: num(S.data.lists.dialTarget) };
      LIST_KEYS.forEach(k => { out[k[0]] = d[k[0]].split('\n').map(x => x.trim()).filter(Boolean); });
      if (!out.stages.length || !out.sources.length) { toast('Stages and sources cannot be empty', true); return; }
      setBusy(form, true);
      write('saveLists', out, 'Lists saved').catch(() => setBusy(form, false));
    }
    if (form.id === 'pinForm') {
      const d = formData(form);
      if (!/^\d{4,8}$/.test(d.p1)) { toast('PIN must be 4 to 8 digits', true); return; }
      if (d.p1 !== d.p2) { toast('The two PINs do not match', true); return; }
      setBusy(form, true);
      api('changePin', { newPin: d.p1 }).then(() => {
        S.pin = d.p1;
        if (store.get('pin', '')) store.set('pin', d.p1); else sess.set('pin', d.p1);
        form.reset();
        toast('PIN updated');
      }).catch(err => toast('PIN not changed: ' + err.message, true)).finally(() => setBusy(form, false));
    }
  });

  document.addEventListener('keydown', e => {
    if (!$('#lock').classList.contains('hidden') && !(e.target.closest && e.target.closest('input'))) {
      if (/^\d$/.test(e.key)) pinKey(e.key);
      else if (e.key === 'Backspace') pinKey('back');
      else if (e.key === 'Enter') pinKey('ok');
      return;
    }
    if (e.key === 'Escape') { closeModal(); hideTip(); }
  });

  window.addEventListener('hashchange', () => {
    const v = currentView();
    S.cameFrom = S.lastView && S.lastView !== 'lead';
    S.lastView = v;
    if (v !== 'leads' && v !== 'lead') { S.stageFilter = ''; S.stateFilter = ''; S.leadLimit = 0; }
    if (v !== 'settings' && S.draft) { S.draft = null; applyLook(S.settings); S.period = S.settings.period; S.mapMetric = S.settings.mapMetric; }
    render();
    window.scrollTo(0, 0);
  });
  let lastMobile = isMobile();
  window.addEventListener('resize', () => { const m = isMobile(); if (m !== lastMobile) { lastMobile = m; render(); } });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    const mins = num(S.settings.autoLock);
    if (!S.locked && mins > 0 && !isDemo() && Date.now() - S.lastActive > mins * 60000) { lockNow(); return; }
    if (!S.locked && Date.now() - S.lastSync > 60000) sync(true);
  });

  function startDemo() {
    loadScript('demo.min.js').then(() => {
      sess.set('demo', true);
      S.api = 'demo';
      S.pin = 'demo';
      S.data = null;
      S.queue = [];
      unlock();
    }).catch(err => toast(err.message, true));
  }
  $('#demoBtn').addEventListener('click', startDemo);
  $('#serverBtn').addEventListener('click', () => $('#serverForm').classList.toggle('hidden'));

  /* ================= start ================= */
  buildKeypad();
  applyLook(S.settings);
  paintIcons(document);
  if (isDemo()) startDemo();
  else if (S.api && S.pin) {
    const c = store.get('cache', null);
    if (c) { S.data = c; S.queue.forEach(applyLocal); }
    unlock();
  } else showLock();

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
