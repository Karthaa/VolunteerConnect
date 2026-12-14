# R&D notes and patentability review

Volunteer Connect · December 2026 · prepared for Sreehari S. Kartha

> **This is not legal advice.** It is a technical and research review to help you brief a registered Indian patent agent. Please speak to one before relying on any conclusion here.

## 1. What the original concept proposed

The provisional specification draft in `legacy/VolunteerConnect_Patent_Application.docx` (March 2026) describes five modules:

1. **IVS:** Aadhaar e-KYC, keystroke-dynamics biometrics and device fingerprinting, fused into an "Identity Certainty Index".
2. **ADME:** TF-IDF / Word2Vec skill vectors, XGBoost match scoring, and an online reinforcement-learning loop driven by coordinator ratings.
3. **AQAP:** 30-second AES-256-GCM QR tokens with HMAC, GPS geofence, device binding and Isolation Forest anomaly detection.
4. **BCS:** W3C Verifiable Credentials / ERC-721 tokens on Hyperledger Besu with skill-intensity multipliers.
5. **CTSE:** a composite trust score (0.35 identity + 0.30 history + 0.20 behaviour + 0.15 social) with 90-day decay.

It is a thoughtful, ambitious concept, and it was presented at a college Pitchathon.

## 2. Issues to resolve before any filing

### 2.1 Public disclosure has probably already happened

- The full draft, with all five claims, has been in a **public GitHub repository** (`Karthaa/VolunteerConnect`) since about **16 to 17 March 2026** (commit dates).
- The concept was also **presented at a college Pitchathon**.
- Under the Patents Act, 1970, prior public disclosure generally destroys novelty ("anticipation"). Section 31 protects only specific cases: display at a Government-notified exhibition, a paper read before a learned society, and certain unauthorised disclosures. Since the 2024 Rules, the grace period is claimed on **Form 31** within **12 months** of the disclosure. ([summary](https://asiaiplaw.com/section/ip-analysts/when-does-public-display-become-prior-art-anticipation-under-the-patents-act-1970), [Section 31 text](https://ipindia.gov.in/writereaddata/Portal/ev/sections/ps31.html))
- A GitHub upload is unlikely to fit those exceptions. Whether a college Pitchathon does is a question for a patent agent.
- **If anything is to be filed, it is urgent:** any 12-month window measured from mid-March 2026 would close around **mid-March 2027**.

**Action:** see a registered patent agent with the commit history and Pitchathon details. Consider making the repository private or removing the draft (it also contains your home address and family details), but note that removing it does not undo the earlier disclosure.

### 2.2 Section 3(k) and the CRI Guidelines 2025

Section 3(k) excludes mathematical methods, business methods, computer programmes *per se* and algorithms. The 2025 Guidelines for Computer Related Inventions ask for a concrete **technical effect** (for example faster processing or improved security), treat the business-method exclusion as absolute, and require AI/ML disclosures to be reproducible. ([AIPPI summary](https://www.aippi.org/news/decoding-cri-guidelines-2025/), [IPO guidelines PDF](https://www.ipindia.gov.in/writereaddata/images/pdf/CRI/1.%20GUIDELINES%20FOR%20EXAMINATION%20OF%20COMPUTER%20RELATED%20INVENTIONS%20(CRIs)-%202025.pdf))

| Module | Likely 3(k) concern |
|---|---|
| CTSE trust score | A weighted formula with decay: very likely a mathematical/business method |
| ADME matching | Standard ML components (TF-IDF, Word2Vec, XGBoost); "online RL" by rating feedback needs a reproducible technical effect |
| BCS credentials | Business process on standard blockchain tooling |
| AQAP attendance | Strongest technical character (security), but see prior art below |
| IVS identity | Technical, but see legal feasibility below |

### 2.3 Prior art that an examiner is likely to find

- **Time-based one-time codes:** RFC 6238 (TOTP, 2011) and RFC 4226 (HOTP, 2005) define codes derived from a secret and the current time window. Rotating QR attendance is widely used in education apps.
- **Geofenced attendance and device binding:** common in workforce attendance products.
- **Verifiable credentials:** W3C Verifiable Credentials Data Model (2019 onwards) and Blockcerts (MIT Media Lab, 2016).
- **Isolation Forest:** published by Liu, Ting and Zhou, 2008.
- **Behavioural biometrics (keystroke dynamics):** decades of literature and commercial products.

The draft's own prior-art section cites EP543792 (bale wrapping), which an examiner would treat as irrelevant. A proper search is needed.

### 2.4 Legal and ethical feasibility

- **Aadhaar authentication** by a private entity requires approval: the entity applies through a central or state ministry, UIDAI examines, and MeitY approves. ([TechCrunch, Feb 2025](https://techcrunch.com/2025/02/02/india-expands-aadhaar-authentication-for-businesses-raising-privacy-concerns/), [UIDAI requesting entities](https://uidai.gov.in/ecosystem/authentication-ecosystem/authentication-requesting-agency.html)) Not realistic for an early-stage volunteering app.
- **DPDP Rules 2025** (notified 14 Nov 2025) phase in core duties over 18 months, including consent notices and **verifiable parental consent for under-18s**. ([India Briefing](https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html)) Continuous keystroke biometrics would be hard to justify as necessary and proportionate for volunteering.
- **Accessibility:** keystroke-rhythm checks can disadvantage people with motor impairments or shared devices.

### 2.5 Unsupported figures

The draft states figures such as "87% of Indian NGOs use paper-based attendance", "34% of participation claims are self-reported", "92% of certificates are PDF/paper", "4.2 hours wasted per event", "35% better retention in controlled testing" and refers to a "Kerala beta deployment". No source or test record was found for these. They are **not** used on the website or in these documents, and should be removed from any filing unless evidence is produced.

## 3. What the MVP built instead, and why

| Concept module | MVP implementation | Why |
|---|---|---|
| IVS | Email account, 18+ self-declaration, **organisation review** by admin; no ID numbers stored | Trust where it matters most (who is publishing), at minimal privacy risk |
| ADME | **Transparent rule-based matching** with stated reasons (`src/lib/match.ts`, unit-tested) | No outcome data yet to learn from; explainability builds trust |
| AQAP | **HMAC-SHA256 rotating 6-digit code** per session and minute; secret in a table no client can read; only **accepted** volunteers can check in; host confirmation required | Stops forwarded screenshots and walk-ins without GPS or device fingerprinting |
| BCS | **Database-backed certificate code + public verification page**, revocation shown | Same verifiability for the user at zero cost; signed credentials remain an option |
| CTSE | **No numeric trust score.** Specific, explainable badges (verified organisation, verified record) | A single score is opaque and easy to dispute; badges map to real checks |

## 4. Where genuine R&D could create defensible value

If the pilot produces data, these are directions with stronger technical character than the original claims. They are research questions, not claims of novelty.

1. **Offline-capable attendance attestation.** Volunteers in low-connectivity areas check in offline; the device stores a signed attestation (session code + timestamp + device key) and syncs later; the server validates against the session window. Technical problem: reliable attendance without connectivity.
2. **Host-confirmation protocol with portable, selectively disclosed credentials.** Issue W3C Verifiable Credentials signed by the host organisation's key, so a volunteer can prove hours to a college without revealing other records. Technical problem: privacy-preserving verification without a central lookup.
3. **Fraud signals from aggregate check-in patterns** (for example many check-ins from one network within seconds), used only to flag for human review, never to auto-reject.
4. **Measured matching improvements.** Once there are acceptances and verified attendance, compare rule-based against learned ranking in an A/B test, and only then decide if a model is worth it.

## 5. Other intellectual property

- **Copyright:** the source code and written content are protected automatically.
- **Trademark:** "Volunteer Connect" is a descriptive phrase already used by others for volunteering products (for example a "Volunteer Connect" app module in ACS MinistryPlatform, and a "Volunteer Connect" feature by Volunteer Florida). ([ACS help](https://help.acst.com/en/ministryplatform/help-topics/life-apps/volunteer-connect), [Volunteer Florida](https://www.volunteerflorida.org/blog/volunteer-connect-features/)) Registering the bare words may be difficult. Run a search on the IP India trade marks registry and consider registering a **logo mark**.
- **Open source vs. closed:** if patent protection is unlikely, an open, well-documented codebase is itself a strong portfolio asset.

## 6. Recommended next steps

1. Book a consultation with a registered patent agent before mid-March 2027. Bring the commit history and Pitchathon details.
2. Decide whether the repository stays public, and remove personal details from public files.
3. Run the pilot (see `02-product-strategy.md`) to generate the evidence any future technical claim would need.
