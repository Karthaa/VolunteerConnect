import { requireViewer } from "@/lib/viewer";
import { adminAudit } from "@/lib/data/admin";
import { DashHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/ui";
import { formatDateTime } from "@/lib/format";

export default async function AdminActivity() {
  const v = await requireViewer("/admin/activity", ["admin"]);
  const log = await adminAudit(v);
  return (
    <>
      <DashHeader title="Audit log" description="Every verification, moderation, report decision and access change, written by the database. Entries cannot be edited or deleted from the app." />
      {log.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">When</th><th className="px-5 py-3">Action</th><th className="px-5 py-3">Target</th><th className="px-5 py-3">Details</th></tr></thead>
            <tbody className="divide-y divide-line">
              {log.map((a) => (
                <tr key={a.id}>
                  <td className="whitespace-nowrap px-5 py-3 text-ink-soft">{formatDateTime(a.created_at)}</td>
                  <td className="px-5 py-3 font-mono text-xs text-ink">{a.action}</td>
                  <td className="px-5 py-3 text-ink-soft">{a.target_type} <span className="font-mono text-xs">{a.target_id?.slice(0, 8)}</span></td>
                  <td className="px-5 py-3 text-xs text-muted">{Object.entries(a.details).filter(([, v]) => v != null).map(([k, v]) => `${k}: ${String(v)}`).join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <EmptyState title="No activity yet" />}
    </>
  );
}
