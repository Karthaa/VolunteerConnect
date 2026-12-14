import { requireOrg } from "../../_org";
import { DashHeader } from "@/components/AppShell";
import { OpportunityForm } from "../OpportunityForm";

export default async function NewOpportunity() {
  const { viewer, org } = await requireOrg("/org/opportunities/new");
  return (
    <>
      <DashHeader title="New opportunity" description="Clear, specific listings get better applicants. Say what volunteers will actually do." />
      <OpportunityForm orgId={org.id} verified={org.verification_status === "verified"} disabled={viewer.isDemo} />
    </>
  );
}
