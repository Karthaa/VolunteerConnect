import type { Metadata } from "next";
import Link from "next/link";
import { getViewer } from "@/lib/viewer";
import { CheckInForm } from "./CheckInForm";

export const metadata: Metadata = { title: "Check in", robots: { index: false } };

export default async function CheckInPage({ searchParams }: { searchParams: Promise<{ s?: string; c?: string }> }) {
  const { s = "", c = "" } = await searchParams;
  const viewer = await getViewer();
  const next = `/check-in?s=${encodeURIComponent(s)}${c ? `&c=${encodeURIComponent(c)}` : ""}`;
  return (
    <div className="container-page py-16">
      <div className="card mx-auto max-w-md p-8">
        <p className="eyebrow">Attendance</p>
        <h1 className="display mt-2 text-3xl text-ink">Check in to your session</h1>
        {!viewer ? (
          <div className="mt-6 space-y-3">
            <p className="text-sm text-muted">Log in with the volunteer account the organisation accepted, then you will come straight back here.</p>
            <Link href={`/login?next=${encodeURIComponent(next)}`} className="btn-primary w-full">Log in to check in</Link>
          </div>
        ) : (
          <CheckInForm session={s} code={c} name={viewer.profile.full_name} />
        )}
      </div>
    </div>
  );
}
