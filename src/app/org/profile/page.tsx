import Link from "next/link";
import { requireOrg } from "../_org";
import { DashHeader } from "@/components/AppShell";
import { StatusPill } from "@/components/ui";
import { OrgForm } from "../OrgForm";

export default async function OrgProfile() {
  const { viewer, org } = await requireOrg("/org/profile");
  return (
    <>
      <DashHeader title="Organisation profile" description={<>Status: <StatusPill status={org.verification_status} />. Changing the name or registration reference sends a verified organisation back for review.</>} actions={org.verification_status === "verified" && <Link href={`/organisations/${org.slug}`} className="btn-secondary btn-sm">View public page</Link>} />
      <OrgForm org={org} disabled={viewer.isDemo} />
    </>
  );
}
