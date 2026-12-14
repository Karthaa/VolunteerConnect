# Market and competitor research

Volunteer Connect · prepared December 2026 · founder: Sreehari S. Kartha

This document separates **researched facts** (with a source) from **hypotheses** (our reasoning, to be tested). Figures are quoted as their sources state them, including caveats. Nothing here describes Volunteer Connect's own traction, because there is none yet to report.

## 1. India's volunteering landscape

### Researched facts

| # | Fact | Source |
|---|------|--------|
| F1 | In a UNV-commissioned phone survey of 1,000 adults in India (27 Mar to 30 Apr 2025), 31.1% said they had volunteered in the previous 30 days. The report calls its figures indicative, not national statistics. | [UNV, Comparative Findings on Volunteerism, 2026](https://knowledge.unv.org/system/files/2026-07/V5%20Comparative%20Findings%20on%20Volunteerism.pdf) |
| F2 | In the same survey, 87.9% of reported volunteering in India was informal and 12.1% formal; 81.4% of Indian volunteers were their own primary organiser. | Same |
| F3 | 70% of surveyed Indian nonprofits engage volunteers; 93% say it is worthwhile. Roughly one in three do not engage volunteers. | [GivingTuesday India, Udarta: volunteer engagement](https://www.givingtuesday.org/india/udarta-eg/report/volunteering/) |
| F4 | 24% of surveyed nonprofits have no dedicated volunteer management team. Volunteers' time constraints and lack of awareness of opportunities are the main recruitment barriers. Funding for rewards and limited staff capacity are the main retention challenges. | Same |
| F5 | In that survey, practices associated with more volunteers include certificates of appreciation (up to 5.58×), long-term opportunities (3.4×), referral by existing volunteers (3.7×) and written volunteer policies (2.4×). These are associations, not proven causes. | Same |
| F6 | The National Service Scheme (NSS), launched in 1969, has about 40 lakh volunteers on its rolls. | [PIB, Ministry of Youth Affairs and Sports, 6 Oct 2025](https://pib.gov.in/PressReleasePage.aspx?PRID=2175363) |
| F7 | MY Bharat (Mera Yuva Bharat), an autonomous body under the Ministry of Youth Affairs and Sports for ages 15 to 29, launched 31 Oct 2023 and reported over 1.58 crore registrations by 9 Sep 2024. | [Wikipedia: Mera Yuva Bharat](https://en.wikipedia.org/wiki/Mera_Yuva_Bharat) (secondary source) |

### What this suggests (hypotheses)

- **H1. Demand to help exists; organised supply is hard to find.** F1, F2 and F4 together suggest many people help informally, and nonprofits see awareness as a barrier. A discovery layer for organised opportunities is plausible value.
- **H2. Coordination capacity is the bottleneck for small organisations.** A quarter have no volunteer manager (F4). Tools must be usable by one part-time coordinator on a phone.
- **H3. Recognition matters.** Certificates correlate strongly with volunteer numbers (F5). A *credible* certificate (one an employer or college can check) may be a differentiator, since most certificates are self-issued PDFs. This is an untested hypothesis.
- **H4. Students are the most reachable first audience.** Large student volunteering structures already exist (F6, F7), and students need documented participation for applications and placements.

## 2. Competitor and alternative landscape

| Player | Type | Who it serves | Strengths | Gaps relevant to us | Source |
|---|---|---|---|---|---|
| **MY Bharat** | Government platform | Youth 15 to 29 | Huge reach, government backing, events and programmes | Youth-only; government-programme focus; not a general NGO coordination tool | [Wikipedia](https://en.wikipedia.org/wiki/Mera_Yuva_Bharat) |
| **NSS** | Government scheme | College students via units | Deep campus presence, institutional structure | Runs inside institutions, not an open marketplace; records live with each unit | [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2175363) |
| **iVolunteer** | Social enterprise | Individuals, NGOs, corporates | Established programmes (skills-based volunteering, fellowships, city centres, Daan Utsav) | Programme-led rather than a self-serve coordination tool (inferred from site) | [ivolunteer.in](https://www.ivolunteer.in/) |
| **Goodera** | Corporate volunteering SaaS | Enterprises | Programme management, impact tracking, global catalogue | Sells to companies, not to small NGOs or individuals. Sold its India CSR vertical to Give in 2022 to focus on volunteering. | [Outlook](https://www.outlookindia.com/hub4business/tracing-the-rise-of-goodera-building-a-global-purpose-led-enterprise-from-india), [Inc42](https://inc42.com/buzz/goodera-secures-inr-80-cr-funding-sells-india-csr-vertical-to-donor-platform-give) |
| **Idealist (merged with VolunteerMatch, 2025)** | International nonprofit marketplace | US-centred volunteers, nonprofits, corporate partners | Largest open network; API and syndication into corporate platforms | Not India-focused; little attendance verification | [Idealist](https://www.idealist.org/en/about/volunteermatch-and-idealist-are-now-one-platform) |
| **WhatsApp groups, Google Forms, spreadsheets** | Informal tools | Every small NGO | Free, familiar, zero onboarding | No discovery, no records, no trust signals, data scattered | Observation (hypothesis) |
| **Instagram / LinkedIn posts** | Social media | NGOs recruiting volunteers | Reach | Unverified, ephemeral, no follow-through | Observation (hypothesis) |

**Positioning gap (hypothesis):** there is room for an *open, self-serve* platform where **any** checked organisation (not only government programmes or large corporates) can publish roles, and where participation is **verified by the host** rather than self-reported. The closest substitutes for small NGOs today are free general tools, so Volunteer Connect must be at least as easy as a Google Form.

## 3. SWOT

| Strengths | Weaknesses |
|---|---|
| Built end to end (product, data model, security) by the founder; low running cost | No users, partners or brand yet |
| Trust built into the data layer (organisation review, host-confirmed hours, public certificate check) | Two-sided marketplace cold start |
| Free for volunteers; simple enough for a single coordinator | Small team; verification review is manual and does not scale by itself |
| Honest positioning, no inflated claims | No regional-language interface yet |

| Opportunities | Threats |
|---|---|
| Colleges need documented student participation (NSS units, clubs, placement records) | Government platforms with free reach (MY Bharat) |
| CSR programmes need credible volunteering records | Established social enterprises with relationships |
| Small NGOs lack volunteer management capacity (F4) | Misuse: fake listings, fee-charging "volunteer" schemes |
| Regional, city-by-city launches are cheap to test | DPDP compliance obligations from 2027; children's data rules |

## 4. Target users (personas)

These are hypotheses built from the research above, not interviews. Validating them is the first experiment (see `02-product-strategy.md`).

1. **Anjali, 20, engineering student, Kochi.** Wants meaningful weekend activities and something credible for her CV. Pain: finds opportunities through friends' WhatsApp forwards; has no record of what she did last year.
2. **Rahul, 29, software engineer, Pune.** Wants remote or short skilled tasks. Pain: listings are vague about time; does not know which organisations are genuine.
3. **Meera, 45, coordinator at a small education NGO, Thrissur.** Runs weekend sessions with 10 to 30 volunteers. Pain: phone calls and spreadsheets; no-shows; volunteers ask for certificates she makes by hand.
4. **Prof. Thomas, NSS programme officer, college in Kerala.** Needs to place students with reliable partners and document hours. Pain: verifying what students actually did.
5. **Divya, CSR executive, mid-sized company, Bengaluru.** Organises employee volunteering days. Pain: finding vetted NGO partners and reporting participation credibly.

## 5. User acquisition hypotheses

- **City-first, supply-first.** Recruit 5 to 10 organisations in one city (Kochi/Ernakulam, close to the founder) before marketing to volunteers.
- **Campus channel.** Partner with college NSS units and clubs who already move student volunteers. The certificate check is the hook.
- **Organisation-led invites.** Each organisation brings its existing volunteers onto the platform to use check-in; those volunteers then discover other organisations.
- **Content:** a simple "Volunteer in Kochi this month" page, shareable on WhatsApp and Instagram.

## 6. Operational and verification challenges

- Manual organisation review does not scale; needs a checklist and, later, document upload.
- Reliable public registries vary (for example NGO Darpan for registered NGOs); many genuine community groups are unregistered, so review must allow alternatives (public page, references).
- Attendance verification depends on the host being honest; mitigated by auditability and reporting, not eliminated.
- Under-18 volunteers require verifiable parental consent under the DPDP Rules, so the MVP is 18+ only.

## 7. Sustainability and business models (all options; none exist yet)

| Model | Fit with mission | Notes |
|---|---|---|
| Free core for volunteers and small NGOs | Essential | Non-negotiable principle |
| Institutional subscription (colleges) | Good | Cohort dashboards, exports, NSS-style reporting |
| Premium tools for larger NGOs and CSR teams | Good | Multi-team management, branded certificates, API |
| Sponsored campaigns (e.g. a company sponsors a city clean-up week) | Acceptable with clear labelling | Must never look like an organic listing |
| Grants and social-impact funding | Good early | Does not depend on charging users |
| CSR funding | Careful | Under the Companies Act CSR rules, implementing agencies have registration requirements (CSR-1). We would need legal advice before positioning anything as CSR-eligible. |

**No fees for individual volunteers, ever.** No partnership, grant or revenue exists today.
