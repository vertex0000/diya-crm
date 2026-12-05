# Diya CRM

Sales calling CRM for Diya Seating Solutions. The website runs on GitHub Pages and every change is saved to the Google Sheet through Apps Script. Changes made directly in the sheet show up on the website after a refresh.

## Setup (one time)

### 1. Apps Script
1. Open the Google Sheet "Diya Seating - Sales Calling CRM".
2. Extensions > Apps Script. Delete what is there and paste all of `apps-script/Code.gs`.
3. Save, then Deploy > New deployment > type **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Deploy.
4. Allow the permissions Google asks for (Sheets, and Drive for photo uploads). If you see a warning: Advanced > Go to project.
5. Copy the **Web app URL** (ends with `/exec`).

### 2. Put the URL in the website
Open `config.js` in this repo and paste the URL into `apiUrl`. After that the login screen only asks for the PIN.
(Until then, the login screen has a "Server setup" link where you can paste the URL on each device.)

### 3. GitHub Pages
Settings > Pages > Deploy from a branch > **main** / **root** > Save. The site opens at `https://vertex0000.github.io/diya-crm/`.

### 4. First login
The first PIN is **1234**. Change it right away in Settings > Security. The new PIN is stored in Apps Script's secure storage, not in this repo.

## After changing Code.gs
Deploy > Manage deployments > Edit (pencil) > Version: **New version** > Deploy. The URL stays the same.

## Speed tip (optional, one time)
In the Apps Script editor pick `installKeepWarm` in the function list and press **Run**. It keeps the script warm every 10 minutes so the first load of the day is not slow.

## Editing the website code
The site loads `app.min.js` and `style.min.css`. After editing `app.js` or `style.css`, run `./build.sh` (needs Node) to rebuild them.

## What is stored where
| Data | Where |
|---|---|
| Leads, platforms, daily log, dropdown lists | Sheet tabs |
| Look, dashboard cards, templates, targets | Sheet tab "Settings" (JSON) |
| Changes made while offline | The browser, until they are sent |
| Background, logo and profile photos | Google Drive folder "Diya CRM images" |
| PIN | Apps Script Script Properties |
| "Remember this device" | The browser on that device |

## Security
- 5 wrong PINs lock the API for 10 minutes.
- Never write the PIN in this repo. The repo is public.

## Rules for the sheet
- Do not change the column order of the Leads tab (A to X).
- Every lead needs its own Lead ID (column W). The website creates it for new leads.
- Pick the State from the dropdown so the India map can count it.

Map data: DataMeet (github.com/datameet/maps), simplified.


## v4: links, Activity Log, Channels, Analytics

- Every lead has link and address fields (website, Instagram, JustDial, IndiaMART, Maps, email, WhatsApp, full address) and profile fields (segment, priority, decision maker).
- Open a lead to see its profile and timeline. Tap **Log activity** after any call, DM, email or visit. It is saved as a row in the **Activity Log** tab and updates the lead (last contact, next follow-up, stage).
- Platform tabs in the sheet (Calls, WhatsApp, Instagram, ...) fill themselves from the Activity Log. Do not type in them.
- **Channels** page: per platform, who to contact, who has not replied, follow-ups due.
- **Analytics** page: channel comparison, reply rate, best time to reach out, monthly trend, source and business-type conversion.
- New leads are checked for duplicates (phone, Instagram, website, name + city).
- Apps Script v4 finds columns by header name, so you can add new columns to the Leads tab. Columns with a formula in the header row are never written.
- If a lead was changed in the sheet after the website loaded it, the website refuses to overwrite it and loads the latest data.

After updating `apps-script/Code.gs`: paste it in Apps Script, then Deploy > Manage deployments > Edit > Version: New version > Deploy.
