import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDER } from "@/lib/config";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Case study: building Volunteer Connect",
  description: `How ${FOUNDER} took Volunteer Connect from a student concept to a working platform: research, product decisions, architecture and what is next.`,
  alternates: { canonical: "/case-study" },
};

const REPO = "https://github.com/Karthaa/VolunteerConnect";

export default function CaseStudy() {
  return (
    <>
      <PageIntro eyebrow="Founder-led case study" title="Building Volunteer Connect">
        A product, research and engineering case study by {FOUNDER}. It covers what was built, why, and what is still planned.
      </PageIntro>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_280px]">
        <Prose>
          <h2>The problem</h2>
          <p>People who want to volunteer struggle to find organised opportunities that fit their time and skills. Organisations struggle to find reliable volunteers and coordinate them, and most volunteering leaves no credible record behind. Published research supports parts of this: a 2025 UN Volunteers survey found much volunteering in India is informal, and a GivingTuesday India survey of nonprofits found about a quarter had no dedicated volunteer management team, with lack of awareness of opportunities a leading barrier.</p>
          <h2>Origin</h2>
          <p>The idea started as a student concept in Kerala. The first write-up proposed five advanced modules: Aadhaar-based identity checks with behavioural biometrics, machine-learned matching, anti-spoofing QR attendance, blockchain-anchored certificates and a composite trust score. {FOUNDER} presented the concept at a college Pitchathon.</p>
          <h2>Key product decisions</h2>
          <ul>
            <li><strong>Start with trust primitives, not AI.</strong> Machine-learned matching needs outcome data that does not exist yet. The MVP uses transparent, rule-based recommendations that show their reasons.</li>
            <li><strong>No Aadhaar or biometrics.</strong> Aadhaar authentication by private entities needs government approval, and the DPDP Act raises the bar for sensitive data. Organisation review plus organisation-confirmed attendance gives most of the trust benefit with much less risk.</li>
            <li><strong>Rotating check-in codes instead of a blockchain.</strong> A time-based code (like an authenticator app) stops forwarded screenshots. A database record plus a public verification page gives a checkable certificate without the cost of a chain.</li>
            <li><strong>18+ only for now.</strong> Children’s data needs verifiable parental consent under the DPDP Rules, so it is deferred rather than handled badly.</li>
            <li><strong>Honest by design.</strong> No invented testimonials or statistics. The impact page reads live, verified counts only, and sample data is labelled everywhere.</li>
          </ul>
          <h2>Architecture</h2>
          <ul>
            <li>Next.js (App Router) with TypeScript and Tailwind CSS, deployed to Cloudflare Workers through OpenNext.</li>
            <li>Supabase for PostgreSQL, authentication and storage.</li>
            <li>Row level security on every table. State changes such as verification, moderation, acceptance and hour confirmation are enforced by database triggers, so a modified client cannot bypass them.</li>
            <li>Check-in codes are HMAC-SHA256 of a per-session secret and the current minute. The secret lives in a table no client can read.</li>
            <li>An automated test suite runs the schema on PostgreSQL and checks the permission rules end to end.</li>
          </ul>
          <h2>Status</h2>
          <p>Built: public site, discovery and search, accounts, volunteer and organisation dashboards, admin review tools, QR check-in, verification and certificates. Not yet done: real partner organisations, email notifications, document upload for reviews, regional languages. The full list is in the repository’s outstanding tasks file.</p>
          <h2>What is next</h2>
          <p>Onboard a small number of partner organisations, run real sessions, measure whether verified records are valued by volunteers and institutions, and use that evidence to decide which of the original advanced ideas are worth building.</p>
        </Prose>
        <aside className="space-y-4 text-sm">
          <div className="card p-6">
            <p className="font-semibold text-ink">Project documents</p>
            <ul className="mt-3 space-y-2">
              <li><a className="link" href={`${REPO}/blob/main/docs/research/01-market-and-competitors.md`}>Market and competitor research</a></li>
              <li><a className="link" href={`${REPO}/blob/main/docs/research/03-rnd-and-patentability.md`}>R&amp;D and patentability notes</a></li>
              <li><a className="link" href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}>Architecture</a></li>
              <li><a className="link" href={`${REPO}/blob/main/docs/CASE_STUDY.md`}>Full case study</a></li>
              <li><a className="link" href={REPO}>Source code</a></li>
            </ul>
          </div>
          <Link href="/demo" className="btn-primary w-full">Explore the dashboards</Link>
        </aside>
      </div>
    </>
  );
}
