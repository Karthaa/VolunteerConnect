import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/config";
import { getViewer, homeFor } from "@/lib/viewer";
import { AuthShell } from "@/components/AuthShell";
import { SignupForm } from "./SignupForm";
import { Notice } from "@/components/ui";

export const metadata: Metadata = { title: "Create an account", description: "Join Volunteer Connect as a volunteer or register your organisation.", alternates: { canonical: "/signup" } };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ as?: string }> }) {
  const { as } = await searchParams;
  const v = isDemoMode() ? null : await getViewer();
  if (v) redirect(homeFor(v.profile.role));
  return (
    <AuthShell title="Join Volunteer Connect" subtitle="Free for volunteers. Organisations are reviewed before publishing.">
      {isDemoMode() ? (
        <>
          <Notice tone="warn">Sign-up is switched off in this demonstration build because no database is connected.</Notice>
          <Link href="/demo" className="btn-primary w-full">Explore the demo dashboards instead</Link>
        </>
      ) : (
        <SignupForm initial={as === "organisation" ? "organisation" : "volunteer"} />
      )}
      <p className="text-center text-sm text-muted">Already have an account? <Link href="/login" className="link">Log in</Link></p>
    </AuthShell>
  );
}
