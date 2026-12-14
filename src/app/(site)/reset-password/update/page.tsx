"use client";
import Link from "next/link";
import { useActionState } from "react";
import { updatePassword } from "@/lib/actions/auth";
import { FormResult, SubmitButton } from "@/components/forms";

export default function UpdatePassword() {
  const [state, action] = useActionState(updatePassword, null);
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16">
      <form action={action} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="display text-3xl text-ink">Choose a new password</h1>
        <label className="block"><span className="field-label">New password</span><input name="password" type="password" minLength={10} maxLength={72} required autoComplete="new-password" className="input" /></label>
        <FormResult state={state} />
        {state?.ok ? <Link href="/login" className="btn-primary w-full">Continue</Link> : <SubmitButton className="btn-primary w-full">Update password</SubmitButton>}
      </form>
    </div>
  );
}
