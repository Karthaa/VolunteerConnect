"use client";
import { useActionState } from "react";
import { requestPasswordReset } from "@/lib/actions/auth";
import { FormResult, SubmitButton } from "@/components/forms";

export default function ResetPassword() {
  const [state, action] = useActionState(requestPasswordReset, null);
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16">
      <form action={action} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="display text-3xl text-ink">Reset your password</h1>
        <p className="text-sm text-muted">We will email you a link to choose a new password.</p>
        <label className="block"><span className="field-label">Email</span><input name="email" type="email" required autoComplete="email" className="input" /></label>
        <FormResult state={state} />
        <SubmitButton className="btn-primary w-full" pendingLabel="Sending…">Send reset link</SubmitButton>
      </form>
    </div>
  );
}
