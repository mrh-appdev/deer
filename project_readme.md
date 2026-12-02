# Little Deer Pocket (小鹿錢包)

> A Konpeito Sugar Candy–themed Progressive Web App (PWA) designed to teach children aged 7–12 in Hong Kong practical money habits, thoughtful spending, and goal-oriented savings through playful gamification and parental oversight.

---

## 🌟 Overview & Objectives

**Little Deer Pocket (小鹿錢包)** is a responsive, single-file Progressive Web App built to foster healthy financial habits from an early age. Targeted specifically at children in Hong Kong, it bridges cultural financial experiences (such as receiving Red Packets during Lunar New Year or using Octopus transit cards) with foundational money concepts.

### Key Objectives
* **Build Saving Habits**: Introduce term deposits and goal allocation where patient saving yields tangible, celebratory rewards.
* **Basic Money Literacy**: Demystify wallet categories, fund transfers, and balance reconciliation.
* **Spent with Consideration**: Instill the habit of asking *"Need vs. Want?"* (需要 vs 想要) before recording an expenditure.
* **Fun & Interactive Learning**: Feature a Japanese kawaii deer companion ("Koji / 小鹿森森") and the Konpeito Wish Forest mini-game.
* **Parental Partnership**: Shield administrative controls behind a dedicated, PIN-secured Parent Gate.

---

## 🚀 Core Features

### 1. Multi-Wallet Hub (4 Wallets)
The application tracks balances across four distinct wallets:
* **💵 Cash / e-Wallet (現金 / 電子袋)**: Daily pocket money, tuck shop, and stationery purchases.
* **🚌 Transit Card (八達通 / 交通卡)**: Dedicated travel wallet for MTR, buses, ferries, and student transit.
* **🏦 Bank Savings (銀行戶口 / 儲蓄)**: Long-term savings, red packet cash gifts, and interest deposits.
* **🔒 Term Wallet (定期專戶)**: 
  * **Strict Isolation**: Funds locked into savings goals are held here and **cannot** be spent, used for collecting income, or directly transferred.
  * **Principal Return Lifecycle**: When a goal matures or is redeemed early, the locked principal returns to its original source wallet(s).

### 2. Comprehensive Transaction Tracking
* **3-Way Transaction Toggle**: Record **Expense (花費)**, **Income (收入)**, and **Transfer (零錢挪移)**.
* **Hong Kong Specific Income Sources**:
  * 利是 / 壓歲錢 (Red Packets)
  * 父母零用錢 (Parent Petty Cash)
  * 親友轉賬禮 (Transfers from Relatives)
  * 好成績獎金 (Academic & Good Behavior Rewards)
  * 家務勤勞獎 (Chores Bonus)
  * 賣二手物品 (Selling Old Toys / Books)
* **Thought Station (思考小站)**: Prompts kids to categorize every expense as either **🌱 需要 (Need / Essential)** or **🍬 想要 (Want / Discretionary)**.
* **Grouped Full History Modal**: Displays all historical records reverse-chronologically, grouped by **Year and Month**, with monthly inflows, outflows, and net delta summaries.

### 3. Konpeito Saving Forest & Term Deposit Mini-Game
* **Term Deposit Duration & Reward Mechanics**:
  * **Short-Term (2 weeks – 1 month)**: 
    * 14 to 29 days $\rightarrow$ **0.5 🟡 Konpeito Coin**
    * Full 1 month (30 days) $\rightarrow$ **1.0 🟡 Konpeito Coin**
  * **Mid-Term (2 – 6 months)**:
    * 2 months $\rightarrow$ **3 🟡**
    * 3 months $\rightarrow$ **5 🟡** (Base reward)
    * Each extra month beyond 3 months adds **+2 🟡** (e.g., 5 months = $5 + 2 + 2 = 9$ coins).
  * **Long-Term (7 – 12 months)**:
    * First 6 months base of **10 🟡**, plus **+2 🟡** per additional month, plus a **+5 🟡 Completion Bonus** (e.g., 7 months = $10 + 2 + 5 = 17$ coins; 12 months = $10 + 12 + 5 = 27$ coins).
* **5-Stage Visual Growth SVG Trees**:
  1. *0–20%*: Magic Acorn & Soil (魔力種子 🌰)
  2. *21–50%*: Tender Sprout (嫩芽破土 🌱)
  3. *51–80%*: Early Blossom (小花初綻 🌸)
  4. *81–99%*: Candy Crystal Tree (金平糖樹 🌳)
  5. *100%*: Golden Star Divine Tree (金星神樹 ✨) with celebratory confetti.
* **Status Filters**: Cleanly toggle between **進行中任務 (Active)** and **已封存任務 (Archived)**.
* **Collapsible Rules Guide**: An expandable in-app reference panel (collapsed by default).
* **Konpeito Coin Reward Exchange Shop (金幣心願兌換所)**: Kids can redeem earned coins for parent-customized privileges (e.g., extra bedtime story, playground trip, dessert treat).

### 4. Comprehensive Parent Gate (家長管理專區)
Secured behind an instant-response **6-digit Parent PIN** (default: `888888`):
* **4-Tab Icon-Only Segmented Dock**:
  * 📋 **流水帳審核 (Transaction Ledger)**: Review, edit, and safely delete transactions.
  * 🎁 **獎勵兌換所管理 (Reward Store Manager)**: Add, edit, or delete store privileges and their coin prices.
  * 🔒 **帳戶與密碼 (Account & PIN Security)**: Manage the kid's 4-digit PIN and the parent's 6-digit PIN.
  * 💾 **數據與安全 (Data & Encrypted Backup)**: AES-256 GCM encrypted data export/import and emergency factory reset.

### 5. Security & Data Protection
* **Web Crypto API (AES-GCM 256-bit + PBKDF2)**: Exported backups are encrypted client-side with a parent-chosen passphrase (100,000 PBKDF2 iterations, unique salt and IV).
* **Strict PIN Exclusion**: Neither the kid's 4-digit PIN nor the parent's 6-digit PIN is ever written into exported backup files, preventing credential leakage across machines.

### 6. Accessibility & Responsiveness
* **Bilingual Switch**: Instant switching between **繁體中文 (香港)** and **English (UK)** with localized terminology.
* **2-Level Font Scaling Engine**: Choose between **Standard (12px)** and **Large (14px)**. Live-updated via CSS variable `--font-scale` without page reloads.
* **Adaptive Navigation**:
  * **Mobile screens**: Compact floating bottom dock.
  * **Tablets & iPads (landscape & portrait)**: Sleek floating left-rail dock (`md:left-5 md:top-1/2 md:-translate-y-1/2`).
* **Zoom Locking**: Built-in viewport controls and event-level gesture interceptors preventing unwanted pinch or double-tap zooming on handheld devices.

---

## 🛠️ Technology Stack & Dependencies

* **Format**: Pure Single-File HTML5 Web Application (`index.html`).
* **CSS Framework**: Tailwind CSS (loaded via official CDN script).
* **Icon Library**: Phosphor Icons Web (`@phosphor-icons/web`).
* **Animations**: Canvas Confetti (`canvas-confetti@1.9.2`).
* **Graphics**: 100% Inline vector SVG (zero external raster image assets).
* **Storage**: Browser `localStorage` with resilient schema fallback initialization.
* **Cryptography**: Native Web Cryptography API (`window.crypto.subtle`).

---

## 📦 Installation & Deployment

Because Little Deer Pocket is engineered as a self-contained single file, running or hosting it is completely frictionless:

### Local Preview
1. Clone or download `index.html`.
2. Open `index.html` directly in any modern browser (Safari, Chrome, Firefox, Edge).
3. Alternatively, serve it with any local static web server:
   ```bash
   # Using Python 3
   python3 -m http.server 8080

   # Or using Node.js / npx
   npx serve .
   ```
4. Access `http://localhost:8080`.

### Online Hosting (Production)
Upload `index.html` to any static web hosting platform:
* **GitHub Pages**
* **Cloudflare Pages**
* **Vercel / Netlify**
* **AWS S3 + CloudFront / Firebase Hosting**

### Adding to Home Screen (PWA Installation)
* **iOS / iPadOS (Safari)**: Tap the Share button $\rightarrow$ Select **"Add to Home Screen"** (加入主畫面).
* **Android (Chrome)**: Tap the three dots menu $\rightarrow$ Select **"Install App"** (安裝應用程式).

---

## 🔒 Security Best Practices for Parents
1. **Change the Default Parent PIN**: Upon first launch, navigate to Settings $\rightarrow$ Parent Gate and change the default PIN (`888888`) to a private 6-digit code.
2. **Back Up Regularly**: Export an encrypted JSON snapshot before major device changes or resets. Store your backup passphrase in a password manager.
3. **Redemption Dialog**: The coin reward shop is designed as an agreement tracker. When children redeem an item in the app, parents can verify the redemption in the Parent Console and deliver the agreed real-world reward.