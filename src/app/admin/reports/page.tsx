import { requireViewer } from "@/lib/viewer";
import { adminReports } from "@/lib/data/admin";
import { resolveReport } from "@/lib/actions/admin";
import { DashHeader } from "@/components/AppShell";
import { EmptyState, StatusPill } from "@/components/ui";
import { REPORT_REASONS } from "@/lib/constants";
import { formatDateTime } from "@/lib/format";
import Link from "next/link";

export default async function AdminReports() {
  const v = await requireViewer("/admin/reports", ["admin"]);
  const reports = await adminReports(v);
  return (
    <>
      <DashHeader title="Reports and complaints" description="Investigate, then act on the organisation or listing from its own queue. Record what you decided here." />
      {reports.length ? (
        <ul className="space-y-4">
          {reports.map((r) => (
            <li key={r.id} className="card flex flex-col gap-5 p-5 lg:flex-row">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><StatusPill status={r.status} /><span className="chip capitalize">{r.target_type}</span></div>
                <p className="mt-2 font-semibold text-ink">{REPORT_REASONS.find((x) => x.id === r.reason)?.label ?? r.reason}</p>
                {r.details && <p className="mt-1 text-sm text-ink-soft">{r.details}</p>}
                <p className="mt-2 text-xs text-muted">Reported {formatDateTime(r.created_at)} · target <span className="font-mono">{r.target_id.slice(0, 8)}</span></p>
                <Link href={r.target_type === "organisation" ? "/admin/organisations?status=" : "/admin/opportunities?status="} className="link mt-1 inline-block text-xs">Open the {r.target_type} queue</Link>
                {r.resolution_note && <p className="mt-2 rounded-xl bg-sand px-3 py-2 text-xs text-ink-soft">Resolution: {r.resolution_note}</p>}
              </div>
              {(r.status === "open" || r.status === "reviewing") && (
                <form action={resolveReport} className="w-full space-y-2 lg:w-72">
                  <input type="hidden" name="id" value={r.id} />
                  <textarea name="note" rows={2} maxLength={2000} className="input text-xs" placeholder="What you found and did" aria-label="Resolution note" />
                  <div className="grid grid-cols-3 gap-2">
                    <button name="status" value="reviewing" className="btn-secondary btn-sm" disabled={v.isDemo || r.status === "reviewing"}>Reviewing</button>
                    <button name="status" value="resolved" className="btn-primary btn-sm" disabled={v.isDemo}>Resolved</button>
                    <button name="status" value="dismissed" className="btn-ghost btn-sm" disabled={v.isDemo}>Dismiss</button>
                  </div>
                </form>
              )}
            </li>
          ))}
        </ul>
      ) : <EmptyState title="No reports" />}
    </>
  );
}
