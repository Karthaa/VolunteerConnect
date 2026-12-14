import Link from "next/link";
import { CATEGORIES, INDIAN_STATES } from "@/lib/constants";
import { featuredOpportunities } from "@/lib/data/public";
import { isDemoMode, FOUNDER } from "@/lib/config";
import { FACTS } from "@/content/research";
import { OpportunityCard } from "@/components/OpportunityCard";
import { DemoBadge, EmptyState } from "@/components/ui";
import { IconArrow, IconAward, IconBuilding, IconCheck, IconFlag, IconQr, IconSearch, IconShield, IconUsers, IconHeart } from "@/components/icons";
import { HeroPreview } from "@/components/HeroPreview";

export const revalidate = 300;

export default async function HomePage() {
  const featured = await featuredOpportunities(6).catch(() => []);
  const demo = isDemoMode();

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_0%,var(--color-peacock-50),transparent_70%),radial-gradient(40%_40%_at_95%_20%,var(--color-marigold-50),transparent_70%)]" />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="animate-rise">
            <p className="eyebrow">An early-stage initiative · Built for all of India</p>
            <h1 className="display mt-4 text-[2.6rem] leading-[1.04] text-ink sm:text-6xl">
              Give your time where it <em className="not-italic text-peacock-700">counts</em>, and keep proof that it did.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Volunteer Connect brings opportunities from checked organisations into one place. Find a role that fits your skills and your week, apply in minutes, and build a record of verified hours that anyone can confirm.
            </p>
            <form action="/opportunities" className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl border border-line bg-surface p-2 shadow-[var(--shadow-card)] sm:flex-row" role="search">
              <label className="flex flex-1 items-center gap-2 px-3">
                <IconSearch className="h-5 w-5 text-muted" />
                <span className="sr-only">What would you like to do?</span>
                <input name="q" className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted" placeholder="Teaching, clean-ups, digital literacy…" />
              </label>
              <label className="sm:w-44">
                <span className="sr-only">State</span>
                <select name="state" className="w-full rounded-xl bg-sand px-3 py-2.5 text-sm text-ink outline-none">
                  <option value="">All of India</option>
                  {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <button className="btn-primary rounded-xl">Search</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              <span className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-verified" /> Free for volunteers, always</span>
              <span className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-verified" /> Organisations reviewed before they publish</span>
            </div>
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* 2. Two entry points */}
      <section className="container-page -mt-px grid gap-5 py-14 md:grid-cols-2">
        <EntryCard
          icon={<IconHeart className="h-6 w-6" />}
          eyebrow="For volunteers"
          title="Find something worth your Saturday"
          body="Filter by cause, city and time. See exactly what a role involves before you apply, and track every application in one place."
          href="/signup?as=volunteer"
          cta="Create a volunteer profile"
          secondary={{ href: "/opportunities", label: "Browse first" }}
        />
        <EntryCard
          icon={<IconBuilding className="h-6 w-6" />}
          eyebrow="For organisations"
          title="Reach volunteers who show up"
          body="Publish clear roles, shortlist and accept applicants, run check-in with a rotating code, and confirm hours in a few taps."
          href="/signup?as=organisation"
          cta="Register your organisation"
          secondary={{ href: "/for-organisations", label: "How it helps" }}
          tone="ink"
        />
      </section>

      {/* 3. Categories */}
      <section className="container-page py-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Causes</p>
            <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">Start with what you care about</h2>
          </div>
          <Link href="/opportunities" className="link hidden text-sm sm:inline">All opportunities</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`/opportunities?category=${c.id}`} className="group flex h-full items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-4 py-4 text-sm font-medium text-ink transition hover:border-peacock-600 hover:bg-peacock-50">
                {c.label}
                <IconArrow className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-peacock-700" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Featured opportunities */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Open now</p>
            <h2 className="display mt-2 flex flex-wrap items-center gap-3 text-3xl text-ink sm:text-4xl">
              Opportunities {demo && <DemoBadge />}
            </h2>
            {demo && <p className="mt-2 max-w-xl text-sm text-muted">These listings are fictional examples so you can see how the platform works. Real listings appear once organisations are verified.</p>}
          </div>
          <Link href="/opportunities" className="btn-secondary btn-sm">See all <IconArrow className="h-4 w-4" /></Link>
        </div>
        {featured.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((o) => <OpportunityCard key={o.id} o={o} />)}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState title="We are onboarding our first organisations" action={<Link href="/signup?as=organisation" className="btn-primary">List your organisation</Link>}>
              Volunteer Connect is new. Verified opportunities will appear here as organisations complete review. Nothing is shown until it is real.
            </EmptyState>
          </div>
        )}
      </section>

      {/* 5. How it works */}
      <section className="border-y border-line bg-surface">
        <div className="container-page py-20">
          <p className="eyebrow">How it works</p>
          <h2 className="display mt-2 max-w-2xl text-3xl text-ink sm:text-4xl">From “I want to help” to a verified record, in four steps</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              { n: "01", t: "Discover", d: "Search by cause, location, remote or in person. Every listing comes from an organisation our team has reviewed." },
              { n: "02", t: "Apply", d: "Tell the organisation why you are interested. They shortlist and accept, and you are notified at each step." },
              { n: "03", t: "Show up and check in", d: "On the day, scan the organiser’s QR code. The code changes every minute, so a forwarded photo stops working." },
              { n: "04", t: "Get verified", d: "The organisation confirms your hours. Only then does the record count, with a certificate anyone can check online." },
            ].map((s) => (
              <li key={s.n} className="relative">
                <span className="display text-5xl text-peacock-200">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="link mt-10 inline-block text-sm">Read the full walkthrough</Link>
        </div>
      </section>

      {/* 6. The problem, with sources */}
      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Why this matters</p>
            <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">Indians already volunteer. The organised part is what is hard to find.</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Research suggests a lot of volunteering in India happens informally, between neighbours and within communities. Nonprofits, meanwhile, report that people simply do not know where to help, and many have no one dedicated to managing volunteers. Volunteer Connect is aimed at that gap: making organised opportunities visible, and making the work easy to coordinate and credit.
            </p>
            <p className="mt-4 text-xs text-muted">Figures are quoted from the linked sources with their caveats. Volunteer Connect has not collected its own national data.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FACTS.map((f) => (
              <figure key={f.claim} className="card flex flex-col p-6">
                <p className="display text-4xl text-peacock-700">{f.figure}</p>
                <blockquote className="mt-2 text-sm leading-relaxed text-ink-soft">{f.claim}</blockquote>
                {f.caveat && <p className="mt-2 text-xs text-muted">{f.caveat}</p>}
                <figcaption className="mt-auto pt-4 text-xs">
                  <a href={f.href} className="link" target="_blank" rel="noreferrer">{f.source}</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7 & 8. Benefits */}
      <section className="container-page grid gap-6 pb-20 lg:grid-cols-2">
        <BenefitList
          eyebrow="What volunteers get"
          items={[
            ["Clear listings", "What you will do, when, where, how long, and what to bring, before you commit."],
            ["Recommendations you can read", "Suggestions based on your causes, skills and city, with the reason shown for each one."],
            ["One place for everything", "Applications, saved roles, upcoming sessions and notifications on a single dashboard."],
            ["A record that holds up", "Hours confirmed by the organisation, with a certificate link a college or employer can check."],
          ]}
        />
        <BenefitList
          eyebrow="What organisations get"
          tone="sand"
          items={[
            ["Less admin per event", "Applications, shortlists and acceptances in one queue instead of forms and spreadsheets."],
            ["Attendance without paper", "A rotating check-in code on any phone or laptop. Manual entry is there when someone has no phone."],
            ["Credibility", "A verified badge after review, so volunteers can trust your listing."],
            ["Your own impact view", "Verified hours and participation by opportunity, from records you confirmed yourself."],
          ]}
        />
      </section>

      {/* 9. Trust */}
      <section className="bg-ink text-white">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold-400">Trust and verification</p>
            <h2 className="display mt-2 text-3xl sm:text-4xl">“Verified” has to mean something.</h2>
            <p className="mt-5 leading-relaxed text-white/70">
              We do not mark anything verified automatically. Each badge on Volunteer Connect is backed by a specific check, and the rules are enforced in the database, not just hidden in the interface.
            </p>
            <Link href="/trust" className="btn mt-8 bg-white text-ink hover:bg-white/90">How verification works</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              [IconShield, "Organisation review", "An administrator checks each organisation before it can publish. Changing its name sends it back for review."],
              [IconQr, "Rotating check-in codes", "Six-digit codes tied to a time window. Only volunteers the organisation accepted can check in."],
              [IconAward, "Organisation-confirmed hours", "A check-in alone is not verified. The organisation confirms the hours, and only then is a certificate issued."],
              [IconFlag, "Reporting and review", "Anyone signed in can report a listing that asks for fees, looks unsafe or misleading. Admins review each report."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof IconShield;
              return (
                <li key={t as string} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <I className="h-6 w-6 text-marigold-400" />
                  <h3 className="mt-3 font-semibold">{t as string}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{d as string}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 10 & 11. Community, mission and vision */}
      <section className="container-page grid gap-6 py-20 lg:grid-cols-2">
        <div className="card p-8">
          <p className="eyebrow">Community and impact</p>
          <h2 className="display mt-2 text-3xl text-ink">We will only count what was verified.</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Our impact page shows live numbers straight from the platform: verified organisations, open opportunities and hours confirmed by organisations. No estimates, no rounding up. While we are getting started those numbers are small, and that is fine.
          </p>
          <Link href="/impact" className="link mt-6 inline-block text-sm">See the impact page</Link>
        </div>
        <div className="card bg-peacock-900 p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold-400">Mission and vision</p>
          <p className="display mt-3 text-2xl leading-snug">
            “Meaningful change becomes possible when people who want to help can find the communities and organisations that need them.”
          </p>
          <p className="mt-4 text-sm text-white/70">{FOUNDER}, founder</p>
          <p className="mt-6 text-sm leading-relaxed text-white/75">
            Our long-term aim is a trusted volunteering network across India. Today we are an early-stage team building the first version and looking for our first partner organisations.
          </p>
          <Link href="/mission" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-marigold-400 hover:text-marigold-100">Mission, vision and roadmap <IconArrow className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* 12. CTA */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-peacock-600 px-8 py-14 text-white sm:px-14">
          <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/10" />
          <div aria-hidden className="absolute -bottom-20 right-24 h-48 w-48 rounded-full border-[22px] border-marigold-400/40" />
          <h2 className="display relative max-w-2xl text-3xl sm:text-4xl">Be among the first volunteers and organisations on Volunteer Connect.</h2>
          <p className="relative mt-4 max-w-xl text-white/80">Joining is free. Organisations go through a short review before publishing.</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link href="/signup?as=volunteer" className="btn bg-white text-peacock-700 hover:bg-white/90">I want to volunteer</Link>
            <Link href="/signup?as=organisation" className="btn border border-white/40 text-white hover:bg-white/10">We need volunteers</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function EntryCard({ icon, eyebrow, title, body, href, cta, secondary, tone }: {
  icon: React.ReactNode; eyebrow: string; title: string; body: string; href: string; cta: string;
  secondary: { href: string; label: string }; tone?: "ink";
}) {
  const ink = tone === "ink";
  return (
    <div className={`rounded-[var(--radius-card)] p-8 ${ink ? "bg-ink text-white" : "card"}`}>
      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${ink ? "bg-white/10 text-marigold-400" : "bg-peacock-50 text-peacock-700"}`}>{icon}</span>
      <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.14em] ${ink ? "text-marigold-400" : "text-peacock-700"}`}>{eyebrow}</p>
      <h2 className="display mt-2 text-2xl sm:text-3xl">{title}</h2>
      <p className={`mt-3 leading-relaxed ${ink ? "text-white/70" : "text-muted"}`}>{body}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href={href} className={ink ? "btn-accent" : "btn-primary"}>{cta}</Link>
        <Link href={secondary.href} className={`text-sm font-semibold underline-offset-4 hover:underline ${ink ? "text-white/80" : "text-ink-soft"}`}>{secondary.label}</Link>
      </div>
    </div>
  );
}

function BenefitList({ eyebrow, items, tone }: { eyebrow: string; items: [string, string][]; tone?: "sand" }) {
  return (
    <div className={`rounded-[var(--radius-card)] border border-line p-8 ${tone === "sand" ? "bg-sand" : "bg-surface"}`}>
      <p className="eyebrow">{eyebrow}</p>
      <ul className="mt-6 space-y-5">
        {items.map(([t, d]) => (
          <li key={t} className="flex gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-peacock-600 text-white"><IconCheck className="h-3.5 w-3.5" /></span>
            <div>
              <p className="font-semibold text-ink">{t}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
