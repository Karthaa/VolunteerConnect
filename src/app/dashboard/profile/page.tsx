import { requireViewer } from "@/lib/viewer";
import { DashHeader } from "@/components/AppShell";
import { Notice } from "@/components/ui";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const v = await requireViewer("/dashboard/profile", ["volunteer"]);
  const { welcome } = await searchParams;
  return (
    <>
      <DashHeader title="Your profile" description="Private by default. Organisations see it only when you apply to them." />
      {welcome && <div className="mb-6"><Notice tone="success">Welcome to Volunteer Connect. Add your causes and city to get useful recommendations.</Notice></div>}
      <ProfileForm profile={v.profile} email={v.email} disabled={v.isDemo} />
    </>
  );
}
