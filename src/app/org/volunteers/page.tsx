import { requireOrg } from "../_org";
import { orgApplications, orgRecords } from "@/lib/data/org";
import { DashHeader } from "@/components/AppShell";
import { Avatar, EmptyState } from "@/components/ui";
import { formatHours, placeLabel } from "@/lib/format";

export default async function OrgVolunteers() {
  const { viewer, org } = await requireOrg("/org/volunteers");
  const [apps, records] = await Promise.all([orgApplications(viewer, org.id), orgRecords(viewer, org.id)]);
  const accepted = apps.filter((a) => a.status === "accepted");
  const people = new Map<string, { name: string; place: string; roles: Set<string>; hours: number; sessions: number }>();
  for (const a of accepted) {
    const p = people.get(a.volunteer_id) ?? { name: a.volunteer?.full_name ?? "Volunteer", place: placeLabel(a.volunteer?.city, a.volunteer?.state), roles: new Set(), hours: 0, sessions: 0 };
    p.roles.add(a.opportunity?.title ?? "");
    people.set(a.volunteer_id, p);
  }
  for (const r of records.filter((r) => r.status === "verified")) {
    const p = people.get(r.volunteer_id);
    if (p) { p.hours += Number(r.hours ?? 0); p.sessions += 1; }
  }
  return (
    <>
      <DashHeader title="Volunteers" description="Everyone you have accepted, with their verified contribution to your organisation." />
      {people.size ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Volunteer</th><th className="px-5 py-3">Accepted for</th><th className="px-5 py-3">Verified sessions</th><th className="px-5 py-3">Verified hours</th></tr></thead>
            <tbody className="divide-y divide-line">
              {[...people.entries()].map(([id, p]) => (
                <tr key={id}>
                  <td className="px-5 py-3"><div className="flex items-center gap-3"><Avatar name={p.name} className="h-9 w-9 text-xs" /><div><p className="font-medium text-ink">{p.name}</p><p className="text-muted">{p.place}</p></div></div></td>
                  <td className="px-5 py-3 text-ink-soft">{[...p.roles].join(", ")}</td>
                  <td className="px-5 py-3 text-ink-soft">{p.sessions}</td>
                  <td className="px-5 py-3 text-ink-soft">{formatHours(p.hours)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <EmptyState title="No accepted volunteers yet">Accept applications to build your volunteer roster.</EmptyState>}
    </>
  );
}
