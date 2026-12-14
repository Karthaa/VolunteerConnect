import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { myApplications, myRecords, openOpportunities } from "@/lib/data/volunteer";
import { recommend } from "@/lib/match";
import { DashHeader, Panel } from "@/components/AppShell";
import { EmptyState, Notice, Stat, StatusPill } from "@/components/ui";
import { OpportunityCard } from "@/components/OpportunityCard";
import { formatDateTime, formatHours } from "@/lib/format";

export default async function VolunteerOverview() {
  const v = await requireViewer("/dashboard", ["volunteer"]);
  const [apps, records, opps] = await Promise.all([myApplications(v), myRecords(v), openOpportunities()]);
  const verified = records.filter((r) => r.status === "verified");
  const hours = verified.reduce((s, r) => s + Number(r.hours ?? 0), 0);
  const upcoming = apps.filter((a) => a.status === "accepted" && a.opportunity?.starts_at && new Date(a.opportunity.starts_at) > new Date());
  const recs = recommend(v.profile, opps.filter((o) => !apps.some((a) => a.opportunity_id === o.id)), 3);
  const profileIncomplete = !v.profile.causes.length || !v.profile.city || !v.profile.is_adult_confirmed;
  return (
    <>
      <DashHeader title={`Hello, ${v.profile.full_name.split(" ")[0] || "there"}`} description="Your applications, upcoming sessions and verified contribution in one place." />
      {profileIncomplete && (
        <div className="mb-6"><Notice tone="info">Add your causes and city so we can recommend opportunities near you. <Link href="/dashboard/profile" className="font-semibold underline">Complete your profile</Link></Notice></div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Verified hours" value={formatHours(hours).replace(/ hours?$/, "")} hint="Confirmed by organisations" />
        <Stat label="Verified sessions" value={verified.length} />
        <Stat label="Active applications" value={apps.filter((a) => ["applied", "shortlisted", "accepted"].includes(a.status)).length} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Upcoming sessions" action={<Link href="/dashboard/applications" className="link text-sm">All applications</Link>}>
          {upcoming.length ? (
            <ul className="divide-y divide-line">
              {upcoming.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                  <div><Link href={`/opportunities/${a.opportunity!.slug}`} className="font-medium text-ink hover:underline">{a.opportunity!.title}</Link><p className="text-sm text-muted">{formatDateTime(a.opportunity!.starts_at)}</p></div>
                  <StatusPill status="accepted" />
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-muted">No upcoming sessions. When an organisation accepts you, the session appears here.</p>}
        </Panel>
        <Panel title="Recent participation" action={<Link href="/dashboard/history" className="link text-sm">History</Link>}>
          {records.length ? (
            <ul className="divide-y divide-line">
              {records.slice(0, 4).map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3">
                  <div><p className="font-medium text-ink">{r.opportunity?.title}</p><p className="text-sm text-muted">{r.organisation?.name} · {formatDateTime(r.checked_in_at)}</p></div>
                  <StatusPill status={r.status} />
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-muted">Check in at your first session to start your record.</p>}
        </Panel>
      </div>
      <h2 className="mt-10 text-lg font-semibold text-ink">Recommended for you</h2>
      {recs.length ? (
        <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{recs.map((r) => <OpportunityCard key={r.opportunity.id} o={r.opportunity} reasons={r.reasons} />)}</div>
      ) : (
        <div className="mt-4"><EmptyState title="No matches yet" action={<Link href="/opportunities" className="btn-secondary">Browse all opportunities</Link>}>Add causes and skills to your profile for better suggestions.</EmptyState></div>
      )}
    </>
  );
}
