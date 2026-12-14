import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { orgApplications, orgOpportunities, orgRecords } from "@/lib/data/org";
import { DashHeader, Panel } from "@/components/AppShell";
import { Notice, Stat, StatusPill } from "@/components/ui";
import { formatDate, formatHours } from "@/lib/format";
import { OrgForm } from "./OrgForm";

export default async function OrgOverview({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const v = await requireViewer("/org", ["organisation", "admin"]);
  const org = v.orgs[0];
  const { created } = await searchParams;
  if (!org) {
    return (
      <>
        <DashHeader title="Set up your organisation" description="Tell us about your organisation. An administrator reviews these details before your opportunities can go public." />
        <OrgForm disabled={v.isDemo} />
      </>
    );
  }
  const [opps, apps, records] = await Promise.all([orgOpportunities(v, org.id), orgApplications(v, org.id), orgRecords(v, org.id)]);
  const pendingApps = apps.filter((a) => a.status === "applied");
  const awaiting = records.filter((r) => r.status === "checked_in");
  const hours = records.filter((r) => r.status === "verified").reduce((s, r) => s + Number(r.hours ?? 0), 0);
  return (
    <>
      <DashHeader title={org.name} description={<span className="inline-flex items-center gap-2">Verification: <StatusPill status={org.verification_status} /></span>} actions={<Link href="/org/opportunities/new" className="btn-primary">New opportunity</Link>} />
      {created && <div className="mb-6"><Notice tone="success">Organisation submitted. You can prepare opportunities as drafts while it is reviewed.</Notice></div>}
      {org.verification_status === "pending" && !created && <div className="mb-6"><Notice tone="warn">Your organisation is in review. Opportunities you publish will wait in a review queue until it is verified.</Notice></div>}
      {org.verification_status === "rejected" && <div className="mb-6"><Notice tone="error">Verification was not approved{org.verification_note ? `: ${org.verification_note}` : "."} Update your details in the organisation profile, or contact us.</Notice></div>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Published opportunities" value={opps.filter((o) => o.status === "published").length} />
        <Stat label="New applications" value={pendingApps.length} />
        <Stat label="Check-ins to confirm" value={awaiting.length} />
        <Stat label="Verified hours" value={formatHours(hours).replace(/ hours?$/, "")} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Applications waiting for a decision" action={<Link href="/org/applications" className="link text-sm">Review</Link>}>
          {pendingApps.length ? (
            <ul className="divide-y divide-line">{pendingApps.slice(0, 5).map((a) => (
              <li key={a.id} className="py-3"><p className="font-medium text-ink">{a.volunteer?.full_name}</p><p className="text-sm text-muted">{a.opportunity?.title} · {formatDate(a.created_at)}</p></li>
            ))}</ul>
          ) : <p className="text-sm text-muted">No new applications.</p>}
        </Panel>
        <Panel title="Check-ins awaiting confirmation" action={<Link href="/org/records" className="link text-sm">Confirm hours</Link>}>
          {awaiting.length ? (
            <ul className="divide-y divide-line">{awaiting.slice(0, 5).map((r) => (
              <li key={r.id} className="py-3"><p className="font-medium text-ink">{r.volunteer?.full_name}</p><p className="text-sm text-muted">{r.opportunity?.title} · {formatDate(r.checked_in_at)}</p></li>
            ))}</ul>
          ) : <p className="text-sm text-muted">Nothing waiting. Open a check-in session on the day of an event.</p>}
        </Panel>
      </div>
    </>
  );
}
