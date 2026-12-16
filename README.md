<div align="center">

<img src="src/app/icon.svg" alt="Volunteer Connect logo" width="72" height="72" />

# Volunteer Connect

**Give your time where it counts. Keep proof that it did.**

A platform that connects people who want to help with reviewed community organisations in India, records attendance with rotating check-in codes, and issues certificates only after the host confirms the hours.

[**Live site**](https://volunteer-connect.volunteer-connect.workers.dev) ·
[Case study](docs/CASE_STUDY.md) ·
[Architecture](docs/ARCHITECTURE.md) ·
[Founder](#founder)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres_%2B_Auth-3ecf8e?logo=supabase&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare&logoColor=white)

</div>

![Volunteer Connect home page](docs/screenshots/home.jpg)

## Contents

- [Why it exists](#why-it-exists)
- [Status](#status)
- [Screenshots](#screenshots)
- [How it works](#how-it-works)
- [Features](#features)
- [Trust and security](#trust-and-security)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Founder](#founder)

## Why it exists

People in India want to volunteer but often do not know where to start, and when they do volunteer there is rarely a reliable record of it. Organisations coordinate volunteers through phone calls, messaging groups and paper sign-in sheets.

Volunteer Connect puts the three steps in one place:

1. **Find** a role from an organisation that has been reviewed.
2. **Show up** and check in with a code that changes every minute, so a forwarded photo of the QR code stops working.
3. **Get credit** only after the host confirms the hours. The certificate carries a code that anyone can look up.

The concept was first presented by the founder at a college Pitchathon. The path from that concept to this MVP is in the [case study](docs/CASE_STUDY.md).

## Status

| | |
|---|---|
| **Stage** | Early-stage MVP, live with a real backend |
| **Live URL** | https://volunteer-connect.volunteer-connect.workers.dev |
| **Backend** | Supabase Auth and PostgreSQL with row level security |
| **Hosting** | Cloudflare Workers |
| **Partners** | None yet. We are looking for the first partner organisations. |
| **Users and impact** | No figures yet. None are shown or claimed. |

While organisations join, the site points volunteers to established public programmes (such as Goonj, Make A Difference, Bhumi, Blue Cross of India, Indian Red Cross Society, StoryWeaver, NSS and MY Bharat). Each one links to where you apply and is clearly marked as run by its own organisation and not affiliated with Volunteer Connect.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/programmes.jpg" alt="Established programmes you can join today" /><br /><sub><b>Real programmes</b> with links to apply on the organisation's own site</sub></td>
    <td width="50%"><img src="docs/screenshots/check-in.jpg" alt="Interactive check-in demo with a rotating code" /><br /><sub><b>Check-in</b>: the code rotates, and only accepted volunteers can use it</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/about.jpg" alt="About page with the founder card" /><br /><sub><b>About</b>: the founder's story and the project's honest status</sub></td>
    <td width="50%"><img src="docs/screenshots/login.jpg" alt="Login page" /><br /><sub><b>Accounts</b> for volunteers, organisations and admins</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="260" /><br /><sub>Responsive on phones</sub></p>

## How it works

```mermaid
flowchart LR
    subgraph Organisation
        O1[Sign up and<br/>request review] --> O2[Publish an<br/>opportunity]
        O2 --> O4[Accept<br/>applicants]
        O4 --> O5[Show rotating<br/>QR at the event]
        O5 --> O6[Confirm or<br/>reject hours]
    end
    subgraph Admin
        A1[Review and verify<br/>the organisation]
    end
    subgraph Volunteer
        V1[Find a role<br/>that matches] --> V2[Apply]
        V3[Check in with<br/>the live code]
        V4[Certificate with<br/>a public code]
    end
    O1 --> A1 --> O2
    V2 --> O4
    O5 --> V3 --> O6 --> V4
    V4 --> P[Anyone can verify<br/>at /verify]
```

1. An organisation signs up and asks to be reviewed. It cannot publish until an admin verifies it, and renaming it sends it back for review.
2. Volunteers find roles through search and filters, or through recommendations that explain why each role matches their causes, skills and location.
3. The organisation accepts applicants. At the event it shows a QR code and a six-digit code that change every minute.
4. Accepted volunteers check in with that code. A check-in alone is never treated as verified.
5. The host confirms or rejects the hours. Only then is a certificate issued, with a code that anyone can check at `/verify`.

## Features

**Volunteers**
- Search by cause, state and format, with recommendations that explain why they match
- Apply, save and track applications
- QR or code check-in
- Host-confirmed hours and printable certificates with a public verification link
- Notifications

**Organisations**
- Profile and verification request
- Create, publish and close opportunities
- Review applicants and take manual attendance
- Live rotating QR check-in screen
- Confirm or reject hours, and an impact overview

**Admins**
- Organisation verification queue and opportunity moderation
- Reports from users
- User roles and suspensions
- Full audit log

## Trust and security

- Row level security on every table, so the database enforces who can read and change what, not only the interface.
- Database triggers guard every state change. No one can verify their own hours or approve their own organisation.
- Check-in codes are time-based and tied to one event, and only accepted volunteers can use them.
- The app only uses Supabase's public publishable key. No service-role or secret key is in the frontend or the repository.
- 18+ only for now.
- Statistics count only verified records. Sample data is labelled and excluded.

## Tech stack

| Layer | Choice |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Schibsted Grotesk and Inter |
| Data and auth | Supabase (PostgreSQL, Auth, Storage) |
| Hosting | Cloudflare Workers via OpenNext |
| Validation | Zod |
| Tests | Vitest (unit), SQL assertion suite on PostgreSQL 16 |

## Project structure

```
src/
  app/
    (site)/        public pages: home, opportunities, organisations, about, verify, login, signup
    dashboard/     volunteer dashboard
    org/           organisation dashboard and live check-in screen
    admin/         admin area
  components/      shared UI, logo, home page interactions
  content/         sourced programme listings and site copy
  lib/             Supabase clients, matching, config
supabase/
  migrations/      schema, row level security, triggers and RPCs
docs/              case study, architecture, deployment, research, brand
```

## Run it locally

```bash
npm install
npm run dev
```

With no environment variables the app runs in demo mode with clearly labelled sample data. Open `/demo` to try each role.

For live mode, copy `.env.example` to `.env.local`, add your Supabase project URL and publishable key, and apply the files in `supabase/migrations/` to your project. Full steps are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | Type check |
| `npm test` | Unit tests |
| `npm run test:db` | Applies the migrations to a temporary PostgreSQL database and runs the permission and workflow tests (`PGURL` required) |
| `npm run preview` | Build and run in the Cloudflare runtime locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers |

## Deployment

The site runs on Cloudflare Workers through OpenNext. `NEXT_PUBLIC_*` variables are read at build time, so set them in `.env.production.local` (never committed) before `npm run deploy`. Details are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentation

- [Case study](docs/CASE_STUDY.md)
- [Architecture](docs/ARCHITECTURE.md) and [deployment](docs/DEPLOYMENT.md)
- Research: [market and competitors](docs/research/01-market-and-competitors.md), [product strategy](docs/research/02-product-strategy.md), [R&D and patentability](docs/research/03-rnd-and-patentability.md)
- [Brand](docs/BRAND.md) · [Development log](docs/DEVELOPMENT_LOG.md) · [Outstanding tasks](docs/OUTSTANDING_TASKS.md)
- [Legacy files](legacy/README.md) from the first version (March 2026)

## Founder

<table>
  <tr>
    <td width="120" align="center"><img src="public/founder.jpg" alt="Sreehari S Kartha" width="96" /></td>
    <td>
      <b>Sreehari S Kartha</b><br />
      Founder, product and engineering · Kerala, India<br />
      B.Tech Computer Science (AI and ML)<br /><br />
      <a href="https://sreehariskartha.vercel.app"><img src="https://img.shields.io/badge/Portfolio-sreehariskartha.vercel.app-10291D" alt="Portfolio" /></a>
      <a href="https://www.linkedin.com/in/sreehariskartha/"><img src="https://img.shields.io/badge/LinkedIn-sreehariskartha-0a66c2?logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
      <a href="https://github.com/Karthaa"><img src="https://img.shields.io/badge/GitHub-Karthaa-181717?logo=github&logoColor=white" alt="GitHub" /></a>
    </td>
  </tr>
</table>

If you run an organisation and want to try Volunteer Connect, or want to help build it, reach out on [LinkedIn](https://www.linkedin.com/in/sreehariskartha/) or through the [contact page](https://volunteer-connect.volunteer-connect.workers.dev/contact).
