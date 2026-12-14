import Link from "next/link";
import { requireOrg } from "../_org";
import { orgOpportunities, orgSessions } from "@/lib/data/org";
import { DashHeader, Panel } from "@/components/AppShell";
import { EmptyState } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { NewSessionForm } from "./NewSessionForm";

export default async function OrgEvents() {
  const { viewer, org } = await requireOrg("/org/events");
  const [sessions, opps] = await Promise.all([orgSessions(viewer, org.id), orgOpportunities(viewer, org.id)]);
  const now = Date.now();
  return (
    <>
      <DashHeader title="Check-in sessions" description="Open a session on the day, then show the QR code. Accepted volunteers scan it to check in; you confirm hours afterwards." />
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Panel title="Sessions">
          {sessions.length ? (
            <ul className="divide-y divide-line">
              {sessions.map((s) => {
                const live = new Date(s.opens_at).getTime() <= now && new Date(s.closes_at).getTime() > now;
                return (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-medium text-ink">{s.label ?? s.opportunity?.title}</p>
                      <p className="text-sm text-muted">{s.opportunity?.title} · {formatDateTime(s.opens_at)} to {formatDateTime(s.closes_at)}</p>
                    </div>
                    {live ? <Link href={`/org/events/${s.id}`} className="btn-primary btn-sm">Show live code</Link> : <span className="text-xs text-muted">{new Date(s.closes_at).getTime() <= now ? "Closed" : "Scheduled"}</span>}
                  </li>
                );
              })}
            </ul>
          ) : <EmptyState title="No sessions yet">Open one when volunteers arrive.</EmptyState>}
        </Panel>
        <Panel title="Open a check-in session">
          <NewSessionForm opportunities={opps.filter((o) => o.status === "published" || o.status === "closed").map((o) => ({ id: o.id, title: o.title }))} disabled={viewer.isDemo} />
        </Panel>
      </div>
    </>
  );
}
