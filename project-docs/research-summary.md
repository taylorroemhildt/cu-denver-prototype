# Research Summary

_Completed: 2026-04-29_

## Client: Credit Union of Denver

Credit Union of Denver is a not-for-profit financial cooperative founded in 1931, now celebrating 95 years of serving the Denver community. As one of Colorado's largest member-owned credit unions, CU Denver positions itself as a community-first alternative to large national banks — returning value to members rather than shareholders.

Their product portfolio covers checking and savings (including 5% APY Rewards checking and youth savings), auto/personal/home loans, credit cards, and digital services including mobile banking with biometric login, Zelle, bill pay, mobile deposit, and credit score monitoring. Their brand voice centers on personalized service, financial wellness coaching, and trust built over nearly a century.

The current portal recently underwent an update to navigation and accounts view, but member reviews suggest ongoing usability gaps since the rollout — indicating a real need for the redesign.

## Primary Competitors

- **Elevations Credit Union** — Colorado's largest CU ($3B+ assets), serving the Front Range on the Alkami digital banking platform with strong mortgage and money-management tools
- **Air Academy Credit Union** — Colorado Springs-based full-service CU with 24/7 online/mobile banking, Zelle, and customizable budgeting tools
- **Chime** — Fee-free neobank targeting younger users; wins on simplicity, early direct deposit, and zero-friction onboarding
- **Ally Bank** — Full-service online bank with competitive rates, "Savings Buckets" for visual goal-based saving, and no fees
- **Wise** — Digital-first international transfer specialist; known for exceptional simple UX (design reference for this project)
- **US Bank** — Traditional full-service bank with consolidated dashboard, Money Tracker spending analytics, and broad product depth (trust reference for this project)
- **Wells Fargo / Chase** — Market leaders competing on brand and breadth; UX is functional but impersonal and corporate

## Competitor Landscape

| Competitor | Focus | UI Approach | Notable Features |
|---|---|---|---|
| Elevations CU | Regional mortgages + full banking | Alkami platform; modern, card-based | Savings goals, spending insights, cross-device parity |
| Chime | Fee-free everyday banking | Minimal, app-first, bright | SpotMe overdraft, early paycheck, no fees |
| Ally Bank | High-yield savings + full banking | Clean, informational, trustworthy | Savings Buckets, transparent rates, no fees |
| Wise | International transfers | Simple, step-by-step flows | Multi-currency, fee transparency, fast onboarding |
| US Bank | Full-service traditional | Dashboard-heavy, data-rich | Money Tracker, account linking, investment consolidation |
| Wells Fargo | Full-service traditional | Alert-heavy, complex | Spending insights by category, broad product suite |

Elevations is the primary regional competitor with a modern platform. Digital-first banks (Chime, Ally) are taking share with simpler UX. Traditional banks compete on brand depth, not warmth. CU Denver sits at the intersection — it can win by matching neobank simplicity while delivering the personal relationship that neither neobanks nor big banks offer.

## Category UI/UX Patterns

**Dashboard:** Users expect account balance as the dominant element, a recent transaction feed (5–10 items), and quick-action buttons (Transfer, Deposit, Pay Bill) accessible without scrolling. Modern portals add customizable widgets, spending summaries by category, and contextual alerts.

**Account overview:** Card-based layout with account nickname, balance (large/prominent), last 4 digits, and interest earned. Swipe-between-accounts is universal on mobile.

**Transaction history:** Reverse-chronological with date groupings (Today / Yesterday / This Week). Each entry shows merchant, amount, and a category icon. Sticky search bar, filter drawer (date range, type, category), and tap-to-expand detail view are table stakes. Desktop adds multi-column layout and export.

**Account opening:** Progressive disclosure — no more than 3–4 fields per step, clear step progress indicator, save-and-resume capability, real-time field validation. Product comparison shown before selection. Post-approval onboarding nudges (set up direct deposit, create savings goal).

**Deposit/transfer flows:** Camera-guided check deposit with auto-capture, OCR amount extraction, and clear posting-time confirmation. Transfer flows use recent-recipient pre-population, fee transparency before confirmation, and biometric authentication.

## Differentiator Opportunities

**Against big banks:** CU Denver can expose their human-first advantage. Easy access to real people (in-portal chat, video call scheduling, phone) is something Chase and Wells Fargo actively obscure. Plain-language copy, visible community involvement, and transparent fees signal trustworthiness in ways corporate banks cannot authentically replicate.

**Against neobanks:** Chime and Ally are fast and cheap but impersonal — no local roots, no advisor relationships, no community identity. CU Denver can match them on modern UX while layering in financial wellness coaching, member stories, and local content that feels genuinely warm.

**Against Elevations:** Elevations has the platform advantage (Alkami) but has stumbled on usability post-rollout. CU Denver's redesign can be simpler, more opinionated, and more consistent — competing not on feature count but on how good every task feels.

**Specific UX gaps to exploit:** Most credit union portals have confusing IA after redesigns, lack personalization, have poor mobile-to-desktop consistency, and create unnecessary friction in critical paths (balance check, transfer, deposit). Zero-friction core workflows + visible warmth is a defensible position.

## Feature-Specific Best Practices

### Account Opening Flow
Use progressive disclosure — collect only name and email in Step 1 to reduce abandonment fear. Introduce SSN/DOB in Step 2 after the user is invested. Show product comparison with rates and features before asking them to choose. Provide an estimated time-to-complete at the start ("Takes about 5 minutes"). Always show a step indicator. After approval, walk the user into the product with an onboarding checklist (set up direct deposit, enable mobile deposit, create a savings goal).

### Account Dashboard
Balance must be the largest visual element on screen. Recent transactions should be visible without scrolling. Quick-action buttons (Send, Deposit, Transfer, Pay) must be reachable in one tap. Add a "hide balance" toggle for privacy. Spending summary widget (optional, dismissible) adds value without cluttering the default view.

### Transaction History & Filtering
Sticky search is critical — users regularly look up specific transactions. Date groupings (Today, Yesterday, This Week) reduce cognitive load vs. raw dates. Category badges (icon + label) make scanning fast. One-tap dispute access reduces friction for fraud reporting. Export (CSV/PDF) serves power users and business accounts.

### Deposits & Withdrawals
Camera-guided deposit with auto-capture removes the biggest point of friction. OCR the check amount but let users override. Show reference number and expected posting date on confirmation — users are anxious about deposit status. For transfers, always show total cost before final confirmation; always confirm recipient details before submit.

### Mobile-Responsive UI
Design mobile-first: single-column forms, 44pt minimum tap targets, bottom sheet navigation for secondary actions. Desktop expands to multi-column layouts with sidebar nav and inline filters. Feature parity across devices is non-negotiable — no desktop-only actions. Cache recent balance/transactions for offline viewing.

## Key Takeaways

- **Simplify every critical path.** Balance check, send money, open account, deposit check — all should be completable in 5 taps or fewer. Benchmark against Chime for speed.
- **Warmth is a product feature, not just branding.** Easy access to humans (chat, phone, video), financial wellness nudges, and local community content are UX decisions that competitors cannot copy.
- **Elevations is the benchmark to beat locally.** They have the modern platform but have fumbled post-rollout UX. A simpler, more consistent experience beats feature count.
- **Trust is built through transparency.** Show fees before confirmation, show posting timelines, use plain language for security and errors. Every ambiguity erodes trust.
- **Mobile-first, then scale up.** The majority of members will interact on a phone. Every flow must feel native on mobile before the desktop layout is considered.
