import type { Metadata } from "next";
import Link from "next/link";
import { platformStats } from "@/lib/data/public";
import { Notice, PageIntro, Stat } from "@/components/ui";
import { formatHours } from "@/lib/format";

export const metadata: Metadata = { title: "Impact and community", description: "Live, verified participation numbers from Volunteer Connect.", alternates: { canonical: "/impact" } };
export const dynamic = "force-dynamic";

export default async function ImpactPage() {
  const s = await platformStats().catch(() => null);
  return (
    <>
      <PageIntro eyebrow="Impact and community" title="Numbers we can stand behind">
        Everything on this page is counted live from the platform. Hours count only after the organisation that hosted the volunteer has confirmed them. Sample data is excluded.
      </PageIntro>
      <div className="container-page py-12">
        {!s || s.demo ? (
          <Notice tone="warn">This is a demonstration build with no live database connected, so there are no real figures to show. Once the platform is live, this page fills in automatically.</Notice>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Verified organisations" value={s.verified_organisations} />
              <Stat label="Open opportunities" value={s.published_opportunities} />
              <Stat label="Verified participation records" value={s.verified_records} />
              <Stat label="Verified volunteer hours" value={formatHours(s.verified_hours).replace(/ hours?$/, "")} hint="Confirmed by host organisations" />
            </div>
            {s.verified_records === 0 && <p className="mt-6 text-sm text-muted">We are just getting started. The first verified hours will appear here after our first partner sessions.</p>}
          </>
        )}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section className="card p-8">
            <h2 className="display text-2xl text-ink">How we count</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
              <li>An organisation counts once an administrator has verified it.</li>
              <li>A participation record counts only when its status is verified, which requires the host organisation to confirm the hours.</li>
              <li>Check-ins awaiting confirmation, rejected records and sample data are left out.</li>
              <li>We do not estimate “people reached” or convert hours into money.</li>
            </ul>
          </section>
          <section className="card p-8">
            <h2 className="display text-2xl text-ink">Community</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">We are looking for first partner organisations, campus volunteering cells and people who want to help shape the product. Stories from real volunteers and organisations will be published here, with their permission, once they exist.</p>
            <Link href="/contact" className="btn-primary mt-6">Get involved</Link>
          </section>
        </div>
      </div>
    </>
  );
}
