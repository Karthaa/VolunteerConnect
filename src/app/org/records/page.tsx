import { requireOrg } from "../_org";
import { orgApplications, orgRecords } from "@/lib/data/org";
import { rejectRecord, verifyRecord } from "@/lib/actions/org";
import { DashHeader, Panel } from "@/components/AppShell";
import { EmptyState, StatusPill } from "@/components/ui";
import { formatDate, formatHours } from "@/lib/format";
import { ManualRecordForm } from "./ManualRecordForm";

export default async function OrgRecords() {
  const { viewer, org } = await requireOrg("/org/records");
  const [records, apps] = await Promise.all([orgRecords(viewer, org.id), orgApplications(viewer, org.id)]);
  const pending = records.filter((r) => r.status === "checked_in");
  const done = records.filter((r) => r.status !== "checked_in");
  return (
    <>
      <DashHeader title="Participation records" description="Confirm the hours each volunteer contributed. Only confirmed records count as verified and receive a certificate." />
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Panel title={`Awaiting confirmation (${pending.length})`}>
            {pending.length ? (
              <ul className="divide-y divide-line">
                {pending.map((r) => (
                  <li key={r.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div><p className="font-medium text-ink">{r.volunteer?.full_name}</p><p className="text-sm text-muted">{r.opportunity?.title} · {formatDate(r.checked_in_at)} · {r.method === "qr_code" ? "QR check-in" : "manual entry"}</p></div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-end gap-2">
                      <form action={verifyRecord} className="flex items-end gap-2">
                        <input type="hidden" name="id" value={r.id} />
                        <label><span className="field-label text-xs">Hours</span><input name="hours" type="number" step="0.25" min="0.25" max="24" required className="input w-24" /></label>
                        <button className="btn-primary btn-sm mb-0.5" disabled={viewer.isDemo}>Confirm</button>
                      </form>
                      <form action={rejectRecord}><input type="hidden" name="id" value={r.id} /><button className="btn-ghost btn-sm text-danger" disabled={viewer.isDemo}>Did not attend</button></form>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted">Nothing to confirm.</p>}
          </Panel>
          <Panel title="Confirmed and rejected">
            {done.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="text-xs uppercase tracking-wide text-muted"><tr><th className="py-2">Volunteer</th><th className="py-2">Opportunity</th><th className="py-2">Date</th><th className="py-2">Hours</th><th className="py-2">Status</th></tr></thead>
                  <tbody className="divide-y divide-line">
                    {done.map((r) => (
                      <tr key={r.id}><td className="py-2.5 font-medium text-ink">{r.volunteer?.full_name}</td><td className="py-2.5 text-ink-soft">{r.opportunity?.title}</td><td className="py-2.5 text-ink-soft">{formatDate(r.checked_in_at)}</td><td className="py-2.5 text-ink-soft">{formatHours(r.hours)}</td><td className="py-2.5"><StatusPill status={r.status} /></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <EmptyState title="No confirmed records yet" />}
          </Panel>
        </div>
        <Panel title="Record attendance manually" className="xl:self-start">
          <p className="mb-4 text-sm text-muted">For a volunteer who could not scan the code. You will still confirm hours above.</p>
          <ManualRecordForm orgId={org.id} disabled={viewer.isDemo} options={apps.filter((a) => a.status === "accepted").map((a) => ({ id: a.id, label: `${a.volunteer?.full_name} · ${a.opportunity?.title}` }))} />
        </Panel>
      </div>
    </>
  );
}
