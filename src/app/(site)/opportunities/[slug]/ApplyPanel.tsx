"use client";
import Link from "next/link";
import { useActionState } from "react";
import { applyToOpportunity } from "@/lib/actions/volunteer";
import { FormResult, SubmitButton } from "@/components/forms";
import type { Role } from "@/lib/types";

export function ApplyPanel({ opportunityId, slug, viewerRole, isDemo }: { opportunityId: string; slug: string; viewerRole: Role | null; isDemo: boolean }) {
  const [state, action] = useActionState(applyToOpportunity, null);
  if (!viewerRole && !isDemo) {
    return (
      <div className="space-y-3">
        <Link href={`/signup?as=volunteer&next=/opportunities/${slug}`} className="btn-primary w-full">Create a profile to apply</Link>
        <p className="text-center text-sm text-muted">Already have an account? <Link href={`/login?next=/opportunities/${slug}`} className="link">Log in</Link></p>
      </div>
    );
  }
  if (viewerRole && viewerRole !== "volunteer") {
    return <p className="text-sm text-muted">You are signed in with an organisation or admin account. Applications are made from volunteer accounts.</p>;
  }
  if (state?.ok) return <FormResult state={state} />;
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="opportunity_id" value={opportunityId} />
      <input type="hidden" name="slug" value={slug} />
      <label htmlFor="motivation" className="field-label">Why are you interested? <span className="font-normal text-muted">(optional)</span></label>
      <textarea id="motivation" name="motivation" rows={4} maxLength={2000} className="input" placeholder="A line or two about yourself helps the organisation decide." />
      <FormResult state={state} />
      <SubmitButton className="btn-primary w-full" pendingLabel="Sending…">Apply</SubmitButton>
      {isDemo && <p className="text-center text-xs text-muted">Demonstration listing: applications are not sent.</p>}
    </form>
  );
}
