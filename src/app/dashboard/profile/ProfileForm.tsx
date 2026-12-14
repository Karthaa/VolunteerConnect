"use client";
import { useActionState } from "react";
import { updateProfile } from "@/lib/actions/volunteer";
import { AVAILABILITY, CATEGORIES, INDIAN_STATES } from "@/lib/constants";
import { FormResult, SubmitButton } from "@/components/forms";
import type { Profile } from "@/lib/types";

export function ProfileForm({ profile, email, disabled }: { profile: Profile; email: string | null; disabled: boolean }) {
  const [state, action] = useActionState(updateProfile, null);
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <fieldset disabled={disabled} className="card grid gap-5 p-6 sm:grid-cols-2 disabled:opacity-90">
        <legend className="sr-only">About you</legend>
        <label className="block sm:col-span-2"><span className="field-label">Full name</span><input name="full_name" defaultValue={profile.full_name} required maxLength={120} className="input" /></label>
        <label className="block sm:col-span-2"><span className="field-label">Headline</span><input name="headline" defaultValue={profile.headline ?? ""} maxLength={160} className="input" placeholder="e.g. Final-year nursing student, weekends free" /></label>
        <label className="block sm:col-span-2"><span className="field-label">About you</span><textarea name="bio" defaultValue={profile.bio ?? ""} maxLength={2000} rows={4} className="input" /></label>
        <label className="block"><span className="field-label">City</span><input name="city" defaultValue={profile.city ?? ""} maxLength={80} className="input" autoComplete="address-level2" /></label>
        <label className="block"><span className="field-label">State</span>
          <select name="state" defaultValue={profile.state ?? ""} className="input"><option value="">Choose…</option>{INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="block sm:col-span-2"><span className="field-label">Skills</span><input name="skills" defaultValue={profile.skills.join(", ")} className="input" placeholder="Teaching, Malayalam, First aid, Spreadsheets" /><span className="field-hint">Separate with commas. Used to match you with roles.</span></label>
        {email && <p className="text-sm text-muted sm:col-span-2">Signed in as {email}</p>}
      </fieldset>
      <fieldset disabled={disabled} className="card space-y-5 p-6 xl:self-start">
        <legend className="sr-only">Preferences</legend>
        <div>
          <p className="field-label">Causes you care about</p>
          <div className="grid gap-2">
            {CATEGORIES.map((c) => (
              <label key={c.id} className="flex items-center gap-2 text-sm text-ink-soft"><input type="checkbox" name="causes" value={c.id} defaultChecked={profile.causes.includes(c.id)} className="accent-peacock-600" /> {c.label}</label>
            ))}
          </div>
        </div>
        <label className="block"><span className="field-label">Usually available</span>
          <select name="availability" defaultValue={profile.availability ?? ""} className="input"><option value="">Not set</option>{AVAILABILITY.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}</select>
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-soft"><input type="checkbox" name="remote_ok" defaultChecked={profile.remote_ok} className="accent-peacock-600" /> Show me remote opportunities</label>
        <label className="flex items-start gap-2 text-sm text-ink-soft"><input type="checkbox" name="is_adult_confirmed" defaultChecked={profile.is_adult_confirmed} required className="mt-1 accent-peacock-600" /> I confirm I am 18 or older (required to apply)</label>
        <FormResult state={state} />
        <SubmitButton className="btn-primary w-full">Save profile</SubmitButton>
      </fieldset>
    </form>
  );
}
