"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signIn } from "@/lib/actions/auth";
import { FormResult, SubmitButton } from "@/components/forms";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(signIn, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next ?? ""} />
      <label className="block"><span className="field-label">Email</span><input name="email" type="email" required autoComplete="email" className="input" /></label>
      <label className="block">
        <span className="field-label flex justify-between">Password <Link href="/reset-password" className="text-xs font-medium text-peacock-700 hover:underline">Forgot it?</Link></span>
        <input name="password" type="password" required autoComplete="current-password" className="input" />
      </label>
      <FormResult state={state} />
      <SubmitButton className="btn-primary w-full" pendingLabel="Logging in…">Log in</SubmitButton>
    </form>
  );
}
