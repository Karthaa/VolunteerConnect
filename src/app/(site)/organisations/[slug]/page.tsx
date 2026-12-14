import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrganisation } from "@/lib/data/public";
import { getViewer } from "@/lib/viewer";
import { categoryLabel, orgTypeLabel } from "@/lib/constants";
import { formatDate, placeLabel } from "@/lib/format";
import { OpportunityCard } from "@/components/OpportunityCard";
import { DemoBadge, EmptyState, VerifiedBadge } from "@/components/ui";
import { ReportForm } from "@/components/ReportForm";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const r = await getOrganisation((await params).slug);
  if (!r) return { title: "Organisation not found" };
  return { title: r.org.name, description: r.org.tagline ?? undefined, alternates: { canonical: `/organisations/${r.org.slug}` }, robots: r.org.is_demo ? { index: false } : undefined };
}

export default async function OrganisationPage({ params }: { params: Params }) {
  const r = await getOrganisation((await params).slug);
  if (!r) notFound();
  const { org, opportunities } = r;
  const viewer = await getViewer();
  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-page flex flex-col gap-6 py-12 sm:flex-row sm:items-center">
          <span aria-hidden className="display flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-sand text-4xl text-peacock-700">{org.name.charAt(0)}</span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {org.verification_status === "verified" && <VerifiedBadge />}
              {org.is_demo && <DemoBadge />}
            </div>
            <h1 className="display mt-2 text-4xl text-ink">{org.name}</h1>
            <p className="mt-1 text-muted">{orgTypeLabel(org.type)} · {placeLabel(org.city, org.state)}</p>
          </div>
        </div>
      </header>
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          {org.tagline && <p className="text-xl leading-relaxed text-ink">{org.tagline}</p>}
          {org.description && <div className="mt-5 space-y-4 leading-relaxed text-ink-soft">{org.description.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}</div>}
          <h2 className="display mt-12 text-2xl text-ink">Open opportunities</h2>
          {opportunities.length ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">{opportunities.map((o) => <OpportunityCard key={o.id} o={o} />)}</div>
          ) : (
            <div className="mt-5"><EmptyState title="No open opportunities right now">Check back soon, or save the organisation’s page.</EmptyState></div>
          )}
        </div>
        <aside className="space-y-4">
          <div className="card p-6 text-sm">
            <dl className="space-y-3">
              {org.causes.length > 0 && <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Causes</dt><dd className="mt-1 flex flex-wrap gap-1.5">{org.causes.map((c) => <span key={c} className="chip">{categoryLabel(c)}</span>)}</dd></div>}
              {org.founded_year && <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Founded</dt><dd className="mt-1">{org.founded_year}</dd></div>}
              {org.verified_at && <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Verified on Volunteer Connect</dt><dd className="mt-1">{formatDate(org.verified_at)}</dd></div>}
              {org.website && <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Website</dt><dd className="mt-1"><a href={org.website} className="link break-all" rel="noopener noreferrer nofollow" target="_blank">{org.website.replace(/^https?:\/\//, "")}</a></dd></div>}
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted">Verification means our team reviewed this organisation’s details. <Link href="/trust" className="link">What we check</Link></p>
          </div>
          <ReportForm targetType="organisation" targetId={org.id} signedIn={!!viewer} />
        </aside>
      </div>
    </>
  );
}
