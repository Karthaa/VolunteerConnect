import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { myApplications, openOpportunities } from "@/lib/data/volunteer";
import { recommend } from "@/lib/match";
import { DashHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/ui";
import { OpportunityCard } from "@/components/OpportunityCard";

export default async function Recommended() {
  const v = await requireViewer("/dashboard/recommended", ["volunteer"]);
  const [opps, apps] = await Promise.all([openOpportunities(), myApplications(v)]);
  const recs = recommend(v.profile, opps.filter((o) => !apps.some((a) => a.opportunity_id === o.id)), 12);
  return (
    <>
      <DashHeader title="Recommended" description="Matched on your causes, skills, location and remote preference. Each card shows exactly why it was suggested." actions={<Link href="/dashboard/profile" className="btn-secondary btn-sm">Edit preferences</Link>} />
      {recs.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{recs.map((r) => <OpportunityCard key={r.opportunity.id} o={r.opportunity} reasons={r.reasons} />)}</div>
      ) : (
        <EmptyState title="Nothing matches your preferences yet" action={<Link href="/opportunities" className="btn-primary">Browse everything</Link>}>Try adding more causes or turning on remote opportunities.</EmptyState>
      )}
    </>
  );
}
