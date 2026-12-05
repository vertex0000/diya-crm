/* Demo mode: try the website without a sheet. Data lives only in this browser tab. */
(function () {
  const LISTS = {
    types: ['Cafe', 'Restaurant', 'Hotel / Resort', 'Cloud kitchen', 'Bakery / Dessert shop', 'Corporate office', 'Coworking space', 'School / College / Coaching', 'Hospital / Clinic', 'Interior designer / Architect', 'Furniture dealer', 'Other'],
    sources: ['Instagram', 'Facebook', 'Google Maps', 'JustDial', 'IndiaMART', 'Website', 'WhatsApp', 'Referral', 'LinkedIn', 'Cold calling list', 'Expo / Event', 'Other'],
    products: ['Cafe chairs', 'Office chairs', 'Both', 'Tables + chairs', 'Other'],
    callStatuses: ['Not called', 'Connected', 'Call back later', 'No answer', 'Busy / switched off', 'Wrong number'],
    interests: ['Hot', 'Warm', 'Cold', 'Not interested'],
    stages: ['New', 'Contacted', 'Catalog sent', 'Quotation sent', 'Negotiation', 'Won', 'Lost'],
    lostReasons: ['Price high', 'Bought elsewhere', 'Just checking', 'Project delayed', 'Quality concern', 'Delivery time', 'No response', 'Other'],
    dialTarget: 60,
    platforms: ['Call', 'WhatsApp', 'Instagram DM', 'Facebook', 'JustDial', 'IndiaMART', 'Email', 'Visit / Meeting', 'LinkedIn'],
    outcomes: ['No reply', 'Replied', 'Interested', 'Catalog sent', 'Quote asked', 'Meeting fixed', 'Call back later', 'Not interested', 'Order confirmed'],
    states: ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"]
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
    ['IndiaMART', 'Connected', 'Hot', 'Won', 140000, 132000, null, 3],
    ['Google Maps', 'Connected', 'Not interested', 'Lost', '', '', null, 2],
    ['Instagram', 'Busy / switched off', '', 'New', '', '', 1, 1],
    ['Instagram', 'Connected', 'Hot', 'Won', 66000, 62000, null, 3],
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
      notes: ['Sent catalog on WhatsApp, owner liked the wooden range.', 'Asked for a better rate on 40 chairs.', '', 'Visiting the showroom next week.', 'Wants delivery before opening date.', ''][i % 6],
      orderDate: p[3] === 'Won' ? addDays(TODAY, -(i % 6) - (i > 10 ? 35 : 0)) : '', id: 'L' + ('000' + (i + 1)).slice(-4),
      updatedAt: addDays(TODAY, -(i % 8)) + 'T' + String(9 + i % 9).padStart(2, '0') + ':' + String((i * 13) % 60).padStart(2, '0')
    };
  });

  // v4 extra fields + activity history (made-up demo data)
  const SEG = { 'Cafe chairs': 'Cafe Chair Buyer', 'Office chairs': 'Office Chair Buyer', 'Both': 'Cafe Chair Buyer', 'Tables + chairs': 'Cafe Chair Buyer' };
  leads.forEach(function (l, i) {
    const slug = l.business.toLowerCase().replace(/[^a-z0-9]/g, '');
    l.segment = l.type === 'Interior designer / Architect' ? 'Designer' : SEG[l.product] || '';
    l.priority = ['A', 'B', 'C'][i % 3];
    l.area = ['Koregaon Park', 'Vijay Nagar', 'Banjara Hills', 'Indiranagar', 'MG Road', 'C Scheme'][i % 6];
    if (i % 2 === 0) l.instagram = 'https://instagram.com/' + slug;
    if (i % 3 === 0) l.website = 'https://' + slug + '.in';
    if (i % 4 === 1) l.justdial = 'https://www.justdial.com/' + l.city + '/' + slug;
    if (i % 5 === 2) l.email = 'hello@' + slug + '.in';
    l.maps = i % 2 ? 'https://maps.google.com/?q=' + encodeURIComponent(l.business + ' ' + l.city) : '';
    l.decisionMaker = ['Owner', 'Manager', 'Purchase'][i % 3];
    l.bizStatus = ['Running', 'Opening soon', 'Expanding'][i % 3];
  });
  const PL = ['Call', 'Instagram DM', 'WhatsApp', 'JustDial', 'Email', 'Visit / Meeting'];
  const INFO = ['Sent catalog and price list', 'Owner wants 40 wooden chairs, opening next month', 'Asked for a sample chair', 'Shared quote for 25 office chairs', 'No reply yet', 'Manager said call after 5 pm'];
  const RES = ['Catalog sent', 'Interested', 'Replied', 'Quote asked', 'No reply', 'Call back later'];
  const activities = [];
  leads.forEach(function (l, i) {
    const n = (i % 4) + (l.calls ? 1 : 0);
    for (let k = 0; k < n; k++) {
      const p = PL[(i + k) % PL.length];
      const d = addDays(TODAY, -((i * 3 + k * 4) % 40));
      const inc = (i + k) % 3 === 1;
      activities.push({ id: 'A' + i + 'X' + k, date: d, leadId: l.id, platform: p, direction: inc ? 'Incoming' : 'Outgoing', info: inc ? ['Owner replied, asked for price list', 'Wants to see wooden range', 'Asked for delivery time to their city'][(i + k) % 3] : INFO[(i + k) % INFO.length], result: inc ? RES[(i + k) % 4] : RES[(i + k + 2) % RES.length], nextAction: k === n - 1 ? 'Follow up' : '', nextDate: k === n - 1 ? l.nextFollowUp : '', createdAt: d + 'T' + String(10 + (i * 5 + k * 3) % 10).padStart(2, '0') + ':' + String((i * 7) % 60).padStart(2, '0') });
    }
    const mine = activities.filter(function (a) { return a.leadId === l.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    if (mine.length) { l.lastContact = mine[0].date; l.lastPlatform = mine[0].platform; l.firstSource = mine[mine.length - 1].platform; }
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

  const db = { leads: leads, activities: activities, platforms: platforms, daily: daily, lists: JSON.parse(JSON.stringify(LISTS)), settings: { revenueTarget: 1000000 } };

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
      leadFields: [],
      activities: JSON.parse(JSON.stringify(db.activities)),
      leads: db.leads.map(function (l, i) { return Object.assign({ _row: i + 2 }, l, { fuStatus: fuStatus(l) }); }),
      platforms: platRows(),
      daily: db.daily.map(function (d, i) { return Object.assign({ _row: i + 2 }, d, { connectRate: n(d.dials) ? n(d.connected) / n(d.dials) : 0, targetPct: db.lists.dialTarget ? n(d.dials) / db.lists.dialTarget : 0 }); }),
      settings: JSON.parse(JSON.stringify(db.settings))
    };
  }

  function nowStamp() { const d = new Date(); return iso(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }

  window.DemoAPI = function (action, data) {
    data = data || {};
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try {
          let extra = {};
          if (action === 'logActivity') {
            const a = Object.assign({}, data.activity);
            db.activities.push(a);
            extra.activity = a;
            if (data.lead && data.lead.id) data = data.lead; else return resolve(Object.assign(boot(), extra));
            action = 'saveLead';
          }
          if (action === 'deleteActivity') {
            db.activities = db.activities.filter(function (a) { return a.id !== data.id; });
          } else if (action === 'leadActivities') {
            return resolve({ ok: true, activities: db.activities.filter(function (a) { return a.leadId === data.id; }) });
          } else if (action === 'saveLead') {
            if (!data.business) throw new Error('Business name is required');
            let l = data.id && db.leads.find(function (x) { return x.id === data.id; });
            if (!l) {
              const max = db.leads.reduce(function (a, x) { const m = /^L(\d+)$/.exec(x.id); return m ? Math.max(a, +m[1]) : a; }, 0);
              l = { id: data.id || 'L' + ('000' + (max + 1)).slice(-4), date: TODAY };
              db.leads.push(l);
            }
            Object.keys(data).forEach(function (k) { if (k !== 'fuStatus' && k.charAt(0) !== '_') l[k] = data[k]; });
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
          } else if (action === 'saveSettings') {
            db.settings = JSON.parse(JSON.stringify(data.settings || {}));
          } else if (action === 'changePin') {
            return resolve({ ok: true });
          } else if (action === 'uploadImage') {
            return resolve({ ok: true, url: data.dataUrl });
          }
          resolve(Object.assign(boot(), extra));
        } catch (e) { reject(e); }
      }, 350);
    });
  };
})();
