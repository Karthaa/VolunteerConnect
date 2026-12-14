"use client";
import { useActionState } from "react";
import { submitReport } from "@/lib/actions/volunteer";
import { REPORT_REASONS } from "@/lib/constants";
import { FormResult, SubmitButton } from "./forms";
import { IconFlag } from "./icons";
import Link from "next/link";

export function ReportForm({ targetType, targetId, signedIn }: { targetType: "opportunity" | "organisation"; targetId: string; signedIn: boolean }) {
  const [state, action] = useActionState(submitReport, null);
  return (
    <details className="group rounded-2xl border border-line bg-surface">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-ink-soft hover:text-ink">
        <IconFlag className="h-4 w-4" /> Report this {targetType}
      </summary>
      <div className="border-t border-line p-4">
        {!signedIn ? (
          <p className="text-sm text-muted"><Link href="/login" className="link">Log in</Link> to report, so an administrator can follow up with you.</p>
        ) : state?.ok ? (
          <FormResult state={state} />
        ) : (
          <form action={action} className="space-y-3">
            <input type="hidden" name="target_type" value={targetType} />
            <input type="hidden" name="target_id" value={targetId} />
            <fieldset>
              <legend className="field-label">What is the problem?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {REPORT_REASONS.map((r) => (
                  <label key={r.id} className="flex items-center gap-2 text-sm text-ink-soft">
                    <input type="radio" name="reason" value={r.id} required className="accent-peacock-600" /> {r.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="field-label">Details <span className="font-normal text-muted">(optional)</span></span>
              <textarea name="details" rows={3} maxLength={2000} className="input" />
            </label>
            <FormResult state={state} />
            <SubmitButton className="btn-secondary btn-sm" pendingLabel="Sending…">Send report</SubmitButton>
          </form>
        )}
      </div>
    </details>
  );
}
