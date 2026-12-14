"use client";
import Link from "next/link";
import { useActionState } from "react";
import { checkIn } from "@/lib/actions/volunteer";
import { FormResult, SubmitButton } from "@/components/forms";

export function CheckInForm({ session, code, name }: { session: string; code: string; name: string }) {
  const [state, action] = useActionState(checkIn, null);
  if (state?.ok) {
    return <div className="mt-6 space-y-4"><FormResult state={state} /><Link href="/dashboard/history" className="btn-secondary w-full">View my participation</Link></div>;
  }
  return (
    <form action={action} className="mt-6 space-y-4">
      <p className="text-sm text-muted">Checking in as <strong className="text-ink">{name}</strong>.</p>
      <input type="hidden" name="session" value={session} />
      <label className="block">
        <span className="field-label">6-digit code</span>
        <input name="code" defaultValue={code} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required autoComplete="one-time-code" className="input text-center font-mono text-2xl tracking-[0.5em]" />
        <span className="field-hint">The code on the organiser’s screen changes every minute. Scanning their QR code fills it in for you.</span>
      </label>
      <FormResult state={state} />
      <SubmitButton className="btn-primary w-full" pendingLabel="Checking in…">Check in</SubmitButton>
    </form>
  );
}
