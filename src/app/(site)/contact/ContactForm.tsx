"use client";
import { useActionState } from "react";
import { submitContact } from "@/lib/actions/volunteer";
import { FormResult, SubmitButton } from "@/components/forms";

export function ContactForm() {
  const [state, action] = useActionState(submitContact, null);
  if (state?.ok) return <div className="card p-8"><FormResult state={state} /></div>;
  return (
    <form action={action} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <label className="block"><span className="field-label">Your name</span><input name="name" required maxLength={120} autoComplete="name" className="input" /></label>
      <label className="block"><span className="field-label">Email</span><input name="email" type="email" required maxLength={200} autoComplete="email" className="input" /></label>
      <label className="block sm:col-span-2"><span className="field-label">Topic</span>
        <select name="topic" className="input" defaultValue="volunteer">
          <option value="volunteer">Volunteering</option>
          <option value="organisation">Listing an organisation</option>
          <option value="partnership">Partnership (college, CSR, NGO network)</option>
          <option value="press">Press</option>
          <option value="other">Something else</option>
        </select>
      </label>
      <label className="block sm:col-span-2"><span className="field-label">Message</span><textarea name="message" required minLength={10} maxLength={4000} rows={6} className="input" /></label>
      <div className="hidden" aria-hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2"><FormResult state={state} /></div>
      <div className="sm:col-span-2"><SubmitButton pendingLabel="Sending…">Send message</SubmitButton></div>
    </form>
  );
}
