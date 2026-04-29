# Design Plan

_Draft created: 2026-04-29_

---

## Pages / Screens

### 1. Sign In
- **Purpose:** Authenticate existing members and provide a clear path to account creation for new members
- **Key elements:**
  - CU Denver logo and brand wordmark
  - Username / email input field (labeled, not placeholder-only) — WCAG
  - Password input with show/hide toggle
  - "Remember me" checkbox
  - Primary "Sign In" button
  - "Forgot username or password?" recovery link
  - "Not a member? Open an account" CTA
  - Footer: branch hours, phone number, accessibility link
- **Heuristics:**
  - #5 Error prevention: inline validation on blur (not only on submit)
  - #9 Error recovery: plain-language error messages ("Your password doesn't match — please try again or reset it")
  - #6 Recognition over recall: "Remember me" reduces username recall burden
- **Entry points:** Direct URL, browser bookmark, any unauthenticated redirect
- **Exit points:** Dashboard (success), Forgot Password flow, Open Account flow

---

### 2. Dashboard (Home)
- **Purpose:** Give members an instant snapshot of their financial picture and one-tap access to every primary action
- **Key elements:**
  - Greeting with member first name ("Good morning, Sarah")
  - Account summary cards (one per account): account type badge, last 4 digits, current balance (large), available balance
  - "Hide balances" toggle (privacy on shared screens) — Heuristic #3
  - Quick-action bar: Transfer, Deposit Check, Pay Bill, Open New Account
  - Recent transactions feed (5 most recent across all accounts, with account badge)
  - "View all transactions" link
  - Sidebar / top nav persistent (see Navigation Structure)
  - Community spotlight card (local news, member tips, financial wellness nudge) — warmth feature
- **Heuristics:**
  - #1 Visibility of system status: show last-refreshed timestamp on balances
  - #8 Aesthetic and minimalist: balance is dominant; secondary info (account number, type) in smaller weight
  - #6 Recognition over recall: account type badges (checking vs. savings icon) so users don't read fine print
  - #3 User control: "Hide balances" toggle lets users control what's visible
- **WCAG notes:** Balance amount must meet 4.5:1 contrast; account cards must be keyboard-navigable and focusable
- **Entry points:** Login success, any nav item → "Home", browser back from any subpage
- **Exit points:** Account Detail, Transaction History, Transfer, Deposit, Open Account, Settings

---

### 3. Account Detail
- **Purpose:** Show the full picture of a single account — balance, available funds, recent activity, and account-level actions
- **Key elements:**
  - Account header: type (Checking / Savings), nickname, last 4 digits, current balance, available balance
  - Account number (masked, with reveal toggle)
  - Interest rate / APY (for savings)
  - Quick actions specific to account: Transfer Out, Deposit, View Statements, Manage Card
  - Transaction list (last 30 days default) with date groupings
  - Filter bar: date range, transaction type tabs (All / Deposits / Withdrawals / Transfers)
  - Search input (sticky)
  - "Load more" / pagination at bottom
- **Heuristics:**
  - #1 Visibility of status: pending transactions clearly labeled "Pending" with expected posting date
  - #4 Consistency: same transaction card component as Dashboard recent feed
  - #7 Flexibility: power users get date range pickers; casual users get default "last 30 days"
  - #5 Error prevention: destructive actions (close account) require confirmation step
- **WCAG notes:** "Pending" label must not rely on color alone — pair with text or icon
- **Entry points:** Dashboard account card tap, sidebar "Accounts" nav
- **Exit points:** Transaction Detail (tap a transaction), Transfer, Deposit, back to Dashboard

---

### 4. Transaction Detail (Modal / Drawer)
- **Purpose:** Surface full transaction metadata without navigating away from the account view
- **Key elements:**
  - Merchant name, full address (if available)
  - Transaction date, posting date (if different)
  - Amount, transaction type
  - Category badge (auto-assigned, user-editable)
  - Reference / confirmation number
  - Account charged
  - "Dispute this transaction" button (prominent for posted; hidden for pending)
  - "Add a note" field (optional personal memo)
- **Heuristics:**
  - #3 User control: close drawer returns user to exact scroll position in account list
  - #9 Error recovery: dispute CTA with plain-language description of the process
  - #6 Recognition: category badge is icon + label (not icon-only)
- **WCAG notes:** Drawer must trap focus when open; close button must be keyboard-accessible
- **Entry points:** Tap any transaction in Account Detail or Dashboard recent feed
- **Exit points:** Close → returns to Account Detail at prior scroll position

---

### 5. Transaction History (Full Page)
- **Purpose:** Provide a comprehensive, filterable view of all transactions across all accounts
- **Key elements:**
  - Account selector dropdown (All Accounts, or specific account)
  - Sticky search bar (searches merchant name, amount, category, note)
  - Filter drawer (trigger: filter icon): date range picker, transaction type, category, amount range
  - Active filter chips (show applied filters; individual dismiss per chip)
  - Transaction list with date group headers
  - Export button (CSV / PDF)
  - Empty state: friendly message + CTA to make first transaction
- **Heuristics:**
  - #7 Flexibility: keyboard search + filter drawer for power users; simple scroll for casual users
  - #4 Consistency: same transaction card as Account Detail
  - #6 Recognition: active filter chips make current filters visible — user doesn't need to remember what's applied
  - #8 Minimalist: filter drawer is hidden by default; doesn't clutter the primary view
- **Heuristic risk — #1:** If filters are applied and no results show, the UI must clearly indicate "No transactions match your filters" (not just a blank list)
- **WCAG notes:** Filter chips must be keyboard-dismissible; date inputs must have visible labels
- **Entry points:** Dashboard "View all transactions", sidebar nav
- **Exit points:** Transaction Detail drawer, Account Detail

---

### 6. Transfer Money (Wizard)
- **Purpose:** Enable members to move money between their own accounts or send to external recipients in a guided, error-resistant flow
- **Key elements (5-step wizard):**
  - **Step 1 — From account:** Account selector with balance shown inline
  - **Step 2 — To account / recipient:** Tabs: "My Accounts" | "Someone Else"; recent recipients list; search; add new recipient form
  - **Step 3 — Amount & schedule:** Amount input, instant/scheduled/recurring toggle, optional memo
  - **Step 4 — Review:** Summary card (from, to, amount, date, memo, fees); "Change" links per field
  - **Step 5 — Confirmation:** Success state with reference number, expected delivery date, "Transfer another" and "Back to Dashboard" CTAs
  - Step progress indicator throughout (Step X of 5)
- **Heuristics:**
  - #1 Visibility of status: step indicator always shows current position
  - #3 User control: "Back" button on every step; "Change" links on review screen
  - #5 Error prevention: review step before submit; recipient name confirmed before final submit
  - #4 Consistency: review card format matches transaction detail format
- **Heuristic risk — #5:** Recipient selection must show enough identifying info (name + last 4 of account) to prevent wrong-recipient errors
- **WCAG notes:** Wizard steps must be announced to screen readers; error messages associated with their specific input fields
- **Entry points:** Dashboard quick-action "Transfer", Account Detail "Transfer Out"
- **Exit points:** Confirmation → Dashboard, or restart wizard

---

### 7. Deposit Check (Wizard)
- **Purpose:** Guide members through mobile check deposit with clear instruction and error feedback
- **Key elements (5-step wizard):**
  - **Step 1 — Select account:** Dropdown of eligible accounts with available balance
  - **Step 2 — Capture front:** Camera view with check guide overlay, auto-capture with manual trigger fallback, retake option
  - **Step 3 — Capture back:** Same camera interface with "endorse here" reminder tip
  - **Step 4 — Enter amount:** Auto-populated from OCR with user override; confirm account + amount summary
  - **Step 5 — Confirmation:** Success state with reference number, posting timeline ("Funds available by [date]"), receipt of deposit details
  - Step progress indicator throughout
- **Heuristics:**
  - #1 Visibility of status: image quality feedback shown immediately after capture ("Image looks good" / "Too blurry — retake")
  - #5 Error prevention: image quality check before allowing user to advance
  - #9 Error recovery: clear retake option if image fails quality check
  - #6 Recognition: guide overlay shows exactly where to position the check
- **Heuristic risk — #1:** Posting timeline must be explicit ("by end of next business day") not vague ("soon")
- **Entry points:** Dashboard quick-action "Deposit Check", Account Detail "Deposit"
- **Exit points:** Confirmation → Dashboard or Account Detail

---

### 8. Open New Account (Wizard)
- **Purpose:** Walk prospective members through opening a new checking or savings account with progressive disclosure that minimizes abandonment
- **Key elements (6-step wizard):**
  - **Step 1 — Account type:** Side-by-side product cards (Checking vs. Savings) with key rates, features, and a "Compare" detail toggle; user selects one
  - **Step 2 — Personal info:** Full name, date of birth, email address (3 fields only)
  - **Step 3 — Identity verification:** SSN (last 4), address, phone number
  - **Step 4 — Initial funding:** Amount, funding method (transfer from existing account, external debit card, or "fund later")
  - **Step 5 — Review & agree:** Summary of all inputs, terms acceptance checkbox with link to full terms
  - **Step 6 — Success / Welcome:** Account number, confirmation, onboarding checklist (Set up direct deposit, Enable mobile deposit, Create a savings goal)
  - "Save and continue later" option on every step
  - Estimated time at start: "This takes about 5 minutes"
- **Heuristics:**
  - #1 Visibility: step indicator + "About 5 minutes" sets expectations upfront
  - #5 Error prevention: SSN not requested until Step 3 (after user is invested)
  - #3 User control: "Save and continue later" on every step
  - #7 Flexibility: "Fund later" option reduces friction for hesitant users
  - #10 Help: "Why do we need this?" tooltip on SSN field
- **Heuristic risk — #5:** Product comparison must make feature differences obvious before selection so users don't open the wrong account type
- **Entry points:** Dashboard "Open New Account" quick-action, Sign In page CTA, sidebar nav
- **Exit points:** Success / Welcome screen → Dashboard

---

### 9. Settings & Profile
- **Purpose:** Central hub for account preferences, security settings, and personal information management
- **Key elements:**
  - Section: Personal Info — name, email, phone, address (edit with verification step)
  - Section: Security — change password, manage 2FA, view active sessions, "Sign out all devices"
  - Section: Notifications — toggle for each notification type (low balance, large transactions, login alerts, statements)
  - Section: Linked Accounts — external bank accounts for transfers
  - Section: Statements & Documents — eStatement enrollment, download past statements
  - Section: Support — contact options (chat, phone, schedule a call)
  - Danger Zone — close account (behind confirmation modal)
- **Heuristics:**
  - #4 Consistency: settings sections use consistent label + toggle / edit pattern
  - #3 User control: all changes require a confirmation step; destructive actions (close account) require re-authentication
  - #9 Error recovery: verification failure on identity changes gives clear next steps
- **Entry points:** Top-right avatar / profile menu, sidebar nav
- **Exit points:** Back to Dashboard

---

## Navigation Structure

**Layout:** Persistent left sidebar on desktop (≥1024px). Collapses to icon-only on tablets (768–1023px). Hidden on mobile with hamburger trigger opening a slide-in drawer.

**Sidebar items (top to bottom):**
1. **Home** (Dashboard) — house icon
2. **Accounts** — credit card icon; expands inline to list member's accounts by name
3. **Transfer** — arrows icon
4. **Deposit** — camera icon
5. **Open Account** — plus-circle icon
6. **Transactions** — list icon

**Bottom of sidebar (utility):**
- **Dark Mode toggle** — sun/moon icon; switches the entire app between light and dark theme instantly
- **Settings** — gear icon
- **Support** — headset icon (links to support section of Settings)
- **Sign Out** — exit icon

**Top bar (all pages):**
- CU Denver logo (links to Dashboard)
- Page title (current page name)
- Notification bell (badge count for unread alerts)
- **Dark Mode toggle** — also surfaced in top bar on mobile (where sidebar is hidden)
- Member avatar / name → dropdown: Profile, Settings, Sign Out

**Active state:** Current page highlighted in sidebar with filled icon + label. All other items use outline icon + label at reduced opacity.

---

## User Flows

### Flow 1: Sign In → Dashboard
1. Member lands on Sign In page
2. Enters username and password
3. Submits → loading state with spinner
4. Arrives at Dashboard with greeting

### Flow 2: View Account & Transaction Detail
1. Dashboard → tap account card → Account Detail
2. Scan transaction list → tap a transaction → Transaction Detail drawer opens
3. Close drawer → return to Account Detail at same scroll position
4. Tap filter → apply date range → list updates with active filter chip

### Flow 3: Transfer Money
1. Dashboard → "Transfer" quick-action → Step 1 (From account)
2. Step 2: Select "My Accounts" tab → pick savings account
3. Step 3: Enter $500, select "Immediate"
4. Step 4: Review summary — verify recipient, amount, date
5. Step 5: Authenticate → Success with reference number
6. Return to Dashboard — recent transactions feed shows pending transfer

### Flow 4: Deposit a Check
1. Dashboard → "Deposit Check" → Step 1 (Select account)
2. Step 2: Camera opens with guide overlay → auto-capture front
3. Step 3: Flip check → capture back
4. Step 4: Amount auto-filled from OCR ($250.00) → confirm
5. Step 5: Success — "Funds available by [tomorrow's date]" + reference number

### Flow 5: Open a New Savings Account
1. Dashboard → "Open New Account" → product selection (Step 1)
2. Compare Checking vs. Savings cards → select Savings → advance
3. Step 2: Name, DOB, email
4. Step 3: SSN (last 4), address, phone
5. Step 4: Fund with $50 from existing Checking account
6. Step 5: Review → accept terms → Submit
7. Step 6: Success — new account number shown + onboarding checklist

---

## Key Interactions to Prototype

- **Account card → balance** — tap to hide/show balance (privacy toggle)
- **Transfer wizard** — full 5-step flow with back/forward navigation and review screen
- **Deposit wizard** — simulated camera screen with mock "captured" image, OCR-filled amount field
- **Open Account wizard** — full 6-step flow with product comparison and onboarding checklist on success
- **Transaction filter** — apply date range filter; list updates; active filter chip appears; dismiss chip resets list
- **Transaction detail drawer** — tap row → drawer slides in from right; close → returns to scroll position
- **Sidebar navigation** — active state changes; mobile hamburger opens/closes drawer

---

## Out of Scope for Prototype

- **Real authentication** — sign-in flow is simulated (any credentials accepted)
- **Live data** — all balances, transactions, and accounts are mock/hardcoded realistic data
- **Bill Pay** — included in nav but links to a "Coming soon" placeholder
- **Card management** — freeze/unfreeze card, card controls
- **Loan applications** — auto, personal, home equity
- **Zelle integration** — transfer flow covers internal transfers and placeholders; Zelle-specific UI not built
- **Notifications center** — bell icon present but not interactive in prototype
