import Link from "next/link";
import { requireOrg } from "../_org";
import { orgOpportunities } from "@/lib/data/org";
import { deleteDraft, setOpportunityStatus } from "@/lib/actions/org";
import { DashHeader } from "@/components/AppShell";
import { EmptyState, Notice, StatusPill } from "@/components/ui";
import { categoryShort } from "@/lib/constants";
import { formatDateTime } from "@/lib/format";

const SAVED: Record<string, { tone: "success" | "warn"; text: string }> = {
  published: { tone: "success", text: "Published. It is now visible on the public site." },
  draft: { tone: "success", text: "Saved as a draft." },
  review: { tone: "warn", text: "Submitted. It will go live once your organisation is verified." },
};

export default async function OrgOpportunities({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { viewer, org } = await requireOrg("/org/opportunities");
  const opps = await orgOpportunities(viewer, org.id);
  const { saved } = await searchParams;
  return (
    <>
      <DashHeader title="Opportunities" actions={<Link href="/org/opportunities/new" className="btn-primary">New opportunity</Link>} />
      {saved && SAVED[saved] && <div className="mb-6"><Notice tone={SAVED[saved]!.tone}>{SAVED[saved]!.text}</Notice></div>}
      {opps.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Title</th><th className="px-5 py-3">When</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-line">
              {opps.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-3"><p className="font-medium text-ink">{o.title}</p><p className="text-muted">{categoryShort(o.category)}</p>{o.status === "rejected" && o.moderation_note && <p className="mt-1 text-xs text-danger">Moderator: {o.moderation_note}</p>}</td>
                  <td className="px-5 py-3 text-ink-soft">{o.starts_at ? formatDateTime(o.starts_at) : o.commitment ?? "Flexible"}</td>
                  <td className="px-5 py-3"><StatusPill status={o.status} /></td>
                  <td className="px-5 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      {o.status === "published" && <Link href={`/opportunities/${o.slug}`} className="btn-ghost btn-sm">View</Link>}
                      <Link href={`/org/opportunities/${o.id}`} className="btn-secondary btn-sm">Edit</Link>
                      {o.status === "published" && <StatusForm id={o.id} org={org.id} status="closed" label="Close" disabled={viewer.isDemo} />}
                      {o.status === "closed" && <StatusForm id={o.id} org={org.id} status="published" label="Reopen" disabled={viewer.isDemo} />}
                      {o.status === "draft" && (
                        <form action={deleteDraft}><input type="hidden" name="id" value={o.id} /><input type="hidden" name="org_id" value={org.id} /><button className="btn-danger btn-sm" disabled={viewer.isDemo}>Delete</button></form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="No opportunities yet" action={<Link href="/org/opportunities/new" className="btn-primary">Create your first opportunity</Link>}>A clear title, date, location and what volunteers will do is all you need.</EmptyState>
      )}
    </>
  );
}

function StatusForm({ id, org, status, label, disabled }: { id: string; org: string; status: string; label: string; disabled: boolean }) {
  return (
    <form action={setOpportunityStatus}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="org_id" value={org} /><input type="hidden" name="status" value={status} />
      <button className="btn-ghost btn-sm" disabled={disabled}>{label}</button>
    </form>
  );
}
