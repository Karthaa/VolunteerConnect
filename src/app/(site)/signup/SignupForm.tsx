"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { signUp } from "@/lib/actions/auth";
import { FormResult, SubmitButton } from "@/components/forms";

export function SignupForm({ initial }: { initial: "volunteer" | "organisation" }) {
  const [state, action] = useActionState(signUp, null);
  const [type, setType] = useState(initial);
  if (state?.ok) return <FormResult state={state} />;
  return (
    <form action={action} className="space-y-4">
      <fieldset>
        <legend className="field-label">I am joining as</legend>
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-sand p-1">
          {(["volunteer", "organisation"] as const).map((t) => (
            <label key={t} className={`cursor-pointer rounded-xl px-3 py-2 text-center text-sm font-semibold transition ${type === t ? "bg-surface text-ink shadow-sm" : "text-muted"}`}>
              <input type="radio" name="account_type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t === "volunteer" ? "A volunteer" : "An organisation"}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block"><span className="field-label">{type === "organisation" ? "Your name (the coordinator)" : "Full name"}</span><input name="full_name" required minLength={2} maxLength={120} autoComplete="name" className="input" /></label>
      <label className="block"><span className="field-label">Email</span><input name="email" type="email" required autoComplete="email" className="input" /></label>
      <label className="block"><span className="field-label">Password</span><input name="password" type="password" required minLength={10} maxLength={72} autoComplete="new-password" className="input" /><span className="field-hint">At least 10 characters.</span></label>
      <label className="flex items-start gap-2 text-sm text-ink-soft"><input type="checkbox" name="is_adult" required className="mt-1 accent-peacock-600" /> I confirm I am 18 or older.</label>
      <label className="flex items-start gap-2 text-sm text-ink-soft"><input type="checkbox" name="terms" required className="mt-1 accent-peacock-600" /> <span>I agree to the <Link href="/terms" className="link" target="_blank">terms</Link> and <Link href="/privacy" className="link" target="_blank">privacy notice</Link>.</span></label>
      {type === "organisation" && <p className="rounded-xl bg-peacock-50 px-3.5 py-2.5 text-xs text-peacock-900">After confirming your email you will add your organisation’s details. An administrator reviews them before your listings go public.</p>}
      <FormResult state={state} />
      <SubmitButton className="btn-primary w-full" pendingLabel="Creating account…">Create account</SubmitButton>
    </form>
  );
}
