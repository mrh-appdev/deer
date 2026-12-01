# Architecture & Design Document: Little Deer Pocket (小鹿錢包)

---

## 1. Executive Summary & Product Vision

**Little Deer Pocket (小鹿錢包)** is an educational Progressive Web Application engineered for children aged 7 to 12 in Hong Kong. The application bridges behavioral psychology, local financial realities (such as Octopus cards and red packets), and gamification principles into a cohesive, single-file client-side application.

### Key Pedagogical Pillars
1. **Mindful Spending (審慎消費)**: Embedding deliberate friction into the transaction workflow through the "思考小站 (Thought Station)" requiring kids to classify expenses as **🌱 需要 (Need)** or **🍬 想要 (Want)**.
2. **Delayed Gratification (延遲滿足)**: The Term Deposit (定期儲蓄) engine teaches that locking money away over time earns greater rewards than immediate spending.
3. **Partitioned Accounting (分產管理)**: Moving beyond a single abstract balance by teaching the real-world utility of multiple distinct wallets (Cash, Transit, Bank, and locked Term savings).
4. **Co-regulation & Safety (親子協同)**: Balancing child autonomy with parent administrative oversight via a 6-digit Parent Gate.

---

## 2. Visual Identity & Design System

### 2.1 The "Konpeito Sugar Candy" (金平糖) Palette
The visual design is inspired by traditional Japanese star-shaped sugar candies (*konpeito*). The soft pastel tones create an inviting, storybook aesthetic while dark slate accents provide strong contrast and legibility:

| Color Token | Hex Code | Role & UI Application |
| :--- | :--- | :--- |
| **Warm Vanilla Cream** | `#FAF5EB` | Application background, subtle card containers, modal backdrops |
| **Soft Lilac** | `#D5C6E0` | Brand identity, avatar backgrounds, primary action highlights |
| **Matcha Milk Mint** | `#C3DDD1` | Positive balances, savings progress bars, transit wallet badges |
| **Honey Oak** | `#D7B690` | Decorative borders, card dividers, deer mascot accents |
| **Deep Midnight Slate** | `#3D3447` | Modal header panels, primary typography, high-contrast buttons |
| **Candy Blossom Pink**| `#F9D5E5` | Expense tags, wants highlights, interactive hover accents |
| **Candy Lemon Yellow** | `#FEEAA2` | Konpeito gold coin highlights, treasury badges |
| **Forest Evergreen** | `#4D7C68` | Growth indicators, completion badges, positive net deltas |

### 2.2 Character Design: Koji the Deer (小鹿森森)
Rendered entirely through pure, scalable vector SVG (no external raster image files). The character serves as an emotional anchor, celebrating savings milestones with confetti animations and offering financial tips throughout the interface.

### 2.3 Typography & 2-Level Font Engine
To accommodate varying reading abilities, vision requirements, and device sizes without disrupting layout structure, the app uses a dynamic CSS variable engine:
$$\text{Rendered Size} = \text{Base Size} \times \text{--font-scale}$$

* **Level 1 (Standard / 標準字體)**: `--font-scale: 1.0` (Base body text = $12\text{px}$)
* **Level 2 (Large / 放大字體)**: `--font-scale: 1.1667` (Base body text $\approx 14\text{px}$)

```css
:root {
  --font-scale: 1.0;
}
body {
  font-size: calc(12px * var(--font-scale));
}
.app-h1 { font-size: calc(1.75rem * var(--font-scale)); line-height: 1.2; }
.app-h2 { font-size: calc(1.35rem * var(--font-scale)); line-height: 1.25; }
.app-h3 { font-size: calc(1.125rem * var(--font-scale)); line-height: 1.3; }
.app-body { font-size: calc(1.0rem * var(--font-scale)); line-height: 1.45; }
.app-small { font-size: calc(0.9rem * var(--font-scale)); line-height: 1.35; }
.app-tiny { font-size: calc(0.8rem * var(--font-scale)); line-height: 1.25; }
```

---

## 3. System Architecture & Component Model

The application follows the **Single-File Application (SFA)** paradigm. All HTML markup, Tailwind utility declarations, component templates, CSS variables, vector assets, and JavaScript business logic reside in a single `index.html` file.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Little Deer Pocket PWA                          │
├────────────────────────────────────────────────────────────────────────┤
│  Top App Header (Profile Pill, Level Badge, Coin Treasury, Shortcuts)  │
├────────────────────────────────────────────────────────────────────────┤
│  View Router: [ Wallets & Timeline | Wish Forest | Settings ]          │
├────────────────────────────────────────────────────────────────────────┤
│  Adaptive Navigation Rail (Mobile Bottom Dock ⟷ Tablet/iPad Left Dock) │
├────────────────────────────────────────────────────────────────────────┤
│  Modals & Interaction Layer:                                           │
│  - Add Transaction (Needs vs Wants)    - Onboarding Setup Wizard       │
│  - Move Money Transfer                 - Existing User Splash Gate     │
│  - Add Term Wish & Water Tree          - Full History (Year/Month)     │
│  - Parent Gate (6-Pin Pad & Admin Hub) - Coin Reward Exchange Shop     │
│  - Kid Avatar & Profile Editor         - Inline Password / Prompt Guard│
├────────────────────────────────────────────────────────────────────────┤
│  Core Engine:                                                          │
│  - State Hydration & LocalStorage      - Principal Return Lifecycle    │
│  - Web Crypto AES-GCM Encryption Engine - Term Reward Calculator       │
└────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Adaptive Responsive Breakpoints
* **Handheld / Mobile (`< 768px`)**:
  * Standard 1-column card stack.
  * Fixed floating bottom navigation bar (`bottom-4 left-4 right-4`).
* **Tablets & iPad (`≥ 768px`)**:
  * 12-column responsive layout (`md:grid-cols-12`).
  * Left column (5 cols): Wallets, Term Wallet summary, and financial tips.
  * Right column (7 cols): Transaction timeline and historical ledgers.
  * Floating navigation shifts to a vertical left-dock rail (`md:left-5 md:top-1/2 md:-translate-y-1/2`).
  * Wish Forest expands into a 2-column card gallery.

---

## 4. Financial Domain Logic & Mathematical Models

### 4.1 Four-Wallet Partitioning
Total wealth ($W_{\text{total}}$) is represented as:
$$W_{\text{total}} = B_{\text{cash}} + B_{\text{transit}} + B_{\text{bank}} + B_{\text{term}}$$

Where:
* $B_{\text{cash}}$: Cash on hand for small, immediate daily purchases.
* $B_{\text{transit}}$: Dedicated transit card (Octopus) balance.
* $B_{\text{bank}}$: Bank savings account balance.
* $B_{\text{term}}$: Locked principal across active savings goals:
  $$B_{\text{term}} = \sum_{g \in \text{Goals}, \neg g.\text{settled}} g.\text{current}$$

### 4.2 Locked Term Wallet & Principal Return Lifecycle
To ensure children learn that investment commitments have boundaries:
1. **Deduction & Locking**: Pouring money into a savings goal deducts from an operational wallet ($w \in \{\text{cash}, \text{transit}, \text{bank}\}$) and adds to the goal's balance while tracking the origin in `goal.contributions`:
   $$B_{w} \leftarrow B_{w} - \Delta, \quad g.\text{current} \leftarrow g.\text{current} + \Delta$$
2. **Direct Operation Restriction**: The Term Wallet cannot be selected as a spending source, income target, or direct transfer endpoint.
3. **Maturity / Settlement**: Upon goal completion and reaching maturity date ($t \ge t_{\text{maturity}}$):
   * Child receives the term's Konpeito Coins: $C \leftarrow C + \text{Coins}(g)$.
   * The principal is refunded back to the origin wallet(s) according to their recorded share.
4. **Early Redemption (Without Coins)**: If a child or parent withdraws early ($t < t_{\text{maturity}}$ or $g.\text{current} < g.\text{target}$), the principal returns to the origin wallet(s), but **zero** coins are awarded.

### 4.3 Term Duration & Coin Reward Formula
Rewards incentivize longer commitments with progressive yield curves:

$$\text{Coins}(\text{term}) = \begin{cases} 
0.5 & \text{if } d \in [14, 29] \text{ days} \\
1.0 & \text{if } d = 30 \text{ days (1 month)} \\
3.0 & \text{if } m = 2 \text{ months} \\
5.0 + 2(m - 3) & \text{if } m \in [3, 6] \text{ months} \\
10.0 + 2(m - 6) + 5.0_{\text{bonus}} & \text{if } m \in [7, 12] \text{ months}
\end{cases}$$

Where $d$ is duration in days, and $m$ is duration in months.

* **Short-Term (2 weeks to 1 month)**:
  * 2 weeks (14d) = **0.5 🟡**
  * 3 weeks (21d) = **0.5 🟡**
  * 1 month (30d) = **1.0 🟡**
* **Mid-Term (2 to 6 months)**:
  * 2 months = **3 🟡**
  * 3 months = **5 🟡** (Base)
  * 4 months = $5 + 2 = \mathbf{7\ 🟡}$
  * 5 months = $5 + 2\times2 = \mathbf{9\ 🟡}$
  * 6 months = $5 + 2\times3 = \mathbf{11\ 🟡}$
* **Long-Term (7 to 12 months)**:
  * 7 months = $10 + 2\times1 + 5 = \mathbf{17\ 🟡}$
  * 8 months = $10 + 2\times2 + 5 = \mathbf{19\ 🟡}$
  * 9 months = $10 + 2\times3 + 5 = \mathbf{21\ 🟡}$
  * 10 months = $10 + 2\times4 + 5 = \mathbf{23\ 🟡}$
  * 11 months = $10 + 2\times5 + 5 = \mathbf{25\ 🟡}$
  * 12 months = $10 + 2\times6 + 5 = \mathbf{27\ 🟡}$

### 4.4 5-Stage SVG Tree Growth Function
The visual growth of wish trees is calculated from the percentage completion:
$$P = \min\left(100, \left\lfloor \frac{g.\text{current}}{g.\text{target}} \times 100 \right\rfloor\right)$$

* **Stage 1 ($0\% \le P \le 20\%$)**: Magic Seed in Rich Soil (`🌰`)
* **Stage 2 ($21\% \le P \le 50\%$)**: Matcha Sprout Breaking Ground (`🌱`)
* **Stage 3 ($51\% \le P \le 80\%$)**: Young Blossoming Flora Tree (`🌸`)
* **Stage 4 ($81\% \le P \le 99\%$)**: Star-Fruited Konpeito Tree (`🌳`)
* **Stage 5 ($P = 100\%$)**: Giant Golden Star Divine Tree with Confetti (`✨`)

---

## 5. Security Architecture & Cryptography

```
[ Plaintext Application Snapshot ]
                │
                ▼
   Strip PINs & Credentials ────► (kidPin & parentPin excluded)
                │
                ▼
   User Enters Passphrase ──────► PBKDF2 (100,000 Iterations, SHA-256)
                                              │
                                              ▼
   Random Salt (16 bytes) ──────► Derived 256-bit AES Key
   Random IV   (12 bytes) ───────────────────┼──────────┐
                                              ▼          │
                                   AES-GCM Encryption   │
                                              │          │
                                              ▼          ▼
[ Encrypted JSON Backup Payload: { version, salt[], iv[], data[] } ]
```

### 5.1 Web Crypto API Implementation
* **Algorithm**: `AES-GCM` with a 256-bit key length.
* **Key Derivation Function**: `PBKDF2` using `SHA-256`, 100,000 iterations, and a cryptographically secure 16-byte random salt generated via `crypto.getRandomValues()`.
* **Initialization Vector (IV)**: Fresh 12-byte random IV per export.
* **Credential Sanitization**: The snapshot generator creates a deep clone of the app state and excludes `kidPin` and `parentPin`. When a backup is restored, the receiving device preserves its existing PINs.

---

## 6. Data Schema & State Management

Application state is held in memory and persisted to browser `localStorage` under the key `koji_deer_pocket_pwa_v2`.

```typescript
interface AppState {
  lang: 'zh-HK' | 'en-GB';
  fontScale: number; // 1.0 (Standard: 12px) or 1.1667 (Large: 14px)
  kidName: string;
  kidAvatar: string;
  kidPin: string; // 4-digit string
  parentPin: string; // 6-digit string
  avatarBg: string;
  coins: number;
  xp: number;
  wallets: {
    cash: number;
    transit: number;
    bank: number;
  };
  transactions: Array<{
    id: string;
    type: 'expense' | 'income' | 'transfer';
    amount: number;
    wallet: 'cash' | 'transit' | 'bank';
    categoryId: string;
    intention: 'need' | 'want';
    note: string;
    timestamp: number;
  }>;
  goals: Array<{
    id: string;
    name: string;
    target: number;
    current: number;
    contributions: Array<{ wallet: string; amount: number }>;
    term: 'short' | 'medium' | 'long';
    termKey: string;
    durationDays: number;
    rewardCoins: number;
    rewardClaimed: boolean;
    settled: boolean;
    archived?: boolean;
    emoji: string;
    createdAt: number;
    maturityDate: number;
  }>;
  rewards: Array<{
    id: string;
    icon: string;
    name_zh: string;
    name_en: string;
    coins: number;
  }>;
  isOnboarded: boolean;
  skipWelcomeModal: boolean;
}
```

---

## 7. Parent Gate UX Redesign & Ergonomics

The Parent Gate is organized into an icon-only dock to prevent text wrapping on narrow mobile screens while keeping touch targets accessible:

1. **Top Metric Ribbon**: Displays managed family wealth, active saving goals count, kid coin treasury, and total audit entries.
2. **Segmented Navigation Dock**:
   * 📋 **Audit (流水帳審核)**: In-line transaction deletion and modification.
   * 🎁 **Reward Shop (獎品小店管理)**: CRUD controls for parent-funded real-world rewards.
   * 🔒 **Security (帳戶與密碼)**: Independent kid (4-digit) and parent (6-digit) PIN inputs.
   * 💾 **Data & Safety (數據與安全)**: Passphrase-encrypted backup export, import, and factory reset.
3. **Viewport Clipping Mitigation**: Modals are bound by `max-h-[88vh]` with internal content scrolling (`overflow-y-auto`) and a sticky dark header, preventing edge clipping on iOS Safari and Android Chrome.