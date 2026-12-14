import Link from "next/link";
import { CATEGORIES, INDIAN_STATES } from "@/lib/constants";
import { FeaturedOpportunities } from "@/components/FeaturedOpportunities";
import { isDemoMode, FOUNDER, FOUNDER_LINKS } from "@/lib/config";
import { FACTS } from "@/content/research";
import { IconArrow, IconAward, IconBuilding, IconCheck, IconFlag, IconQr, IconSearch, IconShield, IconHeart } from "@/components/icons";
import { HeroMatcher } from "@/components/home/HeroMatcher";
import { CheckinJourney } from "@/components/home/CheckinJourney";
import { ProgrammeGrid } from "@/components/ProgrammeCard";

export default function HomePage() {
  const demo = isDemoMode();

  return (
    <>
      {/* Hero: the brand field, with the working matcher as its picture */}
      <section className="on-brand relative overflow-hidden bg-brand-600 text-white">
        <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -left-40 bottom-[-35%] h-[120%] w-auto opacity-[0.12]">
          <path d="M60 210 L160 310 L330 90" fill="none" stroke="#fff" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="362" cy="52" r="34" fill="#fff" />
        </svg>
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div className="min-w-0 animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-brand-100">
              <span className="h-2 w-2 rounded-full bg-coral-400" /> Early-stage · built in Kerala, for India
            </p>
            <h1 className="display mt-6 text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              Give your time where it counts. Keep proof that it did.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Find volunteering roles from reviewed organisations, check in with a code that can&rsquo;t be forwarded, and build a record of hours your host has confirmed.
            </p>
            <form action="/opportunities" role="search" className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 text-ink shadow-[0_20px_50px_-20px_rgb(11_14_31/0.5)] sm:flex-row">
              <label className="flex flex-1 items-center gap-2 px-3">
                <IconSearch className="h-5 w-5 text-muted" />
                <span className="sr-only">What would you like to do?</span>
                <input id="hero-q" name="q" className="w-full bg-transparent py-3 text-base outline-none placeholder:text-muted" placeholder="Teaching, clean-ups, first aid…" />
              </label>
              <label className="sm:w-44">
                <span className="sr-only">State</span>
                <select id="hero-state" name="state" className="w-full rounded-xl bg-sand px-3 py-3 text-sm text-ink outline-none">
                  <option value="">All of India</option>
                  {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <button className="btn rounded-xl bg-ink px-6 py-3 text-white hover:bg-ink-soft">Search</button>
            </form>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-coral-300" /> Free for volunteers</li>
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-coral-300" /> Every organisation reviewed</li>
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-coral-300" /> Certificates anyone can check</li>
            </ul>
          </div>
          <div className="min-w-0 animate-rise [animation-delay:120ms]">
            <HeroMatcher />
          </div>
        </div>
      </section>

      {/* Causes */}
      <section className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display max-w-xl text-3xl sm:text-[2.5rem] sm:leading-[1.08]">Start with what you care about</h2>
          <Link href="/opportunities" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all">All opportunities <IconArrow className="h-4 w-4" /></Link>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`/opportunities?category=${c.id}`} className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2.5 text-[15px] font-medium text-ink transition hover:border-brand-600 hover:bg-brand-600 hover:text-white">
                {c.label}
                <IconArrow className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Real places to start */}
      <section className="container-page pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Volunteer this week</p>
            <h2 className="display mt-3 text-3xl sm:text-[2.5rem] sm:leading-[1.08]">Established programmes you can join today</h2>
          </div>
          <Link href="/opportunities" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Explore all <IconArrow className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8"><ProgrammeGrid limit={6} /></div>
        {!demo && <FeaturedOpportunities initial={[]} hideEmpty title="New on Volunteer Connect" />}
      </section>

      {/* The check-in, as something to try */}
      <section className="bg-sand">
        <div className="container-page py-20 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow">Attendance that holds up</p>
              <h2 className="display mt-3 text-3xl sm:text-[2.5rem] sm:leading-[1.08]">A forwarded photo of the QR code stops working in seconds.</h2>
            </div>
            <div>
              <p className="leading-relaxed text-muted">
                Each event shows a code that changes on a timer, and only volunteers the organisation accepted can use it. Checking in is step one. Hours count only after the host confirms them, and then a certificate is issued with a code anyone can look up. Try all three steps here.
              </p>
              <Link href="/how-it-works" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">The full walkthrough <IconArrow className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="mt-10">
            <CheckinJourney demo={demo} />
          </div>
        </div>
      </section>

      {/* Two sides */}
      <section className="container-page grid gap-5 py-20 md:grid-cols-2">
        <Side
          icon={<IconHeart className="h-6 w-6" />}
          kicker="For volunteers"
          title="Something worth your Saturday"
          points={["Roles described plainly: what, when, where, what to bring", "Suggestions that tell you why they fit", "One dashboard for applications and upcoming sessions", "A record of confirmed hours you can share"]}
          href="/signup?as=volunteer" cta="Create a volunteer profile"
        />
        <Side
          dark
          icon={<IconBuilding className="h-6 w-6" />}
          kicker="For organisations"
          title="Volunteers who actually show up"
          points={["Publish a role in minutes, after one-time review", "Shortlist and accept from a single queue", "Run check-in from any phone or laptop", "Confirm hours in a few taps and see your impact"]}
          href="/signup?as=organisation" cta="Register your organisation"
          secondary={{ href: "/for-organisations", label: "How it helps" }}
        />
      </section>

      {/* Why: sourced figures */}
      <section className="border-y border-line">
        <div className="container-page py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Why this exists</p>
              <h2 className="display mt-3 text-3xl sm:text-[2.5rem] sm:leading-[1.08]">People in India already volunteer. Organised roles are hard to find.</h2>
              <p className="mt-5 leading-relaxed text-muted">Most volunteering here happens informally. Nonprofits say people don&rsquo;t know where to help, and many have nobody managing volunteers. Volunteer Connect is aimed at that gap.</p>
              <p className="mt-4 text-xs text-muted">Quoted from the linked sources, with their caveats. We have not collected national data of our own.</p>
            </div>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.claim} className="flex flex-col bg-white p-6">
                  <dt className="font-display text-5xl font-extrabold tracking-tight text-brand-600">{f.figure}</dt>
                  <dd className="mt-3 text-sm leading-relaxed text-ink-soft">{f.claim}</dd>
                  {f.caveat && <dd className="mt-2 text-xs text-muted">{f.caveat}</dd>}
                  <dd className="mt-auto pt-4 text-xs"><a href={f.href} className="link" target="_blank" rel="noreferrer">{f.source}</a></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="container-page py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Trust and safety</p>
          <h2 className="display mt-3 text-3xl sm:text-[2.5rem] sm:leading-[1.08]">&ldquo;Verified&rdquo; only appears when a check really happened.</h2>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [IconShield, "Organisations are reviewed", "An admin checks each organisation before it can publish. Renaming it sends it back for review."],
            [IconQr, "Codes rotate", "Six digits tied to a short time window. Only accepted volunteers can check in."],
            [IconAward, "Hosts confirm hours", "A check-in alone is never verified. Certificates are issued only after confirmation."],
            [IconFlag, "Anyone can report", "Listings that ask for fees or look unsafe can be reported, and every report is reviewed."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof IconShield;
            return (
              <li key={t as string}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><I className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-semibold">{t as string}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{d as string}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-sm text-muted">These rules are enforced in the database itself, not only in the interface. <Link href="/trust" className="link">How verification works</Link></p>
      </section>

      {/* Founder */}
      <section className="container-page pb-20">
        <figure className="grid gap-8 rounded-3xl bg-brand-950 p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <blockquote className="display max-w-3xl text-2xl font-semibold leading-snug sm:text-[2rem]">
              &ldquo;Meaningful change becomes possible when people who want to help can find the communities and organisations that need them.&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 text-sm text-brand-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/founder.jpg" alt={`Portrait of ${FOUNDER}`} width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
              <span>
                <span className="font-semibold text-white">{FOUNDER}</span>, founder. First pitched at a college Pitchathon, now a working MVP looking for its first partner organisations.
                <span className="mt-2 flex gap-4">
                  <a href={FOUNDER_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">LinkedIn</a>
                  <a href={FOUNDER_LINKS.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">GitHub</a>
                </span>
              </span>
            </figcaption>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="btn bg-white text-brand-800 hover:bg-brand-50">The founder&rsquo;s story</Link>
            <Link href="/mission" className="btn border border-white/30 text-white hover:bg-white/10">Mission and roadmap</Link>
          </div>
        </figure>
      </section>

      {/* Call to action: the accent, used once at full width */}
      <section data-flush className="bg-coral-400 text-ink">
        <div className="container-page flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
          <h2 className="display max-w-2xl text-3xl font-extrabold sm:text-[2.5rem] sm:leading-[1.08]">Be one of the first volunteers or organisations here.</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/signup?as=volunteer" className="btn bg-ink px-6 py-3 text-white hover:bg-ink-soft">I want to volunteer</Link>
            <Link href="/signup?as=organisation" className="btn border-2 border-ink px-6 py-3 text-ink hover:bg-ink hover:text-white">We need volunteers</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Side({ icon, kicker, title, points, href, cta, secondary, dark }: {
  icon: React.ReactNode; kicker: string; title: string; points: string[]; href: string; cta: string;
  secondary?: { href: string; label: string }; dark?: boolean;
}) {
  return (
    <div className={`flex flex-col rounded-3xl p-8 sm:p-10 ${dark ? "bg-ink text-white" : "border border-line bg-white"}`}>
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${dark ? "bg-coral-400 text-ink" : "bg-brand-600 text-white"}`}>{icon}</span>
      <p className={`mt-6 text-sm font-semibold ${dark ? "text-coral-300" : "text-brand-700"}`}>{kicker}</p>
      <h2 className="display mt-2 text-3xl">{title}</h2>
      <ul className="mt-6 space-y-3">
        {points.map((p) => (
          <li key={p} className={`flex gap-3 text-[15px] ${dark ? "text-white/80" : "text-ink-soft"}`}>
            <IconCheck className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-coral-300" : "text-brand-600"}`} />{p}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
        <Link href={href} className={dark ? "btn-accent" : "btn-primary"}>{cta}</Link>
        {secondary && <Link href={secondary.href} className="text-sm font-semibold text-white/80 underline-offset-4 hover:underline">{secondary.label}</Link>}
      </div>
    </div>
  );
}
