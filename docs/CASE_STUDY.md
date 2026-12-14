# Case study: Volunteer Connect

**Founder:** Sreehari S. Kartha · **Role:** founder, product, design and engineering · **Stage:** early-stage, MVP built · **Location:** Kerala, India

> Volunteer Connect is an early-stage initiative founded by Sreehari S. Kartha, built around a simple belief: meaningful change becomes possible when people who want to help can connect with the communities and organisations that need them.

## 1. The original problem
People who want to volunteer struggle to find organised opportunities that fit their time and skills. Organisations, especially small ones, struggle to find reliable volunteers and to coordinate them, and volunteering rarely leaves a credible record. Published research supports parts of this picture: a 2025 UN Volunteers survey found most volunteering in India is informal, and a GivingTuesday India survey of nonprofits found about a quarter had no dedicated volunteer management team, with lack of awareness of opportunities among the main recruitment barriers. (Sources in `research/01-market-and-competitors.md`.)

## 2. Why I started
As a computer science (AI and ML) student in Kerala, I saw that the people around me wanted to help, but finding a genuine opportunity depended on who you knew, and there was no reliable way to show what you had done. I wanted to build the infrastructure that makes organised volunteering visible and verifiable.

## 3. First concept and the Pitchathon
My first design was highly technical: Aadhaar-based identity verification with behavioural biometrics, ML matching with reinforcement learning, anti-spoofing QR attendance, blockchain credentials and a composite trust score. I wrote it up as a provisional patent draft and presented the concept at a Pitchathon at my college.

## 4. Research and product decisions
Turning the concept into a product meant testing each idea against legal, ethical and practical constraints:

| Question | Finding | Decision |
|---|---|---|
| Can a startup use Aadhaar authentication? | Needs ministry, UIDAI and MeitY approval | No ID numbers. Review the **organisations** instead. |
| Is ML matching useful on day one? | No outcome data to learn from | Transparent rule-based matching that shows its reasons |
| Do we need a blockchain for certificates? | Users need to *check* a certificate, not a chain | Certificate code + public verification page; signed credentials later |
| A single trust score? | Opaque, hard to contest | Specific badges tied to real checks |
| Under-18 volunteers? | DPDP Rules need verifiable parental consent | 18+ only for now |
| Can the patent go ahead? | The draft was already public on GitHub and pitched | Flagged for a patent agent; built for users instead |

## 5. The solution (built)
- **Discovery:** search and filter by cause, state and format; listings only from reviewed organisations.
- **Volunteer workflow:** profile, recommendations with reasons, applications, saved roles, notifications, participation history, certificates.
- **Organisation workflow:** profile and review, opportunity management, application decisions, live rotating QR check-in, manual attendance, hour confirmation, impact overview.
- **Administration:** verification queue, moderation, reports, user access, audit log.
- **Trust:** check-ins are not verified until the host confirms hours; certificates can be checked publicly; every admin decision is logged.

## 6. Technical architecture
Next.js 16 + TypeScript + Tailwind on Cloudflare Workers (OpenNext); Supabase PostgreSQL, Auth and Storage. All permissions live in the database: row level security on every table and triggers that guard every state transition, so the browser is never trusted. Check-in codes are HMAC-SHA256 of a per-session secret and the current minute. Full detail in `ARCHITECTURE.md`.

## 7. Development progress (actual)
- Schema and permission tests passing on PostgreSQL.
- Production build passing; public site, three dashboards and auth complete.
- Live on Cloudflare Workers with a production Supabase backend: real accounts, organisation review and the full permission model.
- While organisations onboard, the site lists established public programmes (Goonj, MAD, Bhumi and others) with links to apply on their own sites, clearly marked as not affiliated.
- **No users, partners or impact figures yet.** The impact page reads live, verified counts only.

## 8. Challenges
- Designing trust without collecting sensitive personal data.
- Two-sided marketplace cold start.
- Keeping the product honest when sample data is needed to demonstrate it.
- Staying inside free hosting limits.

## 9. Roadmap
Pilot with 5 to 10 organisations in Ernakulam → campus partnerships → more states and regional languages → advanced trust features only where evidence supports them. See `research/02-product-strategy.md`.

## 10. What this project demonstrates
Startup ideation and problem research · market and competitor analysis · product strategy and prioritisation · brand and UI/UX design · full-stack engineering · database security design · social-impact technology · honest iteration from concept to MVP.
