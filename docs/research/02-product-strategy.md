# Product strategy

Volunteer Connect · December 2026

## 1. Product principles

1. Free for volunteers.
2. "Verified" always means a specific check happened.
3. Count only what was confirmed. No estimated impact.
4. Private by default.
5. As easy as a Google Form for a small organisation.

## 2. User roles

| Role | Can do | Enforced by |
|---|---|---|
| Visitor | Browse verified organisations and published opportunities, check a certificate | RLS public read policies |
| Volunteer | Profile, apply, withdraw, save, check in, view own records and certificates, report | RLS + `guard_application`, `check_in()` |
| Organisation member (owner or coordinator) | Manage organisation profile, opportunities, applications, check-in sessions, confirm hours | RLS via `is_org_member()` + guard triggers |
| Administrator | Verify organisations, moderate listings, resolve reports, manage users, read audit log | RLS via `is_admin()`; actions logged |

Admins are never self-assigned. The first admin is promoted from the Supabase SQL editor.

## 3. Core journeys

**Volunteer:** discover → open listing → sign up (18+) → apply with a note → notified of decision → check in by QR on the day → organisation confirms hours → verified record and certificate.

**Organisation:** sign up as organisation → submit details → admin verifies → publish opportunity → review applications (shortlist, accept, decline) → open check-in session → confirm hours → see impact.

**Admin:** review pending organisations → verify or reject with a note → moderate listings from unverified organisations → resolve reports → audit log.

## 4. MVP feature prioritisation (MoSCoW)

| Must (built) | Should (built) | Could (planned) | Won't (now) |
|---|---|---|---|
| Public discovery, search, filters | Rule-based recommendations with reasons | Email notifications | Aadhaar e-KYC |
| Accounts with roles | Saved opportunities | Organisation document upload | Behavioural biometrics |
| Organisation verification workflow | In-app notifications | Volunteer feedback after sessions | Blockchain credentials |
| Opportunity create, edit, publish, close | Organisation impact overview | Regional languages | Under-18 accounts |
| Applications and decisions | Admin audit log | Map view (secondary) | Paid features |
| QR check-in with rotating codes | Printable certificate | Recurring events, rosters | ML ranking |
| Host-confirmed hours | Manual attendance entry | Institution dashboards | |
| Public certificate verification | | | |
| Reports and moderation | | | |

## 5. Information architecture

Public: Home · Opportunities (+detail) · Organisations (+detail) · How it works · For organisations · Trust and safety · About · Mission and vision · Impact · FAQ · Contact · Case study · Certificate check · Login / Sign-up · Privacy · Terms

Volunteer dashboard: Overview · Recommended · Applications · Saved · Participation · Certificates · Notifications · Profile

Organisation dashboard: Overview · Opportunities (new, edit) · Applications · Volunteers · Check-in sessions (live code) · Participation records · Impact · Notifications · Organisation profile

Admin: Overview · Organisation verification · Opportunity moderation · Reports · Users · Audit log

## 6. Roadmap

| Phase | Goal | Contents |
|---|---|---|
| 0. Now | Working MVP | Everything in "Must" and "Should" above |
| 1. Pilot (next 3 months) | Prove one city works | 5 to 10 organisations in Ernakulam; email notifications; feedback; review checklist |
| 2. Campus | Prove the certificate is valued | 2 to 3 colleges; cohort view; exports |
| 3. Scale | More states | Regional languages, recurring events, institution tier |
| 4. Advanced trust | Only if evidence supports it | Signed portable credentials, learned ranking, optional location check |

## 7. Risks and assumptions

| Assumption / risk | Why it matters | How we will test or mitigate |
|---|---|---|
| A1 Small NGOs will use a new tool instead of WhatsApp | Cold start | Pilot: do 5 organisations run 2+ sessions each in a month? |
| A2 Volunteers value a host-verified record | Core differentiator | Ask pilot volunteers; track certificate-check page visits |
| A3 Colleges will accept the certificate | Campus channel | Show it to 3 NSS officers; record their answers |
| R1 Fake or fee-charging listings | Trust collapse | Review before publishing, reports, suspension, audit log |
| R2 Hosts confirm hours dishonestly | Record credibility | Audit trail, reporting, volunteer feedback (planned) |
| R3 DPDP compliance | Legal | 18+ only, minimal data, no ID numbers, privacy notice, deletion on request |
| R4 Cloudflare free plan CPU limits | Availability | Static public pages; upgrade path is $5/month if needed |

## 8. Validation experiments

1. **Organisation interviews (n = 10):** how do you recruit and track volunteers today? Would you use QR check-in? Success: 5 agree to a pilot.
2. **Concierge pilot:** founder onboards 5 organisations personally. Measure sessions run, check-in completion and time spent confirming hours.
3. **Certificate test:** show a verified certificate to 3 college officers and 3 recruiters. Would they trust it more than a PDF?
4. **Landing-page test:** "Volunteer in Kochi this month" shared in student groups. Measure sign-ups per 100 visits.
5. **Recommendation usefulness:** do volunteers apply more often to recommended items than to search results?

## 9. Success metrics (to measure once live)

- Organisations verified; listings published per organisation per month
- Application → acceptance rate; acceptance → check-in rate (show-up)
- Check-in → verified rate and median time to confirm
- Certificates checked by third parties
