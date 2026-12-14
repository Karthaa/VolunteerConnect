import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { myApplications } from "@/lib/data/volunteer";
import { withdrawApplication } from "@/lib/actions/volunteer";
import { DashHeader } from "@/components/AppShell";
import { EmptyState, StatusPill, DemoBadge } from "@/components/ui";
import { formatDate, formatDateTime } from "@/lib/format";

export default async function Applications() {
  const v = await requireViewer("/dashboard/applications", ["volunteer"]);
  const apps = await myApplications(v);
  return (
    <>
      <DashHeader title="Applications" description="Every opportunity you have applied to, and where each one stands." />
      {apps.length ? (
        <ul className="space-y-3">
          {apps.map((a) => (
            <li key={a.id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><StatusPill status={a.status} />{a.opportunity?.is_demo && <DemoBadge />}</div>
                <Link href={`/opportunities/${a.opportunity?.slug}`} className="mt-2 block font-semibold text-ink hover:underline">{a.opportunity?.title}</Link>
                <p className="text-sm text-muted">{a.opportunity?.organisation?.name} · {a.opportunity?.starts_at ? formatDateTime(a.opportunity.starts_at) : "Flexible timing"} · applied {formatDate(a.created_at)}</p>
                {a.org_note && <p className="mt-2 rounded-xl bg-sand px-3 py-2 text-sm text-ink-soft"><span className="font-semibold">Message from the organisation:</span> {a.org_note}</p>}
              </div>
              {["applied", "shortlisted", "accepted"].includes(a.status) && (
                <form action={withdrawApplication}>
                  <input type="hidden" name="id" value={a.id} />
                  <button className="btn-secondary btn-sm" disabled={v.isDemo}>Withdraw</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No applications yet" action={<Link href="/opportunities" className="btn-primary">Find an opportunity</Link>} />
      )}
    </>
  );
}
