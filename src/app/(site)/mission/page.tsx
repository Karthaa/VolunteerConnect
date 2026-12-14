import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { IconCheck } from "@/components/icons";

export const metadata: Metadata = { title: "Mission and vision", description: "Volunteer Connect's mission, vision, principles and roadmap.", alternates: { canonical: "/mission" } };

const PRINCIPLES = [
  ["Free for volunteers", "Giving time should never cost money. We will not charge individual volunteers."],
  ["Verified means verified", "We do not label anything verified without a specific check behind it."],
  ["Count only what happened", "Impact numbers come from confirmed records, never estimates."],
  ["Private by default", "Volunteer profiles are shared only with organisations a volunteer applies to."],
  ["Built for India", "Indian states and cities, low-bandwidth pages, and room for regional languages."],
];

const ROADMAP = [
  { stage: "Now", status: "Built", items: ["Public discovery with search and filters", "Volunteer and organisation accounts", "Organisation review and listing moderation", "Applications with shortlist, accept and decline", "Rotating-code QR check-in and manual attendance", "Organisation-confirmed hours and public certificate check", "Reports, notifications and an admin audit log"] },
  { stage: "Next", status: "Planned", items: ["First partner organisations in Kerala, then other states", "Email notifications", "Post-session feedback from volunteers", "Document upload for organisation review", "Downloadable participation reports for organisations"] },
  { stage: "Later", status: "Exploring", items: ["Regional language interfaces", "Recurring events and team rosters", "Institution dashboards for colleges (for example NSS units)", "Ranking that learns from real outcomes, once there is enough data", "Portable, cryptographically signed credentials"] },
];

export default function MissionPage() {
  return (
    <>
      <PageIntro eyebrow="Mission and vision" title="Make volunteering accessible, organised, transparent and meaningful">
        Our mission is to connect people who want to contribute with the organisations and initiatives that need them, and to make that contribution easy to organise and credit.
      </PageIntro>
      <div className="container-page py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <p className="eyebrow">Vision</p>
            <p className="display mt-3 text-2xl leading-snug text-ink">A trusted volunteering network across India, where finding a meaningful way to help takes minutes and every hour given is recognised.</p>
          </div>
          <div className="card p-8">
            <p className="eyebrow">Principles</p>
            <ul className="mt-4 space-y-3">
              {PRINCIPLES.map(([t, d]) => (
                <li key={t} className="flex gap-3"><IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-verified" /><p className="text-sm text-ink-soft"><strong className="text-ink">{t}.</strong> {d}</p></li>
              ))}
            </ul>
          </div>
        </div>
        <h2 className="display mt-16 text-3xl text-ink">Roadmap</h2>
        <p className="mt-2 max-w-2xl text-muted">What exists today, and what is planned. Planned items are intentions, not promises with dates.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ROADMAP.map((r) => (
            <section key={r.stage} className="card p-6">
              <div className="flex items-center justify-between"><h3 className="display text-xl text-ink">{r.stage}</h3><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.status === "Built" ? "bg-verified-50 text-verified" : "bg-sand text-ink-soft"}`}>{r.status}</span></div>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">{r.items.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-peacock-500" />{i}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
