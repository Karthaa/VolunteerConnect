"use client";
import { useActionState } from "react";
import { createCheckinSession } from "@/lib/actions/org";
import { FormResult, SubmitButton } from "@/components/forms";

export function NewSessionForm({ opportunities, disabled }: { opportunities: { id: string; title: string }[]; disabled: boolean }) {
  const [state, action] = useActionState(createCheckinSession, null);
  if (!opportunities.length) return <p className="text-sm text-muted">Publish an opportunity first.</p>;
  return (
    <form action={action} className="space-y-4">
      <fieldset disabled={disabled} className="space-y-4">
        <label className="block"><span className="field-label">Opportunity</span><select name="opportunity_id" className="input">{opportunities.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}</select></label>
        <label className="block"><span className="field-label">Label <span className="font-normal text-muted">(optional)</span></span><input name="label" maxLength={120} className="input" placeholder="e.g. Saturday morning batch" /></label>
        <label className="block"><span className="field-label">Keep open for</span>
          <select name="duration_hours" defaultValue="3" className="input">{[1, 2, 3, 4, 6, 8, 12].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}</select>
        </label>
        <FormResult state={state} />
        <SubmitButton className="btn-primary w-full" pendingLabel="Opening…">Open session now</SubmitButton>
      </fieldset>
      {disabled && <p className="text-xs text-muted">Demo: open the existing sample session on the left to see the live code screen.</p>}
    </form>
  );
}
