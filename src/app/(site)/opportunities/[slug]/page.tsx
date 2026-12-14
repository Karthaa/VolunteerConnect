import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOpportunity } from "@/lib/data/public";
import { getViewer } from "@/lib/viewer";
import { applicationFor, mySavedIds } from "@/lib/data/volunteer";
import { categoryLabel, modeLabel, APPLICATION_STATUS_LABEL } from "@/lib/constants";
import { formatDateTime, formatTime, placeLabel } from "@/lib/format";
import { CategoryTag } from "@/components/OpportunityCard";
import { DemoBadge, StatusPill, VerifiedBadge } from "@/components/ui";
import { IconCalendar, IconClock, IconPin, IconUsers } from "@/components/icons";
import { ApplyPanel } from "./ApplyPanel";
import { ReportForm } from "@/components/ReportForm";
import { SaveButton } from "@/components/SaveButton";
import { SITE_URL } from "@/lib/config";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const o = await getOpportunity((await params).slug);
  if (!o) return { title: "Opportunity not found" };
  return {
    title: o.title,
    description: o.summary,
    alternates: { canonical: `/opportunities/${o.slug}` },
    openGraph: { title: o.title, description: o.summary },
    robots: o.is_demo ? { index: false } : undefined,
  };
}

export default async function OpportunityPage({ params }: { params: Params }) {
  const { slug } = await params;
  const o = await getOpportunity(slug);
  if (!o) notFound();
  const viewer = await getViewer();
  const [application, savedIds] = await Promise.all([applicationFor(viewer, o.id), mySavedIds(viewer)]);
  const isPast = !!o.ends_at && new Date(o.ends_at) < new Date();
  const open = o.status === "published" && !isPast;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: o.title,
    description: o.summary,
    startDate: o.starts_at ?? undefined,
    endDate: o.ends_at ?? undefined,
    eventAttendanceMode: o.mode === "remote" ? "https://schema.org/OnlineEventAttendanceMode" : o.mode === "hybrid" ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: o.mode === "remote" ? { "@type": "VirtualLocation", url: `${SITE_URL}/opportunities/${o.slug}` } : { "@type": "Place", name: placeLabel(o.city, o.state), address: { "@type": "PostalAddress", addressLocality: o.city, addressRegion: o.state, addressCountry: "IN" } },
    organizer: o.organisation ? { "@type": "Organization", name: o.organisation.name, url: `${SITE_URL}/organisations/${o.organisation.slug}` } : undefined,
    isAccessibleForFree: true,
  };

  return (
    <article>
      {!o.is_demo && o.starts_at && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <header className="border-b border-line bg-surface">
        <div className="container-page py-10">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/opportunities" className="hover:text-ink">Opportunities</Link> <span aria-hidden>/</span>{" "}
            <Link href={`/opportunities?category=${o.category}`} className="hover:text-ink">{categoryLabel(o.category)}</Link>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <CategoryTag id={o.category} />
            <span className="chip">{modeLabel(o.mode)}</span>
            {o.is_demo && <DemoBadge />}
            {o.status === "closed" && <StatusPill status="closed" />}
          </div>
          <h1 className="display mt-3 max-w-3xl text-4xl leading-tight text-ink sm:text-5xl">{o.title}</h1>
          {o.organisation && (
            <p className="mt-4 flex flex-wrap items-center gap-3 text-ink-soft">
              <Link href={`/organisations/${o.organisation.slug}`} className="font-semibold hover:underline">{o.organisation.name}</Link>
              {o.organisation.verification_status === "verified" && <VerifiedBadge />}
            </p>
          )}
        </div>
      </header>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <p className="text-lg leading-relaxed text-ink">{o.summary}</p>
          {o.description && (
            <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
              {o.description.split(/\n{2,}/).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
            </div>
          )}
          {o.requirements && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold text-ink">Requirements</h2>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-soft">{o.requirements}</p>
            </section>
          )}
          {o.skills.length > 0 && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold text-ink">Helpful skills</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{o.skills.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            </section>
          )}
          <section className="mt-10 rounded-2xl bg-sand p-5 text-sm text-ink-soft">
            <h2 className="font-semibold text-ink">Before you go</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Volunteering through Volunteer Connect is free. No genuine organisation should ask you to pay to volunteer.</li>
              <li>Volunteers must be 18 or older. Meet in the public venue listed, and tell someone where you are going.</li>
              <li>Your hours count as verified only after the organisation confirms them.</li>
            </ul>
          </section>
          <div className="mt-8">
            <ReportForm targetType="opportunity" targetId={o.id} signedIn={!!viewer} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <dl className="space-y-4 text-sm">
              <Detail icon={<IconCalendar className="h-5 w-5" />} label="When">
                {o.starts_at ? <>{formatDateTime(o.starts_at)}{o.ends_at && <> – {formatTime(o.ends_at)}</>}</> : "Flexible timing"}
                {o.commitment && <span className="block text-muted">{o.commitment}</span>}
              </Detail>
              <Detail icon={<IconPin className="h-5 w-5" />} label="Where">
                {placeLabel(o.city, o.state, o.mode)}
                {o.address && o.mode !== "remote" && <span className="block text-muted">{o.address}</span>}
              </Detail>
              {o.hours_per_session && <Detail icon={<IconClock className="h-5 w-5" />} label="Time per session">{o.hours_per_session} hours</Detail>}
              {o.volunteers_needed && (
                <Detail icon={<IconUsers className="h-5 w-5" />} label="Volunteers">
                  {o.accepted} of {o.volunteers_needed} places filled
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-sand">
                    <span className="block h-full rounded-full bg-peacock-600" style={{ width: `${Math.min(100, (o.accepted / o.volunteers_needed) * 100)}%` }} />
                  </span>
                </Detail>
              )}
            </dl>
            <div className="mt-6 border-t border-line pt-6">
              {application ? (
                <div className="space-y-2">
                  <p className="text-sm text-ink-soft">Your application</p>
                  <StatusPill status={application.status} />
                  <p className="text-sm text-muted">{APPLICATION_STATUS_LABEL[application.status]}. Follow updates in <Link href="/dashboard/applications" className="link">your dashboard</Link>.</p>
                </div>
              ) : open ? (
                <ApplyPanel opportunityId={o.id} slug={o.slug} viewerRole={viewer?.profile.role ?? null} isDemo={o.is_demo || !!viewer?.isDemo} />
              ) : (
                <p className="text-sm text-muted">This opportunity is no longer accepting applications.</p>
              )}
              <div className="mt-3">
                <SaveButton opportunityId={o.id} saved={savedIds.includes(o.id)} back={`/opportunities/${o.slug}`} />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

function Detail({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-peacock-700">{icon}</span>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
        <dd className="mt-0.5 text-ink">{children}</dd>
      </div>
    </div>
  );
}
