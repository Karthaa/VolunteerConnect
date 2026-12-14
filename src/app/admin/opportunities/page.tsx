import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { adminOpportunities } from "@/lib/data/admin";
import { moderateOpportunity } from "@/lib/actions/admin";
import { DashHeader } from "@/components/AppShell";
import { DemoBadge, EmptyState, StatusPill } from "@/components/ui";
import { Tabs } from "@/components/Tabs";
import { categoryShort } from "@/lib/constants";
import { formatDateTime, placeLabel } from "@/lib/format";

const TABS = [["pending_review", "Awaiting moderation"], ["published", "Published"], ["rejected", "Rejected"], ["closed", "Closed"], ["", "All"]] as const;

export default async function AdminOpportunities({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const v = await requireViewer("/admin/opportunities", ["admin"]);
  const { status = "pending_review" } = await searchParams;
  const opps = await adminOpportunities(v, status || undefined);
  return (
    <>
      <DashHeader title="Opportunity moderation" description="Listings from unverified organisations wait here. You can also close or reject any published listing." />
      <Tabs base="/admin/opportunities" tabs={TABS} current={status} />
      {opps.length ? (
        <ul className="space-y-4">
          {opps.map((o) => (
            <li key={o.id} className="card flex flex-col gap-5 p-5 lg:flex-row">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><StatusPill status={o.status} />{o.is_demo && <DemoBadge />}<span className="chip">{categoryShort(o.category)}</span></div>
                <p className="mt-2 font-semibold text-ink">{o.title}</p>
                <p className="text-sm text-muted">{o.organisation?.name} ({o.organisation?.verification_status}) · {placeLabel(o.city, o.state, o.mode)} · {o.starts_at ? formatDateTime(o.starts_at) : "flexible"}</p>
                <p className="mt-2 text-sm text-ink-soft">{o.summary}</p>
                {o.status === "published" && <Link href={`/opportunities/${o.slug}`} className="link mt-2 inline-block text-sm">View public page</Link>}
              </div>
              <form action={moderateOpportunity} className="w-full space-y-2 lg:w-72">
                <input type="hidden" name="id" value={o.id} />
                <textarea name="note" rows={2} maxLength={2000} className="input text-xs" placeholder="Note to the organisation (shown if rejected)" aria-label="Moderation note" />
                <div className="grid grid-cols-3 gap-2">
                  <button name="status" value="published" className="btn-primary btn-sm" disabled={v.isDemo || o.status === "published"}>Publish</button>
                  <button name="status" value="closed" className="btn-secondary btn-sm" disabled={v.isDemo || o.status === "closed"}>Close</button>
                  <button name="status" value="rejected" className="btn-danger btn-sm" disabled={v.isDemo || o.status === "rejected"}>Reject</button>
                </div>
              </form>
            </li>
          ))}
        </ul>
      ) : <EmptyState title="Nothing in this queue" />}
    </>
  );
}
