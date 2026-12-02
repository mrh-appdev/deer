# Changelog

All notable changes, architectural milestones, and user feedback refinements for **Little Deer Pocket (小鹿錢包)** are documented in this file.

---

## [2.7.2] - 2026-12-02

### Added
* **Install App button** at the top of the Settings page (native `beforeinstallprompt` when available; iOS shows Add-to-Home-Screen hint).
* **One-time install banner** at the top of the dashboard (wallets view) with Install action, “don’t show again” checkbox, and close button. Preference stored in `skipInstallBanner`.

### Fixed
* **Toast stacking**: notification container raised to `z-[9999]` so toasts always appear above modals and overlays (including the kid lock at `z-[60]`).
* **System update checker**: replaced the hardcoded “already latest” toast with a real service-worker update check (`registration.update()`, waiting worker activation via `SKIP_WAITING`, and reload on `controllerchange`).

---

## [2.7.1] - 2026-12-02

### Fixed
* **Double PIN entry on unlock**: Correct PIN was accepted but the lock modal stayed open because `isAppUnlocked` was set *after* `closeModal()`. The security guard in `closeModal` therefore blocked the first successful close, forcing a second entry. Unlock state is now set before closing the modal.
* **Welcome modal bypass**: Closing the welcome screen via the X button previously left the app usable while still marked locked (`isAppUnlocked = false`). The X now routes through the same `enterFromWelcome()` path so the kid PIN gate is always required.

### Notes
* Kid unlock screen and Parent Gate auth already use custom on-screen number pads (no system keyboard). No further pad changes required for those two surfaces.

---

## [2.7.0] - 2026-12-02

### Added
* **True offline-first PWA**: all runtime assets are local under `vendor/` (built Tailwind CSS, Phosphor Bold font, canvas-confetti). No CDN required after first install.
* Service Worker caches the full app shell + vendor assets (same-origin only).

### Changed
* Removed Tailwind CDN, unpkg Phosphor loader, and jsDelivr confetti script tags.

---

## [2.6.2] - 2026-12-02

### Changed
* **No default PINs**: Fresh installs start with empty kid/parent PINs. Both must be chosen during onboarding. Lock screens no longer fall back to `1234` / `888888`.

---

## [2.6.1] - 2026-12-02

### Added
* **Kid PIN lock**: required on app open, after 3 minutes idle, and before early term redemption / archiving goals.
* Full PWA icon set (favicon.ico, 16–512px, maskable, Apple Touch) for bookmark bar and home screen.

### Fixed
* Term balance / archive principal safety; principal return as transfer.

---

## [2.5.1] - 2026-12-02

### Changed
* **Parent Gate Navigation Redesign**:
  * Replaced cramped, vertically wrapped text tabs with an ergonomic **4-button icon-only dock** (Receipt 📋, Storefront 🎁, Security Lock 🔒, and Database 💾).
  * Prominently relocated tab titles and explanatory descriptions to the top of each content panel as designated section headers.
* **Modal Boundaries & Mobile Overflow**:
  * Constrained modal containers to `max-h-[88vh]` with fixed header/navigation bars and dedicated internal scrolling (`overflow-y-auto`) to permanently resolve top-header clipping on iPhones and compact handheld screens.
* **Mini-Game Task Filters**:
  * Simplified the task filter selector to strictly **進行中任務 (Active)** (default) and **已封存任務 (Archived)**, removing redundant "All" and "Completed" filters.
* **Codebase Hardening**:
  * Added defensive null-guards across all modal triggers, DOM update selectors, and cryptographic key derivations.

---

## [2.5.0] - 2026-11-28

### Added
* **Parent Gate Reward Store Management**:
  * Dedicated administrative form allowing parents to add, edit, and delete real-world rewards with custom emojis, bilingual titles, and coin prices.
  * Synchronized the parent inventory with the kid's in-app **Konpeito Coin Shop (金幣心願兌換所)**.
* **Parent PIN Feedback & Latency Optimization**:
  * Re-architected the 6-digit PIN pad with instantaneous pip rendering and visual progress indicator (`已輸入 N / 6 位數`).
  * Removed transition delays; verification occurs automatically upon entry of the 6th digit.

### Changed
* **Dashboard Decluttering**:
  * Removed the XP/Experience progress card from the main dashboard to keep the primary view focused on core wallet balances and recent transactions.
* **Header Streamlining**:
  * Removed the font-size and language toggle buttons from the top header bar, centralizing them in the Settings view.
* **Fresh User Onboarding State**:
  * Setup Wizard now configures new user profiles with strictly `$0.00` balances across Cash, Octopus, and Bank wallets, with zero demo transactions pre-populated.

---

## [2.4.0] - 2026-11-20

### Added
* **Dedicated Term Wallet (定期專戶)**:
  * Introduced a locked, fourth wallet that aggregates all funds currently locked in term deposit savings goals.
  * Term Wallet cannot be selected for spending, direct income collection, or direct wallet transfers.
  * Added automatic **Principal Return Lifecycle**: when a goal is redeemed or settled, all contributed funds are systematically refunded back to their original funding wallets (Cash, Octopus, or Bank).
* **Early Redemption Option**:
  * Added a "退回本金(無幣) / Return Principal (No Coin)" action, enabling kids to unlock their savings early without claiming unearned coin rewards.

### Changed
* **Typography Simplification (2 Levels)**:
  * Shifted from a 3-level scale to a clean 2-level scale: **Standard (12px)** and **Large (14px)**.
  * Preserved live runtime scaling via CSS custom properties without page reloads.
* **Header Polish**:
  * Removed the `"小鹿小主人"` static title and replaced it with a compact level badge (`Lv.X`).
* **Collapsible Forest Rules Guide**:
  * Converted the growth stages legend and deposit rules panel into an accordion, set to closed by default to maximize vertical screen space.
* **Zoom Prevention**:
  * Injected non-passive event listeners for `gesturestart` and rapid `touchend` events alongside strict `viewport-fit=cover, user-scalable=no` meta declarations.

---

## [2.3.0] - 2026-11-15

### Added
* **Term Deposit Duration Mechanics**:
  * Short-term: 2 weeks (14d) to 1 month (30d) $\rightarrow$ 0.5 to 1.0 Coin.
  * Mid-term: 2 to 6 months $\rightarrow$ 3 to 11 Coins ($5\text{ base for } 3\text{m} + 2/\text{mo}$).
  * Long-term: 7 to 12 months $\rightarrow$ 17 to 27 Coins ($10\text{ base for } 6\text{m} + 2/\text{mo} + 5\text{ completion bonus}$).
* **Decimal & Half-Coin Support**:
  * Implemented `formatCoins()` to gracefully format whole numbers (`1`, `5`, `9`) and decimals (`0.5`) uniformly.
* **Live Reward Breakdown Calculator**:
  * Interactive preview banner in the goal creation modal displaying real-time maturity dates and formula breakdowns.

---

## [2.2.0] - 2026-11-10

### Added
* **Dual Onboarding System**:
  * **New Users**: 3-step interactive Setup Wizard (Step 1: 6-digit Parent PIN; Step 2: Kid profile, avatar emoji, and 4-digit PIN; Step 3: Wallet balances setup). Displays an animated celebration screen upon completion.
  * **Existing Users**: Splash modal with instant entry, direct backup restore link, and a persistent *"Don't show this welcome screen again"* preference.
* **Encrypted Backups via Web Crypto API**:
  * Client-side AES-GCM 256-bit encryption with PBKDF2 key derivation from a parent passphrase.
  * Explicitly excludes all PIN codes from exported snapshots.
* **Tablet & iPad Adaptive Left Floating Sidebar**:
  * Floating navigation switches to a vertical left-rail dock on tablet/iPad screen widths (`md:` breakpoint and above).
* **Chronological Grouped Full History**:
  * Added "查看完整明細 / View Full History" modal grouping all records by Year and Month with net balance calculations.

---

## [2.1.0] - 2026-11-05

### Added
* **Bilingual Income Categories**:
  * Introduced Red Packets (利是), Parent Petty Cash (零用錢), Relative Gifts (親友轉賬), Study Rewards (好成績獎金), Chores (家務勤勞獎), and Selling Second-hand Items (賣二手物品).
* **Kid Emoji Avatar Picker**:
  * 12-emoji visual picker (animals, sports, sweets, space) and 6 pastel background color choices.
* **5-Stage Visual Growth SVG Trees**:
  * Replaced static icons with responsive vector SVG illustrations illustrating tree growth from acorn seed to glowing golden star tree.

---

## [2.0.0] - 2026-10-25

### Initial Release
* Baseline PWA architecture for Hong Kong children aged 7–12.
* Konpeito Sugar Candy design palette (Soft Lilac, Matcha Milk Mint, Warm Vanilla Cream, Honey Oak).
* Pure vector Japanese kawaii deer mascot ("Koji / 小鹿森森").
* Core 3-wallet management (Cash, Octopus Transit, Bank).
* Needs vs. Wants reflection prompt during expense entry.
* Basic Parent Gate with PIN authentication.
* Fully offline-capable single-file architecture.