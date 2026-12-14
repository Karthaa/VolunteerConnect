"use client";
import { useActionState } from "react";
import { addManualRecord } from "@/lib/actions/org";
import { FormResult, SubmitButton } from "@/components/forms";

export function ManualRecordForm({ orgId, options, disabled }: { orgId: string; options: { id: string; label: string }[]; disabled: boolean }) {
  const [state, action] = useActionState(addManualRecord, null);
  if (!options.length) return <p className="text-sm text-muted">No accepted volunteers yet.</p>;
  return (
    <form action={action} className="space-y-3">
      <fieldset disabled={disabled} className="space-y-3">
        <input type="hidden" name="org_id" value={orgId} />
        <label className="block"><span className="field-label">Volunteer</span><select name="application_id" className="input">{options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></label>
        <label className="block"><span className="field-label">Date</span><input type="date" name="date" className="input" /></label>
        <FormResult state={state} />
        <SubmitButton className="btn-secondary w-full">Record attendance</SubmitButton>
      </fieldset>
    </form>
  );
}
