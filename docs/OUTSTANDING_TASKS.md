# Outstanding tasks

## Needs the founder (credentials or decisions)
- [x] Create the Supabase project and run the migrations
- [x] Build with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` (set in `.env.production.local` on the build machine, not committed)
- [ ] Custom email sender (Supabase built-in email is rate limited)
- [ ] Re-check `src/content/programmes.ts` against each organisation's site every few months
- [ ] Promote your account to admin
- [ ] Choose a domain (optional)
- [ ] Decide whether the repository stays public; remove personal details from `legacy/VolunteerConnect_Patent_Application.docx` if it does
- [ ] Patent agent consultation before mid-March 2027 (`docs/research/03-rnd-and-patentability.md`)
- [ ] Trade mark search for "Volunteer Connect" and the logo

## Product
- [ ] Email notifications (Supabase Auth emails work; application/decision emails need a provider such as Resend)
- [ ] Organisation logo upload UI (storage bucket and policies exist)
- [ ] Document upload for organisation review (private bucket, admin-only read)
- [ ] Volunteer feedback after a session
- [ ] Account deletion from the dashboard (currently by request)
- [ ] CSV export of participation records for organisations
- [ ] Recurring events and rosters
- [ ] Regional language support (Malayalam and Hindi first)
- [ ] Map view as a secondary discovery mode

## Engineering
- [ ] End-to-end browser tests (Playwright) against a staging Supabase project
- [ ] Rate limiting for contact form and sign-up (Cloudflare WAF rule)
- [ ] Content Security Policy with nonces
- [ ] Generate `src/lib/types.ts` from the database (`supabase gen types`)
- [ ] Pagination for admin lists beyond 200 rows
- [ ] Error monitoring (Cloudflare observability is enabled; consider Sentry free tier)
