import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { adminAudit, adminCounts } from "@/lib/data/admin";
import { platformStats } from "@/lib/data/public";
import { DashHeader, Panel } from "@/components/AppShell";
import { Stat } from "@/components/ui";
import { formatDateTime, formatHours } from "@/lib/format";

export default async function AdminOverview() {
  const v = await requireViewer("/admin", ["admin"]);
  const [c, s, audit] = await Promise.all([adminCounts(v), platformStats(), adminAudit(v)]);
  return (
    <>
      <DashHeader title="Platform overview" description="Queues that need a decision, and live platform totals." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link href="/admin/organisations?status=pending"><Stat label="Organisations awaiting review" value={c.pendingOrgs} /></Link>
        <Link href="/admin/opportunities?status=pending_review"><Stat label="Listings awaiting moderation" value={c.pendingOpps} /></Link>
        <Link href="/admin/reports"><Stat label="Open reports" value={c.openReports} /></Link>
        <Link href="/admin/users"><Stat label="Accounts" value={c.users} /></Link>
      </div>
      {!s.demo && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Verified organisations" value={s.verified_organisations} />
          <Stat label="Published opportunities" value={s.published_opportunities} />
          <Stat label="Verified records" value={s.verified_records} />
          <Stat label="Verified hours" value={formatHours(s.verified_hours).replace(/ hours?$/, "")} />
        </div>
      )}
      <Panel title="Recent administrative actions" className="mt-6" action={<Link href="/admin/activity" className="link text-sm">Full log</Link>}>
        <ul className="divide-y divide-line text-sm">
          {audit.slice(0, 8).map((a) => (
            <li key={a.id} className="flex justify-between gap-3 py-2.5"><span className="font-mono text-xs text-ink">{a.action}</span><span className="text-muted">{formatDateTime(a.created_at)}</span></li>
          ))}
          {!audit.length && <li className="py-2.5 text-muted">No actions yet.</li>}
        </ul>
      </Panel>
    </>
  );
}
