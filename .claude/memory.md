# Project Memory

**Created:** 2026-04-29
**Last Updated:** 2026-04-29
**Status:** Prototype complete

## Project Overview
Credit Union of Denver is redesigning their member portal into a modern, seamless web banking experience. The product covers opening new checking/savings accounts and full account management (balances, transactions, deposits, withdrawals). The tone is warm, approachable, and family-friendly — inspired by Wise's simplicity and US Bank's trustworthiness.

## Phase Status
- [x] Phase 0: Initialization
- [x] Phase 1: Intake
- [x] Phase 2: Research
- [x] Phase 3: Architecture Plan
- [x] Phase 4: Prototype Build

## Key Decisions
- **Design System:** shadcn/ui with greyscale-only palette (wireframe fidelity focus)
- **Dark mode:** Included — toggle in sidebar (desktop) and top bar (mobile)
- **Architecture:** 9 pages approved by user; dark mode added to scope on user request

## Research Highlights
- Elevations Credit Union (Alkami platform) is the primary regional competitor — modern but stumbled on post-rollout UX
- Chime/Ally are the digital-first benchmarks for simplicity and speed; CU Denver must match their UX while adding human warmth
- Critical differentiator: "Modern banking with a personal touch" — easy access to real people + neobank-level UX
- Core UX principle: every critical path (balance check, send money, deposit) completable in 5 taps or fewer
- Trust is built through transparency: fees shown before confirmation, plain-language errors, visible posting timelines

## Research Presentation
**Figma URL:** https://www.figma.com/design/o9ZHCc0HS51Ee5Hf9G4aG9
**Slides:** 10 slides — Title, About Client, 5 competitor slides, Category UX Patterns, Differentiator Opportunities, Key Takeaways

## Prototype
**Location:** prototype/
**Run:** cd prototype && npm install && npm run dev → http://localhost:5173
**Pages:** Sign In, Dashboard, Account Detail, Transaction History, Transfer (5-step), Deposit Check (5-step), Open Account (6-step), Settings

## Last Action
Phase 4 complete. Prototype built, npm install clean, vite build passed with zero errors.
