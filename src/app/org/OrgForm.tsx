"use client";
import { useActionState } from "react";
import { createOrganisation, updateOrganisation } from "@/lib/actions/org";
import { CATEGORIES, INDIAN_STATES, ORG_TYPES } from "@/lib/constants";
import { FormResult, SubmitButton } from "@/components/forms";
import type { Organisation } from "@/lib/types";

export function OrgForm({ org, disabled }: { org?: Organisation; disabled?: boolean }) {
  const [state, action] = useActionState(org ? updateOrganisation : createOrganisation, null);
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {org && <input type="hidden" name="org_id" value={org.id} />}
      <fieldset disabled={disabled} className="card grid gap-5 p-6 sm:grid-cols-2">
        <legend className="sr-only">Organisation details</legend>
        <label className="block sm:col-span-2"><span className="field-label">Organisation name</span><input name="name" defaultValue={org?.name} required maxLength={160} className="input" /></label>
        <label className="block"><span className="field-label">Type</span>
          <select name="type" defaultValue={org?.type ?? "ngo"} className="input">{ORG_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
        </label>
        <label className="block"><span className="field-label">Founded (year)</span><input name="founded_year" type="number" min={1800} max={2100} defaultValue={org?.founded_year ?? ""} className="input" /></label>
        <label className="block sm:col-span-2"><span className="field-label">One-line description</span><input name="tagline" defaultValue={org?.tagline ?? ""} maxLength={200} className="input" /></label>
        <label className="block sm:col-span-2"><span className="field-label">About the organisation</span><textarea name="description" defaultValue={org?.description ?? ""} maxLength={5000} rows={6} className="input" /></label>
        <label className="block"><span className="field-label">City</span><input name="city" defaultValue={org?.city ?? ""} maxLength={80} className="input" /></label>
        <label className="block"><span className="field-label">State</span>
          <select name="state" defaultValue={org?.state ?? ""} className="input"><option value="">Choose…</option>{INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="block"><span className="field-label">Website or public page</span><input name="website" type="url" defaultValue={org?.website ?? ""} placeholder="https://" className="input" /></label>
        <label className="block"><span className="field-label">Contact email</span><input name="contact_email" type="email" defaultValue={org?.contact_email ?? ""} className="input" /></label>
      </fieldset>
      <fieldset disabled={disabled} className="card space-y-5 p-6 xl:self-start">
        <legend className="sr-only">Causes and verification</legend>
        <div>
          <p className="field-label">Causes</p>
          <div className="grid gap-2">{CATEGORIES.map((c) => <label key={c.id} className="flex items-center gap-2 text-sm text-ink-soft"><input type="checkbox" name="causes" value={c.id} defaultChecked={org?.causes.includes(c.id)} className="accent-peacock-600" /> {c.label}</label>)}</div>
        </div>
        <label className="block"><span className="field-label">Registration reference <span className="font-normal text-muted">(optional)</span></span><input name="registration_reference" defaultValue={org?.registration_reference ?? ""} maxLength={120} className="input" placeholder="e.g. NGO Darpan ID, trust or society number" /><span className="field-hint">Seen only by administrators, to speed up review.</span></label>
        <FormResult state={state} />
        <SubmitButton className="btn-primary w-full">{org ? "Save changes" : "Submit for review"}</SubmitButton>
      </fieldset>
    </form>
  );
}
