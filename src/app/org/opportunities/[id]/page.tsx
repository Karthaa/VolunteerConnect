import { notFound } from "next/navigation";
import { requireOrg } from "../../_org";
import { orgOpportunity } from "@/lib/data/org";
import { DashHeader } from "@/components/AppShell";
import { StatusPill } from "@/components/ui";
import { OpportunityForm } from "../OpportunityForm";

export default async function EditOpportunity({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { viewer, org } = await requireOrg("/org/opportunities");
  const opp = await orgOpportunity(viewer, org.id, id);
  if (!opp) notFound();
  return (
    <>
      <DashHeader title="Edit opportunity" description={<>Current status: <StatusPill status={opp.status} /></>} />
      <OpportunityForm orgId={org.id} opp={opp} verified={org.verification_status === "verified"} disabled={viewer.isDemo} />
    </>
  );
}
