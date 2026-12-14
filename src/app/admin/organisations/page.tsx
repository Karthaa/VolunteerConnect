import { Tabs } from "@/components/Tabs";
import { requireViewer } from "@/lib/viewer";
import { adminOrganisations } from "@/lib/data/admin";
import { setOrgVerification } from "@/lib/actions/admin";
import { DashHeader } from "@/components/AppShell";
import { DemoBadge, EmptyState, StatusPill } from "@/components/ui";
import { categoryShort, orgTypeLabel } from "@/lib/constants";
import { formatDate, placeLabel } from "@/lib/format";

const TABS = [["pending", "Awaiting review"], ["verified", "Verified"], ["rejected", "Rejected"], ["suspended", "Suspended"], ["", "All"]] as const;

export default async function AdminOrgs({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const v = await requireViewer("/admin/organisations", ["admin"]);
  const { status = "pending" } = await searchParams;
  const orgs = await adminOrganisations(v, status || undefined);
  return (
    <>
      <DashHeader title="Organisation verification" description="Check the details against public sources (website, NGO Darpan, registration records) before verifying. Every decision is logged." />
      <Tabs base="/admin/organisations" tabs={TABS} current={status} />
      {orgs.length ? (
        <ul className="space-y-4">
          {orgs.map((o) => (
            <li key={o.id} className="card p-5">
              <div className="flex flex-col gap-5 lg:flex-row">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><p className="font-semibold text-ink">{o.name}</p><StatusPill status={o.verification_status} />{o.is_demo && <DemoBadge />}</div>
                  <p className="text-sm text-muted">{orgTypeLabel(o.type)} · {placeLabel(o.city, o.state)} · submitted {formatDate(o.created_at)}</p>
                  {o.tagline && <p className="mt-2 text-sm text-ink-soft">{o.tagline}</p>}
                  <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                    <div><dt className="inline text-muted">Website: </dt><dd className="inline">{o.website ? <a href={o.website} className="link break-all" target="_blank" rel="noopener noreferrer nofollow">{o.website}</a> : "not given"}</dd></div>
                    <div><dt className="inline text-muted">Email: </dt><dd className="inline">{o.contact_email ?? "not given"}</dd></div>
                    <div><dt className="inline text-muted">Registration ref: </dt><dd className="inline font-mono text-xs">{o.registration_reference ?? "not given"}</dd></div>
                    <div><dt className="inline text-muted">Causes: </dt><dd className="inline">{o.causes.map(categoryShort).join(", ") || "none"}</dd></div>
                  </dl>
                  {o.verification_note && <p className="mt-2 text-xs text-muted">Last note: {o.verification_note}</p>}
                </div>
                <form action={setOrgVerification} className="w-full space-y-2 lg:w-80">
                  <input type="hidden" name="id" value={o.id} />
                  <label className="block"><span className="sr-only">Note</span><textarea name="note" rows={2} maxLength={2000} className="input text-xs" placeholder="What you checked, or why it was declined (sent to the organisation)" /></label>
                  <div className="grid grid-cols-2 gap-2">
                    <button name="status" value="verified" className="btn-primary btn-sm" disabled={v.isDemo || o.verification_status === "verified"}>Verify</button>
                    <button name="status" value="rejected" className="btn-danger btn-sm" disabled={v.isDemo || o.verification_status === "rejected"}>Reject</button>
                    <button name="status" value="suspended" className="btn-secondary btn-sm" disabled={v.isDemo || o.verification_status === "suspended"}>Suspend</button>
                    <button name="status" value="pending" className="btn-ghost btn-sm" disabled={v.isDemo || o.verification_status === "pending"}>Back to review</button>
                  </div>
                </form>
              </div>
            </li>
          ))}
        </ul>
      ) : <EmptyState title="Nothing in this queue" />}
    </>
  );
}
