import Link from "next/link";
import { requireOrg } from "../_org";
import { orgApplications } from "@/lib/data/org";
import { decideApplication } from "@/lib/actions/org";
import { DashHeader } from "@/components/AppShell";
import { Avatar, EmptyState, StatusPill } from "@/components/ui";
import { categoryShort } from "@/lib/constants";
import { formatDate, placeLabel } from "@/lib/format";

const FILTERS = [["", "All"], ["applied", "New"], ["shortlisted", "Shortlisted"], ["accepted", "Accepted"], ["declined", "Not selected"]] as const;

export default async function OrgApplications({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { viewer, org } = await requireOrg("/org/applications");
  const { status = "" } = await searchParams;
  const all = await orgApplications(viewer, org.id);
  const apps = all.filter((a) => (status ? a.status === status : a.status !== "withdrawn"));
  return (
    <>
      <DashHeader title="Applications" description="Shortlist, accept or decline. The volunteer is notified, and your message is shown to them." />
      <nav aria-label="Filter applications" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map(([s, label]) => (
          <Link key={s} href={s ? `/org/applications?status=${s}` : "/org/applications"} aria-current={status === s ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${status === s ? "bg-ink text-white" : "border border-line bg-surface text-ink-soft"}`}>
            {label} ({s ? all.filter((a) => a.status === s).length : all.filter((a) => a.status !== "withdrawn").length})
          </Link>
        ))}
      </nav>
      {apps.length ? (
        <ul className="space-y-4">
          {apps.map((a) => (
            <li key={a.id} className="card p-5">
              <div className="flex flex-col gap-4 lg:flex-row">
                <div className="flex min-w-0 flex-1 gap-4">
                  <Avatar name={a.volunteer?.full_name ?? "?"} className="h-12 w-12 text-base" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><p className="font-semibold text-ink">{a.volunteer?.full_name}</p><StatusPill status={a.status} /></div>
                    <p className="text-sm text-muted">{a.volunteer?.headline ?? ""}{a.volunteer?.headline ? " · " : ""}{placeLabel(a.volunteer?.city, a.volunteer?.state)}</p>
                    <p className="mt-1 text-sm text-ink-soft">For <strong>{a.opportunity?.title}</strong> · applied {formatDate(a.created_at)}</p>
                    {a.motivation && <p className="mt-3 rounded-xl bg-sand px-3 py-2 text-sm text-ink-soft">“{a.motivation}”</p>}
                    {!!a.volunteer?.skills?.length && <ul className="mt-3 flex flex-wrap gap-1.5">{a.volunteer.skills.slice(0, 8).map((s) => <li key={s} className="chip">{s}</li>)}</ul>}
                    {!!a.volunteer?.causes?.length && <p className="mt-2 text-xs text-muted">Cares about: {a.volunteer.causes.map(categoryShort).join(", ")}</p>}
                  </div>
                </div>
                {a.status !== "withdrawn" && (
                  <form action={decideApplication} className="w-full space-y-2 lg:w-72">
                    <input type="hidden" name="id" value={a.id} />
                    <label className="block"><span className="sr-only">Message to volunteer</span><textarea name="org_note" defaultValue={a.org_note ?? ""} rows={2} maxLength={1000} className="input text-xs" placeholder="Optional message, e.g. meeting time and what to bring" /></label>
                    <div className="grid grid-cols-3 gap-2">
                      <button name="status" value="shortlisted" className="btn-secondary btn-sm" disabled={viewer.isDemo || a.status === "shortlisted"}>Shortlist</button>
                      <button name="status" value="accepted" className="btn-primary btn-sm" disabled={viewer.isDemo || a.status === "accepted"}>Accept</button>
                      <button name="status" value="declined" className="btn-danger btn-sm" disabled={viewer.isDemo || a.status === "declined"}>Decline</button>
                    </div>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : <EmptyState title="No applications here">Applications appear as volunteers apply to your published opportunities.</EmptyState>}
    </>
  );
}
