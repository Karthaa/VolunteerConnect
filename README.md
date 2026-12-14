# Volunteer Connect

**Give your time where it counts, and keep proof that it did.**

Volunteer Connect is an early-stage platform, founded by **Sreehari S. Kartha**, that connects people who want to help with reviewed community organisations in India. Every listing comes from an organisation that has been reviewed, attendance is recorded with rotating check-in codes, and hours only count once the host confirms them. Certificates can be checked by anyone.

> Status: MVP live with a real backend (Supabase Auth and PostgreSQL with row level security), hosted on Cloudflare Workers. Not yet launched with partner organisations, so there are no user or impact figures yet. While organisations join, the site points volunteers to established public programmes, each clearly marked as run by its own organisation.

The concept was first presented by the founder at a college Pitchathon. The founder story and the path from that concept to this MVP are in [docs/CASE_STUDY.md](docs/CASE_STUDY.md).

## Features

**Volunteers:** search by cause, state and format · recommendations that explain why they match · apply, save and track applications · QR or code check-in · host-confirmed hours · printable certificates with a public verification link · notifications.

**Organisations:** profile and verification request · create, publish and close opportunities · review applicants · live rotating QR check-in screen · manual attendance · confirm or reject hours · impact overview.

**Admins:** organisation verification queue · opportunity moderation · reports · user role and suspension management · full audit log.

**Trust and security:** row level security on every table · database triggers guard every state change (no one can verify their own hours or approve their own organisation) · no service-role key in the app · 18+ only for now · sample data is labelled and excluded from statistics.

## Stack

| Layer | Choice |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Fraunces + Inter |
| Data and auth | Supabase (PostgreSQL, Auth, Storage) |
| Hosting | Cloudflare Workers via OpenNext |
| Tests | Vitest (unit), SQL assertion suite on PostgreSQL 16 |

## Run locally

```bash
npm install
npm run dev          # demo mode with no env vars: open /demo to pick a persona
```

For live mode, copy `.env.example` to `.env.local`, add your Supabase URL and anon key, and apply `supabase/migrations/` to your project. Full steps: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | Type check |
| `npm test` | Unit tests |
| `npm run test:db` | Applies the migrations to a temporary PostgreSQL database and runs the permission and workflow tests (`PGURL` required) |
| `npm run preview` | Build and run in the Cloudflare runtime locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers |

## Documentation

- [Case study](docs/CASE_STUDY.md)
- [Architecture](docs/ARCHITECTURE.md) and [deployment](docs/DEPLOYMENT.md)
- Research: [market and competitors](docs/research/01-market-and-competitors.md), [product strategy](docs/research/02-product-strategy.md), [R&D and patentability](docs/research/03-rnd-and-patentability.md)
- [Brand](docs/BRAND.md) · [Development log](docs/DEVELOPMENT_LOG.md) · [Outstanding tasks](docs/OUTSTANDING_TASKS.md)
- [Legacy files](legacy/README.md) from the first version (March 2026)

## Author

Built by **Sreehari S. Kartha**, founder of Volunteer Connect.
