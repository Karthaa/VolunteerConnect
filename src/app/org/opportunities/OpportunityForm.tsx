"use client";
import { useActionState, useState } from "react";
import { saveOpportunity } from "@/lib/actions/org";
import { CATEGORIES, INDIAN_STATES, MODES } from "@/lib/constants";
import { FormResult, SubmitButton } from "@/components/forms";
import type { Opportunity } from "@/lib/types";

/** Converts an ISO date to the value a datetime-local input expects, in IST. */
const toLocal = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(new Date(iso).getTime() + 5.5 * 3_600_000);
  return d.toISOString().slice(0, 16);
};

export function OpportunityForm({ orgId, opp, verified, disabled }: { orgId: string; opp?: Opportunity; verified: boolean; disabled?: boolean }) {
  const [state, action] = useActionState(saveOpportunity, null);
  const [mode, setMode] = useState(opp?.mode ?? "in_person");
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <input type="hidden" name="org_id" value={orgId} />
      {opp && <input type="hidden" name="id" value={opp.id} />}
      <fieldset disabled={disabled} className="card grid gap-5 p-6 sm:grid-cols-2">
        <legend className="sr-only">Opportunity</legend>
        <label className="block sm:col-span-2"><span className="field-label">Title</span><input name="title" defaultValue={opp?.title} required minLength={4} maxLength={140} className="input" placeholder="e.g. Weekend reading circle facilitator" /></label>
        <label className="block sm:col-span-2"><span className="field-label">Summary</span><input name="summary" defaultValue={opp?.summary} required minLength={10} maxLength={300} className="input" /><span className="field-hint">One sentence shown on cards and in search.</span></label>
        <label className="block sm:col-span-2"><span className="field-label">What volunteers will do</span><textarea name="description" defaultValue={opp?.description} rows={7} maxLength={8000} className="input" /></label>
        <label className="block"><span className="field-label">Cause</span><select name="category" defaultValue={opp?.category ?? "education"} className="input">{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
        <label className="block"><span className="field-label">Format</span><select name="mode" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className="input">{MODES.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
        {mode !== "remote" && (
          <>
            <label className="block"><span className="field-label">City</span><input name="city" defaultValue={opp?.city ?? ""} maxLength={80} className="input" /></label>
            <label className="block"><span className="field-label">State</span><select name="state" defaultValue={opp?.state ?? ""} required className="input"><option value="">Choose…</option>{INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="block sm:col-span-2"><span className="field-label">Venue or meeting point</span><input name="address" defaultValue={opp?.address ?? ""} maxLength={300} className="input" /><span className="field-hint">Use a public venue. Shown on the listing.</span></label>
          </>
        )}
        <label className="block sm:col-span-2"><span className="field-label">Requirements</span><textarea name="requirements" defaultValue={opp?.requirements ?? ""} rows={3} maxLength={2000} className="input" placeholder="What to bring, briefings, language, physical activity…" /></label>
        <label className="block sm:col-span-2"><span className="field-label">Helpful skills</span><input name="skills" defaultValue={opp?.skills.join(", ")} className="input" placeholder="Comma separated" /></label>
      </fieldset>
      <fieldset disabled={disabled} className="card space-y-5 p-6 xl:self-start">
        <legend className="sr-only">Schedule and publishing</legend>
        <label className="block"><span className="field-label">Starts (IST)</span><input type="datetime-local" name="starts_at" defaultValue={toLocal(opp?.starts_at ?? null)} className="input" /></label>
        <label className="block"><span className="field-label">Ends (IST)</span><input type="datetime-local" name="ends_at" defaultValue={toLocal(opp?.ends_at ?? null)} className="input" /></label>
        <label className="block"><span className="field-label">Commitment</span><input name="commitment" defaultValue={opp?.commitment ?? ""} maxLength={160} className="input" placeholder="e.g. Saturdays for 6 weeks" /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="field-label">Hours / session</span><input type="number" step="0.5" min="0.5" max="24" name="hours_per_session" defaultValue={opp?.hours_per_session ?? ""} className="input" /></label>
          <label className="block"><span className="field-label">Volunteers needed</span><input type="number" min="1" max="10000" name="volunteers_needed" defaultValue={opp?.volunteers_needed ?? ""} className="input" /></label>
        </div>
        {!verified && <p className="rounded-xl bg-marigold-50 px-3 py-2 text-xs text-marigold-800">Your organisation is not verified yet, so publishing sends this to the review queue.</p>}
        <FormResult state={state} />
        <div className="flex flex-col gap-2">
          <SubmitButton name="intent" value="publish" className="btn-primary w-full" pendingLabel="Publishing…">{verified ? "Publish" : "Submit for review"}</SubmitButton>
          <SubmitButton name="intent" value="draft" className="btn-secondary w-full">Save as draft</SubmitButton>
        </div>
      </fieldset>
    </form>
  );
}
