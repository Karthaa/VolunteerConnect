import { requireOrg } from "../_org";
import { orgOpportunities, orgRecords } from "@/lib/data/org";
import { DashHeader, Panel } from "@/components/AppShell";
import { EmptyState, Stat } from "@/components/ui";
import { formatHours } from "@/lib/format";

export default async function OrgImpact() {
  const { viewer, org } = await requireOrg("/org/impact");
  const [records, opps] = await Promise.all([orgRecords(viewer, org.id), orgOpportunities(viewer, org.id)]);
  const verified = records.filter((r) => r.status === "verified");
  const hours = verified.reduce((s, r) => s + Number(r.hours ?? 0), 0);
  const volunteers = new Set(verified.map((r) => r.volunteer_id)).size;
  const rows = opps.map((o) => {
    const rs = verified.filter((r) => r.opportunity_id === o.id);
    return { id: o.id, title: o.title, sessions: rs.length, people: new Set(rs.map((r) => r.volunteer_id)).size, hours: rs.reduce((s, r) => s + Number(r.hours ?? 0), 0) };
  }).filter((r) => r.sessions > 0).sort((a, b) => b.hours - a.hours);
  const max = Math.max(1, ...rows.map((r) => r.hours));
  return (
    <>
      <DashHeader title="Impact overview" description="Built only from records your organisation confirmed. No estimates." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Verified hours" value={formatHours(hours).replace(/ hours?$/, "")} />
        <Stat label="Volunteers with verified hours" value={volunteers} />
        <Stat label="Verified participation records" value={verified.length} />
      </div>
      <Panel title="Verified hours by opportunity" className="mt-6">
        {rows.length ? (
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.id}>
                <div className="flex justify-between gap-3 text-sm"><span className="font-medium text-ink">{r.title}</span><span className="text-muted">{formatHours(r.hours)} · {r.people} {r.people === 1 ? "person" : "people"}</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-sand" role="presentation"><div className="h-full rounded-full bg-peacock-600" style={{ width: `${(r.hours / max) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        ) : <EmptyState title="No verified hours yet">Confirm attendance after your first session to see this fill in.</EmptyState>}
      </Panel>
    </>
  );
}
