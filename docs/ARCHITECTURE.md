# Architecture

## Stack and why

| Layer | Choice | Why |
|---|---|---|
| UI | Next.js 16 (App Router), React 19, TypeScript | Server components keep pages fast, server actions avoid a separate API, strong typing |
| Styling | Tailwind CSS 4 with design tokens in `src/app/globals.css` | Consistent system, no runtime CSS cost |
| Data | Supabase PostgreSQL | Relational data with real constraints; row level security; free tier |
| Auth | Supabase Auth (email + password, email confirmation, password reset) | Standard, secure, no custom crypto |
| Storage | Supabase Storage bucket `org-logos` (public read, member write, 1 MB, PNG/JPEG/WebP) | Policy-controlled uploads |
| Hosting | Cloudflare Workers via OpenNext | Free plan, global edge, matches the founder's existing deployments |
| Validation | Zod on every server action, plus database `check` constraints | Defence in depth |

Alternatives considered: Vercel (simpler for Next.js, but Cloudflare was preferred and is free at this scale); Firebase (weaker relational modelling, no SQL row-level policies); a separate Express API (more code, more attack surface).

## Request flow

```
Browser ──► Cloudflare Worker (OpenNext)
              ├─ middleware.ts: refresh Supabase session cookie, gate /dashboard /org /admin
              ├─ Server Components: read data with the visitor's session (anon key + JWT)
              └─ Server Actions: validate with Zod ─► Supabase (RLS + triggers enforce rules)
```

The app only ever uses the **public anon key**. Every permission is decided by PostgreSQL: policies decide which rows a user can see or change, and `BEFORE` triggers decide which *transitions* are allowed (for example only admins verify organisations; volunteers can only withdraw; only organisation members confirm hours). A modified client therefore cannot bypass the rules. There is no service-role key anywhere in the app.

## Data model

```
auth.users 1─1 profiles (role: volunteer | organisation | admin)
profiles   *─* organisations  via organisation_members (owner | coordinator)
organisations 1─* opportunities (draft → pending_review → published → closed | rejected)
opportunities 1─* applications (applied → shortlisted → accepted | declined | withdrawn)
opportunities 1─* checkin_sessions 1─1 checkin_secrets (no client access)
applications  1─* participation_records (checked_in → verified | rejected; certificate_code)
reports, notifications, contact_messages, admin_audit_log
```

Migrations: `supabase/migrations/`. The schema is the source of truth; `src/lib/types.ts` mirrors it.

## Key rules enforced in the database

- New organisations are always `pending`; only admins change verification fields. Renaming a verified organisation or changing its registration reference sends it back to `pending`.
- Unverified organisations cannot publish: a `published` status is converted to `pending_review`.
- Applications require a published opportunity from a verified organisation and an 18+ confirmed, non-suspended volunteer.
- Check-in (`check_in()` RPC): valid only inside the session window, with the current or previous minute's code, for a volunteer whose application is `accepted`. One record per volunteer per session.
- Verification requires hours; it records who verified and when and issues a 12-hex-character certificate code. Verified hours cannot be edited, only rejected and re-recorded.
- Admin actions (verification, moderation, role/suspension changes, report outcomes) are written to `admin_audit_log` by the database. There are no update or delete policies on the log.
- `verify_certificate()` and `platform_stats()` are the only public RPCs, returning only what a certificate shows and aggregate counts that exclude demo data.

## Check-in codes

`code = HMAC-SHA256(secret, floor(unix_time / 60)) → first 4 bytes → mod 1,000,000`, zero-padded to six digits. The organiser's screen polls `current_checkin_code()` and renders a QR code linking to `/check-in?s=<session>&c=<code>`. The previous minute's code is also accepted to allow for clock skew and slow scans.

## Demo mode

If `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` is missing, the app runs in demo mode: fictional data from `src/lib/demo-data.ts` (every record flagged `is_demo` and labelled on screen), sign-up off, all writes refused, and `/demo` lets visitors open each dashboard. This allows a public deployment before a backend exists, without presenting sample data as real.

## Rendering strategy

Marketing pages are prerendered (static). Pages that depend on the visitor or on live data render on request. The home page's featured listings are fetched in the browser so the page itself can stay static, which keeps Worker CPU time low on the free plan.

## Testing

- `npm test`: unit tests (Vitest) for matching logic.
- `npm run test:db`: applies the migrations to a throwaway PostgreSQL database with a small Supabase stand-in (`supabase/tests/00_supabase_stub.sql`) and runs end-to-end permission tests (`10_rls_and_workflows.sql`): anonymous, volunteer, other volunteer, organisation owner, unrelated organisation and admin.
- `npm run lint`: TypeScript type check.

## Security checklist

- [x] RLS enabled on every table; helper functions are `security definer` with a pinned `search_path`
- [x] No service-role key in the app; `.env*` git-ignored
- [x] Input validated with Zod and database constraints
- [x] Open-redirect protection on `next` parameters
- [x] Security headers (HSTS, nosniff, frame deny, referrer policy, permissions policy)
- [x] JSON-LD output escaped
- [x] Contact form honeypot
- [ ] Rate limiting on contact form and sign-up (use Cloudflare rules or Supabase Auth limits)
- [ ] Content Security Policy (needs nonce support; planned)
