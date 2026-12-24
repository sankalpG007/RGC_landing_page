<!--
Shareable Social Media Comment Links (replace YOUR-DOMAIN.com with your deployed URL):
- YouTube:   https://YOUR-DOMAIN.com/?source=youtube
- Instagram: https://YOUR-DOMAIN.com/?source=instagram
- LinkedIn:  https://YOUR-DOMAIN.com/?source=linkedin
- Facebook:  https://YOUR-DOMAIN.com/?source=facebook
-->

# Real Estate Executive Lead-Capture Landing Page

A modern, mobile-first, zero-build-step lead-capture landing page built with clean HTML, CSS, and vanilla JavaScript. Ready to deploy for free on **Netlify**, **Vercel**, or **GitHub Pages**.

## Shareable Social Media URLs

Paste these links in your social media comments/bios to automatically track lead sources:

- **YouTube:** `https://YOUR-DOMAIN.com/?source=youtube`
- **Instagram:** `https://YOUR-DOMAIN.com/?source=instagram`
- **LinkedIn:** `https://YOUR-DOMAIN.com/?source=linkedin`
- **Facebook:** `https://YOUR-DOMAIN.com/?source=facebook`

*(Also supports `?utm_source=`; if no parameter is present, it defaults to `Direct`.)*

---

## Google Sheets Integration Setup (Zero-Cost via Apps Script)

Target Google Sheet: [Open Sheet](https://docs.google.com/spreadsheets/d/1nUJH2zScVGwQuahph2mMcUiVfw56Y0vvLyfr9a1GuzM/edit?gid=0#gid=0)

1. **Open Apps Script:**
   - Open your Google Sheet above.
   - Click **Extensions** → **Apps Script**.
2. **Paste & Deploy:**
   - Delete any existing code in `Code.gs` and paste the entire contents of `apps_script.js`.
   - Click **Deploy** → **New deployment**.
   - Click the gear icon next to *Select type* and choose **Web app**.
   - Set **Execute as:** `Me`
   - Set **Who has access:** `Anyone`
   - Click **Deploy** (authorize permissions if prompted) and copy the generated **Web app URL**.
3. **Connect `script.js`:**
   - Open `script.js` and replace `"YOUR_WEB_APP_URL_HERE"` in `GOOGLE_SCRIPT_URL` with your copied Web app URL.
4. **Verify:**
   - Open `index.html` (or your deployed site), submit a test lead, and confirm a new row appears in your Google Sheet with columns:
     `Timestamp | Name | Contact No | Email ID | Source | Page URL`
