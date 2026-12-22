# 📱 Qist Manager — Mobile shop qist management system

Features: login, responsive business dashboard, mobile stock (including purchase cost), installment plans
(customer and two guarantors with CNIC images, automatically sequenced serial number Q-0001…), payment receipts,
daily booked sales / collected cash / gross profit, customer search by phone / CNIC / plan ID, low-stock alerts,
and CSV export. Data **MongoDB database** ma save hota hai.

New customer accounts may use a manually entered unique Customer ID (letters, numbers, hyphens, or underscores);
leave it blank to keep the automatic Q-0001 sequence. Customer and guarantor details/documents can be edited later.
An edit resets identity verification to pending review.

---------------------------------------------------------------
## A) Vercel par online lagana (sab se aasan)

1. **GitHub**: github.com par naya repository banayein aur is poore folder ki files upload karein.
2. **Vercel**: vercel.com ma login → *Add New → Project* → apni repository chunein → *Deploy*.
   (Framework: "Other" rehne dein. Kuch aur badalne ki zarurat nahi.)
3. **Database**: MongoDB Atlas ma free database banayein aur connection string copy karein.
   Vercel settings ma `MONGODB_URI` environment variable ma paste karein.
   `MONGODB_DB` optional hai (default: `qist_manager`).
4. **Settings → Environment Variables** ma ye add karein:
   - `SESSION_SECRET` = koi bhi lambi random text (kam az kam 30 characters)
   - (optional) `ADMIN_USER` / `ADMIN_PASS` — pehle login ke liye. Default: `AKhtar5` / `AK5`.
5. *Deployments* → *Redeploy*. Phir apna link kholein (jaise `https://qist-manager.vercel.app`).
6. Login: **AKhtar5 / AK5** → Settings ma dukan ka naam aur password check kar dein.

Command line se: `npm i -g vercel` → `vercel` (folder ke andar) → `vercel --prod`.

---------------------------------------------------------------
## B) Dukandar ke computer / laptop par install karna

1. **Chrome ya Edge** ma apna Vercel link kholein (internet chahiye).
2. Login ke baad upar **"📲 Computer par install"** button aaye ga (ya address bar ke right ma install icon).
   Dabayein → Install. Qist Manager apni alag window aur desktop icon ke sath app ki tarah khule ga.
3. Taskbar / Start menu ma pin kar lein.

Note: ye app **internet ke sath** chalti hai (data online database ma hota hai). Fayda: koi bhi computer ya
mobile se same data nazar aata hai aur data computer kharab hone par bhi nahi jata.

---------------------------------------------------------------
## C) Apne computer par local chalana (testing / zip se)

1. Node.js 20.19+ install karein (nodejs.org).
2. `.env.example` ko copy karke `.env` banayein aur `MONGODB_URI` ma apna MongoDB link likhein
   (MongoDB Atlas ka free database mongodb.com par bana sakte hain).
3. Terminal ma:  `npm install`  phir  `npm start`  → http://localhost:3000

When `MONGODB_URI` is set, the local server uses MongoDB (default database: `qist_manager`).
Set `QIST_LOCAL_MODE=1` in `.env` only if you deliberately want to use the local JSON file instead.
With MongoDB mode enabled, the server verifies the database connection before it starts accepting requests.

---------------------------------------------------------------
## Raseed print
"Record payment" dabate hi installment payment receipt ka print window khulta hai. Sale/payment dates form ma
**DD/MM/YYYY** format ma enter karein. Printer chunein aur Print dabayein.
Receipt includes the account serial, payment number, customer and device details, amount received, total/paid/remaining
installments, remaining balance, and next due amount/date. Dates print as DD\MM\YYYY. The full customer record and
installment schedule remain available in the app; only the payment receipt is intended for the customer.
Receipt is formatted as a professional A4 portrait page; choose A4 paper and portrait orientation in the 3210 printer's print dialog.
Har qist par aik mukammal scheduled payment record hoti hai; partial payments filhal supported nahin hain.
New sale forms require the customer's photo and CNIC front/back, plus two guarantors' details and CNIC front/back.
Identity documents are reviewed manually by staff; the app does not check CNICs against an official registry.
The default plan is 12 monthly installments. Staff can record installment #1 at the sale, so a paid first
installment immediately shows 11 remaining. Configure the printed pre-due reminder in Settings; this is a
printed reminder only, and does not send SMS or WhatsApp messages.
Enter each device's purchase cost in Inventory for the dashboard's booked gross-profit figure.

## Monthly collections
New installment plans and existing unpaid installments are due by the **4th of each month**; unpaid
installments show as late starting on the **5th** (zero grace days by default). The Customer Accounts
dashboard counts monthly unpaid installments, monthly payments received, and overdue accounts.
Download unpaid installments due in the selected month as CSV. Use **Download late customer call list PDF** for a
date-based contact list of customers with installments still unpaid after the due date and grace period; paid and
completed plans are automatically excluded. In the print dialog choose **Save as PDF**. Customer Accounts also
shows counts of active plans and overdue accounts.

## Late ka qaida
4 tareekh tak qist jama na ho to **5 tareekh se LATE**. Extra grace days Settings se set kiye ja sakte hain.

## Zaroori hifazat
- Password zaroor badalen. `SESSION_SECRET` set karein.
- MongoDB Atlas free plan aur network access settings dono theek honi chahiye.
- Atlas dashboard se backup aur database management ki ja sakti hai.

## Folder
- `public/` — screen (HTML/JS), install (manifest, icons)
- `api/` — server ke functions (login, products, sales, settings)
- `lib/` — database aur login ka code
- `dev-server.js` — local chalane ke liye
