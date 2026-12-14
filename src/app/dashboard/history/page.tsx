import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { myRecords } from "@/lib/data/volunteer";
import { DashHeader } from "@/components/AppShell";
import { EmptyState, StatusPill } from "@/components/ui";
import { categoryShort } from "@/lib/constants";
import { formatDate, formatHours } from "@/lib/format";

export default async function History() {
  const v = await requireViewer("/dashboard/history", ["volunteer"]);
  const records = await myRecords(v);
  const verified = records.filter((r) => r.status === "verified");
  const byCause = Object.entries(verified.reduce<Record<string, number>>((acc, r) => {
    const c = r.opportunity?.category ?? "other";
    acc[c] = (acc[c] ?? 0) + Number(r.hours ?? 0);
    return acc;
  }, {}));
  return (
    <>
      <DashHeader title="Participation history" description="Check-ins become verified once the host organisation confirms your hours." />
      {byCause.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {byCause.map(([c, h]) => <span key={c} className="chip px-3 py-1 text-sm">{categoryShort(c)}: {formatHours(h)}</span>)}
        </div>
      )}
      {records.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-muted">
              <tr><th className="px-5 py-3 font-semibold">Opportunity</th><th className="px-5 py-3 font-semibold">Date</th><th className="px-5 py-3 font-semibold">Hours</th><th className="px-5 py-3 font-semibold">Status</th><th className="px-5 py-3"><span className="sr-only">Certificate</span></th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {records.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-3"><p className="font-medium text-ink">{r.opportunity?.title}</p><p className="text-muted">{r.organisation?.name}</p></td>
                  <td className="px-5 py-3 text-ink-soft">{formatDate(r.checked_in_at)}</td>
                  <td className="px-5 py-3 text-ink-soft">{r.hours ? formatHours(r.hours) : "—"}</td>
                  <td className="px-5 py-3"><StatusPill status={r.status} />{r.status === "rejected" && r.org_note && <p className="mt-1 text-xs text-muted">{r.org_note}</p>}</td>
                  <td className="px-5 py-3 text-right">{r.status === "verified" && <Link href={`/dashboard/certificates/${r.id}`} className="link">Certificate</Link>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="No participation yet">When you attend an accepted session, scan the organiser’s QR code to check in.</EmptyState>
      )}
    </>
  );
}
