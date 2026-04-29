# Changelog

## 2026-04-29 — Prototype v1 Created

**Pages built:**
- Sign In
- Dashboard
- Account Detail (with transaction detail slide-in drawer)
- Transaction History (with filters and drawer)
- Transfer Money (5-step wizard)
- Deposit Check (5-step wizard with simulated camera)
- Open New Account (6-step wizard with onboarding checklist)
- Settings & Profile

**Interactions implemented:**
- Dark mode toggle (global, works from sidebar and mobile top bar)
- Balance hide/show toggle on Dashboard account cards
- Transfer wizard: full 5-step flow with back/forward, review screen, confirmation
- Deposit wizard: simulated camera capture, OCR-prefilled amount, confirmation
- Open Account wizard: product comparison, progressive form, welcome + onboarding checklist
- Transaction detail drawer: slides in from right, returns to scroll position on close
- Transaction filtering: tabs (All/Deposits/Withdrawals/Transfers) + search
- Settings: inline editable fields, notification toggles, close account confirmation dialog

**Design system used:** shadcn/ui pattern with greyscale-only Tailwind palette
**Dark mode:** Tailwind `darkMode: 'class'` + ThemeContext — toggles instantly across all pages

**To run:**
```
cd prototype && npm install && npm run dev
→ http://localhost:5173
```
