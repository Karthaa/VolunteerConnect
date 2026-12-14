"use client";
import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";

export function SubmitButton({ children, className = "btn-primary", pendingLabel = "Saving…", name, value }: { children: ReactNode; className?: string; pendingLabel?: string; name?: string; value?: string }) {
  const { pending, data } = useFormStatus();
  const isThis = pending && (!name || data?.get(name) === value);
  return (
    <button type="submit" className={className} disabled={pending} aria-disabled={pending} name={name} value={value}>
      {isThis ? pendingLabel : children}
    </button>
  );
}

export function Field({ label, name, hint, error, children }: { label: string; name: string; hint?: string; error?: string; children?: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}</label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="field-hint">{hint}</p>}
      {error && <p className="mt-1 text-xs font-medium text-danger">{error}</p>}
    </div>
  );
}

export function FormResult({ state }: { state: { ok: boolean; error?: string; message?: string } | null }) {
  if (!state) return null;
  if (!state.ok) return <p role="alert" className="rounded-xl bg-danger-50 px-3.5 py-2.5 text-sm text-danger">{state.error}</p>;
  if (state.message) return <p role="status" className="rounded-xl bg-verified-50 px-3.5 py-2.5 text-sm text-verified">{state.message}</p>;
  return null;
}
