# Development log

Newest first. Records what was actually done and verified.

## 2026-12-14: MVP build

**Discovery**
- Audited the existing repository (7 commits, March 2026): a Pages Router placeholder, type definitions, a draft schema in MySQL syntax (not valid PostgreSQL), and the provisional patent draft. Moved all of it to `legacy/` without deleting anything.
- Researched the Indian volunteering ecosystem, competitors, legal constraints (Aadhaar authentication, DPDP Rules 2025, Patents Act s.31 and 3(k), CRI Guidelines 2025). See `docs/research/`.

**Decisions**
- Kept the preferred stack (Next.js, Supabase, Cloudflare), matching the founder's existing Cloudflare + OpenNext setup.
- Replaced Aadhaar/biometrics/blockchain/trust-score modules with organisation review, rotating-code check-in, host-confirmed hours and public certificate verification (reasons in `docs/research/03-rnd-and-patentability.md`).
- 18+ only until parental-consent flows exist.
- Demo mode so the site can be deployed and reviewed before a backend exists, with sample data labelled everywhere.

**Built**
- PostgreSQL schema with RLS on all 13 tables, guard triggers for every state transition, check-in RPCs, certificate verification, platform stats, notifications and an audit log.
- 17 public pages, auth (sign-up, login, confirmation callback, password reset), volunteer dashboard (8 views), organisation dashboard (10 views including a live rotating QR screen), admin console (6 views).

**Verified**
- `npm run test:db`: all permission and workflow assertions pass on PostgreSQL 16 (anonymous, two volunteers, organisation owner, unrelated organisation, admin).
- `npm test`: 4 unit tests pass for matching.
- `next build` succeeds (51 routes); type check clean.
- Pages checked in headless Chrome at 1440 px and 390 px in demo mode, with no console errors on the pages tested.

**Not yet verified**
- Live mode against a real Supabase project (no project credentials available during the build). The SQL was tested on plain PostgreSQL with a Supabase stand-in, not on Supabase itself.
- Cloudflare deployment (see `docs/DEPLOYMENT.md`).
