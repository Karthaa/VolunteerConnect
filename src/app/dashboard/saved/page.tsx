import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { mySaved } from "@/lib/data/volunteer";
import { DashHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/ui";
import { OpportunityCard } from "@/components/OpportunityCard";

export default async function Saved() {
  const v = await requireViewer("/dashboard/saved", ["volunteer"]);
  const saved = await mySaved(v);
  return (
    <>
      <DashHeader title="Saved opportunities" description="Roles you bookmarked to come back to." />
      {saved.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{saved.map((o) => <OpportunityCard key={o.id} o={o} />)}</div>
      ) : (
        <EmptyState title="Nothing saved yet" action={<Link href="/opportunities" className="btn-primary">Browse opportunities</Link>}>Use “Save for later” on any opportunity.</EmptyState>
      )}
    </>
  );
}
