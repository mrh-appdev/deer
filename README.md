# 鹿管家 Junior · DeerButler Junior v4.9.3

PWA for ages 8–12: wallets, savings trees, Need vs Want, dual PIN, parent gate.

## v4.9.3 highlights
1. **Delete + PIN stuck fixed** — modal hide timer race when reusing the confirm dialog; stack cleared after delete.
2. **Number pad for PIN** — `tel` + `inputmode=numeric` on kid/parent PIN and confirm prompts.
3. **Parent Gate faster** after correct PIN (no artificial 200ms wait).
4. **Less mixed language** — English defaults + stronger `applyLang` for nav, Need/Want, records, counters, toasts.
5. **Modal system hardened** — cancel pending hide when reopening the same modal.

## Use
Open `index.html` in Chrome/Safari, or host as static PWA.
