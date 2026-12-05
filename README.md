# Diya CRM

Diya Seating Solutions ka sales calling CRM. Website GitHub Pages pe chalti hai, aur saara data Google Sheet me save hota hai (Apps Script ke through). Website pe jo badloge wo sheet me apne aap update hoga, aur sheet me jo badloge wo website refresh karte hi dikhega.

## Setup (ek baar)

### 1. Apps Script lagao
1. Google Sheet "Diya Seating - Sales Calling CRM" kholo.
2. Extensions > Apps Script.
3. Wahan jo code hai use hata ke `apps-script/Code.gs` ka poora code paste karo.
4. Upar `const PIN = '1234';` me apna PIN likho. (PIN sirf Apps Script me likhna, is GitHub repo me nahi.)
5. Save karo, phir Deploy > New deployment.
6. Type: **Web app**. Execute as: **Me**. Who has access: **Anyone**.
7. Deploy > Google permission maangega, Allow karo (Advanced > Go to project, agar warning aaye).
8. Jo **Web app URL** mile (`.../exec` pe khatam hota hai) use copy karo.

### 2. GitHub Pages on karo
1. Is repo me Settings > Pages.
2. Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** > Save.
3. 1-2 minute me website yahan khulegi: `https://vertex0000.github.io/diya-crm/`

### 3. Login
Website kholo, Web app URL aur PIN daalo. Phone pe browser menu se "Add to Home screen" karo, app ki tarah khulegi.

## Apps Script code badla to
Deploy > Manage deployments > Edit (pencil) > Version: **New version** > Deploy. URL wahi rehta hai.

## Files
| File | Kaam |
|---|---|
| `index.html`, `style.css`, `app.js` | Website |
| `demo.js` | Demo mode (sheet ke bina try karne ke liye) |
| `apps-script/Code.gs` | Sheet ka API (Apps Script me paste hota hai) |
| `sw.js`, `manifest.json`, icons | Phone pe install / fast load |

## Dhyan rakho
- Sheet ke Leads tab ka column order mat badalna (A se X). Website isi order pe chalti hai.
- Lead ID (column W) har lead ka alag hona chahiye. Website khud naya ID deti hai.
- Sheet me naya lead haath se daalo to Lead ID khaali chhod sakte ho, par website se edit karne ke liye ID chahiye (jaise L0005).
