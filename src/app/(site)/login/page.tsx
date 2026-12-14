import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/config";
import { getViewer, homeFor } from "@/lib/viewer";
import { LoginForm } from "./LoginForm";
import { Notice } from "@/components/ui";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  if (isDemoMode()) redirect("/demo");
  const v = await getViewer();
  if (v) redirect(homeFor(v.profile.role));
  return (
    <AuthShell title="Welcome back" subtitle="Log in to your volunteer or organisation account.">
      {error === "link" && <Notice tone="error">That link has expired or was already used. Please log in, or request a new link.</Notice>}
      {error === "suspended" && <Notice tone="error">This account is suspended. Contact us if you think this is a mistake.</Notice>}
      <LoginForm next={next} />
      <p className="mt-6 text-center text-sm text-muted">New here? <Link href="/signup" className="link">Create an account</Link></p>
    </AuthShell>
  );
}
