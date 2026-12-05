/* Demo mode: sheet ke bina website try karne ke liye. Data sirf is browser me rehta hai. */
(function () {
  const LISTS = {
    types: ['Cafe', 'Restaurant', 'Hotel / Resort', 'Cloud kitchen', 'Bakery / Dessert shop', 'Corporate office', 'Coworking space', 'School / College / Coaching', 'Hospital / Clinic', 'Interior designer / Architect', 'Furniture dealer', 'Other'],
    sources: ['Instagram', 'Facebook', 'Google Maps', 'JustDial', 'IndiaMART', 'Website', 'WhatsApp', 'Referral', 'LinkedIn', 'Cold calling list', 'Expo / Event', 'Other'],
    products: ['Cafe chairs', 'Office chairs', 'Both', 'Tables + chairs', 'Other'],
    callStatuses: ['Not called', 'Connected', 'Call back later', 'No answer', 'Busy / switched off', 'Wrong number'],
    interests: ['Hot', 'Warm', 'Cold', 'Not interested'],
    stages: ['New', 'Contacted', 'Catalog sent', 'Quotation sent', 'Negotiation', 'Won', 'Lost'],
    lostReasons: ['Price high', 'Bought elsewhere', 'Just checking', 'Project delayed', 'Quality concern', 'Delivery time', 'No response', 'Other'],
    dialTarget: 60
  };

  function iso(d) {
    const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  }
  function addDays(s, n) { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return iso(d); }
  const TODAY = iso(new Date());

  const names = [
    ['Brew Story Cafe', 'Rahul Sharma', 'Pune', 'Maharashtra', 'Cafe', 'Cafe chairs'],
    ['The Coffee Loft', 'Neha Gupta', 'Indore', 'Madhya Pradesh', 'Cafe', 'Cafe chairs'],
    ['Spice Route Kitchen', 'Imran Khan', 'Hyderabad', 'Telangana', 'Restaurant', 'Tables + chairs'],
    ['WorkNest Coworking', 'Ankit Jain', 'Bengaluru', 'Karnataka', 'Coworking space', 'Office chairs'],
    ['Bake My Day', 'Priya Nair', 'Kochi', 'Kerala', 'Bakery / Dessert shop', 'Cafe chairs'],
    ['Urban Tadka', 'Vikram Singh', 'Jaipur', 'Rajasthan', 'Restaurant', 'Both'],
    ['Pixel Labs Pvt Ltd', 'Sneha Rao', 'Mumbai', 'Maharashtra', 'Corporate office', 'Office chairs'],
    ['Studio Arc Interiors', 'Karan Mehta', 'Ahmedabad', 'Gujarat', 'Interior designer / Architect', 'Both'],
    ['Chai Point Express', 'Rohit Verma', 'Lucknow', 'Uttar Pradesh', 'Cafe', 'Cafe chairs'],
    ['Green Leaf Resort', 'Meera Iyer', 'Goa', 'Goa', 'Hotel / Resort', 'Tables + chairs'],
    ['Bright Minds Coaching', 'Sanjay Patil', 'Nagpur', 'Maharashtra', 'School / College / Coaching', 'Office chairs'],
    ['Cloud Bites', 'Aman Arora', 'Delhi', 'Delhi', 'Cloud kitchen', 'Cafe chairs'],
    ['Roastery 27', 'Tanvi Shah', 'Surat', 'Gujarat', 'Cafe', 'Cafe chairs'],
    ['MediCare Clinic', 'Dr. Arjun Das', 'Kolkata', 'West Bengal', 'Hospital / Clinic', 'Office chairs'],
    ['Furnish Hub', 'Gurpreet Singh', 'Ludhiana', 'Punjab', 'Furniture dealer', 'Both'],
    ['Momo Street', 'Pema Lepcha', 'Siliguri', 'West Bengal', 'Restaurant', 'Cafe chairs'],
    ['TechNova Office', 'Divya Menon', 'Chennai', 'Tamil Nadu', 'Corporate office', 'Office chairs'],
    ['Sugar Rush Desserts', 'Riya Kapoor', 'Chandigarh', 'Punjab', 'Bakery / Dessert shop', 'Cafe chairs']
  ];
  const plan = [
    ['Instagram', 'Connected', 'Hot', 'Quotation sent', 120000, '', 0, 2],
    ['Google Maps', 'Connected', 'Warm', 'Catalog sent', '', '', -1, 1],
    ['JustDial', 'Connected', 'Hot', 'Negotiation', 260000, '', 0, 3],
    ['LinkedIn', 'Call back later', 'Warm', 'Contacted', '', '', 2, 1],
    ['Instagram', 'Connected', 'Hot', 'Won', 84000, 84000, null, 4],
    ['Facebook', 'Connected', 'Cold', 'Contacted', '', '', 14, 1],
    ['LinkedIn', 'Connected', 'Hot', 'Won', 310000, 295000, null, 5],
    ['Referral', 'Connected', 'Warm', 'Quotation sent', 450000, '', -2, 2],
    ['Google Maps', 'No answer', '', 'New', '', '', 0, 1],
    ['IndiaMART', 'Connected', 'Warm', 'Catalog sent', '', '', 3, 2],
    ['Google Maps', 'Connected', 'Not interested', 'Lost', '', '', null, 2],
    ['Instagram', 'Busy / switched off', '', 'New', '', '', 1, 1],
    ['Instagram', 'Connected', 'Hot', 'Catalog sent', '', '', 1, 2],
    ['JustDial', 'Not called', '', 'New', '', '', null, 0],
    ['Referral', 'Connected', 'Warm', 'Quotation sent', 180000, '', 5, 3],
    ['Facebook', 'Connected', 'Cold', 'Lost', '', '', null, 2],
    ['LinkedIn', 'Connected', 'Warm', 'Contacted', '', '', -3, 1],
    ['Instagram', 'Wrong number', '', 'New', '', '', null, 1]
  ];

  const leads = names.map(function (n, i) {
    const p = plan[i];
    const added = addDays(TODAY, -Math.round(i * 1.7) - 1);
    return {
      date: added, business: n[0], contact: n[1], phone: '98' + String(76543210 + i * 1137).slice(0, 8),
      city: n[2], state: n[3], type: n[4], product: n[5], qty: 20 + (i * 7) % 60,
      source: p[0], callStatus: p[1], interest: p[2], stage: p[3], quote: p[4], orderValue: p[5],
      lastCall: p[7] ? addDays(TODAY, -1 - (i % 3)) : '', nextFollowUp: p[6] === null ? '' : addDays(TODAY, p[6]),
      calls: p[7], lostReason: p[3] === 'Lost' ? (i % 2 ? 'Price high' : 'Bought elsewhere') : '',
      notes: i % 3 === 0 ? 'Catalog WhatsApp pe bheja, owner se baat hui.' : '',
      orderDate: p[3] === 'Won' ? addDays(TODAY, -i % 6) : '', id: 'L' + ('000' + (i + 1)).slice(-4), updatedAt: ''
    };
  });

  function monday(s) { const d = new Date(s + 'T00:00:00'); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return iso(d); }
  const wk = monday(TODAY);
  const platforms = [
    { week: wk, platform: 'Instagram', posts: 5, reach: 4200, followers: 35, dms: 12, adSpend: 1500 },
    { week: wk, platform: 'Facebook', posts: 3, reach: 2600, followers: 10, dms: 4, adSpend: 2000 },
    { week: wk, platform: 'IndiaMART', posts: 0, reach: 0, followers: 0, dms: 6, adSpend: 0 },
    { week: addDays(wk, -7), platform: 'Instagram', posts: 4, reach: 3100, followers: 22, dms: 8, adSpend: 1000 }
  ];
  const daily = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(TODAY, -i);
    daily.push({ date: d, dials: 40 + (i * 9) % 25, connected: 12 + (i * 5) % 9, hotWarm: 2 + i % 4, catalogs: 3 + i % 5, quotes: i % 3, orders: i === 2 ? 1 : 0, orderValue: i === 2 ? 84000 : 0, notes: '' });
  }

  const db = { leads: leads, platforms: platforms, daily: daily, lists: JSON.parse(JSON.stringify(LISTS)) };

  function fuStatus(l) {
    if (!l.business) return '';
    if (l.stage === 'Won' || l.stage === 'Lost') return 'Closed';
    if (!l.nextFollowUp) return 'No date set';
    if (l.nextFollowUp < TODAY) return 'Overdue';
    if (l.nextFollowUp === TODAY) return 'Today';
    return 'Upcoming';
  }
  const n = function (v) { return Number(v) || 0; };
  const count = function (arr, f) { return arr.filter(f).length; };
  const sum = function (arr, f, k) { return arr.filter(f).reduce(function (a, x) { return a + n(x[k]); }, 0); };

  function dashboard() {
    const L = db.leads;
    const won = function (l) { return l.stage === 'Won'; };
    const mStart = TODAY.slice(0, 8) + '01';
    const k = {};
    k.totalLeads = L.length;
    k.called = count(L, function (l) { return l.callStatus && l.callStatus !== 'Not called'; });
    k.connected = count(L, function (l) { return l.interest; });
    k.connectRate = k.called ? k.connected / k.called : 0;
    k.hot = count(L, function (l) { return l.interest === 'Hot'; });
    k.warm = count(L, function (l) { return l.interest === 'Warm'; });
    k.cold = count(L, function (l) { return l.interest === 'Cold'; });
    k.notInterested = count(L, function (l) { return l.interest === 'Not interested'; });
    k.won = count(L, won);
    k.lost = count(L, function (l) { return l.stage === 'Lost'; });
    k.conversion = k.totalLeads ? k.won / k.totalLeads : 0;
    k.revenue = sum(L, won, 'orderValue');
    k.aov = k.won ? k.revenue / k.won : 0;
    k.openQuotes = sum(L, function (l) { return l.stage === 'Quotation sent' || l.stage === 'Negotiation'; }, 'quote');
    k.fuToday = count(L, function (l) { return fuStatus(l) === 'Today'; });
    k.fuOverdue = count(L, function (l) { return fuStatus(l) === 'Overdue'; });
    k.adSpend = db.platforms.reduce(function (a, p) { return a + n(p.adSpend); }, 0);
    k.adPerLead = k.totalLeads ? k.adSpend / k.totalLeads : 0;
    k.dials = db.daily.reduce(function (a, d) { return a + n(d.dials); }, 0);
    k.avgDials = db.daily.length ? k.dials / db.daily.length : 0;
    k.dials7 = db.daily.filter(function (d) { return d.date >= addDays(TODAY, -6); }).reduce(function (a, d) { return a + n(d.dials); }, 0);
    k.monthLeads = count(L, function (l) { return l.date >= mStart && l.date <= TODAY.slice(0, 8) + '31'; });
    k.monthOrders = count(L, function (l) { return won(l) && l.orderDate >= mStart; });
    k.monthRevenue = sum(L, function (l) { return won(l) && l.orderDate >= mStart; }, 'orderValue');

    const sources = db.lists.sources.map(function (s) {
      const f = function (l) { return l.source === s; };
      const leadsN = count(L, f), wonN = count(L, function (l) { return f(l) && won(l); });
      const ad = db.platforms.filter(function (p) { return p.platform === s; }).reduce(function (a, p) { return a + n(p.adSpend); }, 0);
      return { name: s, leads: leadsN, connected: count(L, function (l) { return f(l) && l.interest; }), hot: count(L, function (l) { return f(l) && l.interest === 'Hot'; }), won: wonN, revenue: sum(L, function (l) { return f(l) && won(l); }, 'orderValue'), conversion: leadsN ? wonN / leadsN : 0, adSpend: ad, cpl: leadsN ? ad / leadsN : 0 };
    });
    const stages = db.lists.stages.map(function (s) { return { name: s, leads: count(L, function (l) { return l.stage === s; }), value: sum(L, function (l) { return l.stage === s; }, 'quote') }; });
    const types = db.lists.types.map(function (t) { return { name: t, leads: count(L, function (l) { return l.type === t; }), hot: count(L, function (l) { return l.type === t && l.interest === 'Hot'; }), won: count(L, function (l) { return l.type === t && won(l); }), revenue: sum(L, function (l) { return l.type === t && won(l); }, 'orderValue') }; });
    const lost = db.lists.lostReasons.map(function (r) { return { name: r, count: count(L, function (l) { return l.lostReason === r; }) }; });
    return { kpis: k, sources: sources, stages: stages, types: types, lost: lost };
  }

  function platRows() {
    return db.platforms.map(function (p, i) {
      const end = addDays(p.week, 7);
      const f = function (l) { return l.source === p.platform && l.date >= p.week && l.date < end; };
      const leadsN = count(db.leads, f);
      const rev = sum(db.leads, function (l) { return f(l) && l.stage === 'Won'; }, 'orderValue');
      return Object.assign({ _row: i + 2 }, p, { leads: leadsN, won: count(db.leads, function (l) { return f(l) && l.stage === 'Won'; }), revenue: rev, cpl: leadsN ? n(p.adSpend) / leadsN : 0, roas: n(p.adSpend) ? rev / n(p.adSpend) : 0 });
    });
  }

  function boot() {
    return {
      ok: true, demo: true, sheetUrl: '', serverToday: TODAY,
      lists: JSON.parse(JSON.stringify(db.lists)),
      leads: db.leads.map(function (l, i) { return Object.assign({ _row: i + 2 }, l, { fuStatus: fuStatus(l) }); }),
      platforms: platRows(),
      daily: db.daily.map(function (d, i) { return Object.assign({ _row: i + 2 }, d, { connectRate: n(d.dials) ? n(d.connected) / n(d.dials) : 0, targetPct: db.lists.dialTarget ? n(d.dials) / db.lists.dialTarget : 0 }); }),
      dashboard: dashboard()
    };
  }

  function nowStamp() { const d = new Date(); return iso(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }

  window.DemoAPI = function (action, data) {
    data = data || {};
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try {
          let extra = {};
          if (action === 'saveLead') {
            if (!data.business) throw new Error('Business name zaroori hai');
            let l = data.id && db.leads.find(function (x) { return x.id === data.id; });
            if (!l) {
              const max = db.leads.reduce(function (a, x) { const m = /^L(\d+)$/.exec(x.id); return m ? Math.max(a, +m[1]) : a; }, 0);
              l = { id: data.id || 'L' + ('000' + (max + 1)).slice(-4), date: TODAY };
              db.leads.push(l);
            }
            Object.keys(data).forEach(function (k) { if (k !== 'fuStatus' && k !== '_row') l[k] = data[k]; });
            l.updatedAt = nowStamp();
            extra.savedId = l.id;
          } else if (action === 'deleteLead') {
            db.leads = db.leads.filter(function (x) { return x.id !== data.id; });
          } else if (action === 'savePlatform') {
            const i = db.platforms.findIndex(function (p) { return p.week === data.week && p.platform === data.platform; });
            if (data._delete) { if (i > -1) db.platforms.splice(i, 1); }
            else {
              const row = { week: data.week, platform: data.platform, posts: n(data.posts), reach: n(data.reach), followers: n(data.followers), dms: n(data.dms), adSpend: n(data.adSpend) };
              if (i > -1) db.platforms[i] = row; else db.platforms.push(row);
            }
          } else if (action === 'saveDaily') {
            const i = db.daily.findIndex(function (d) { return d.date === data.date; });
            if (data._delete) { if (i > -1) db.daily.splice(i, 1); }
            else {
              const row = { date: data.date, notes: data.notes || '' };
              ['dials', 'connected', 'hotWarm', 'catalogs', 'quotes', 'orders', 'orderValue'].forEach(function (k) { row[k] = n(data[k]); });
              if (i > -1) db.daily[i] = row; else db.daily.push(row);
            }
          } else if (action === 'saveLists') {
            Object.keys(data).forEach(function (k) { db.lists[k] = data[k]; });
          }
          resolve(Object.assign(boot(), extra));
        } catch (e) { reject(e); }
      }, 350);
    });
  };
})();
