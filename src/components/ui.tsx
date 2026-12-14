import Link from "next/link";
import type { ReactNode } from "react";
import { IconCheck, IconShield } from "./icons";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-coral-400/70 bg-coral-50 px-2 py-0.5 text-xs font-semibold text-coral-800 ${className}`}>
      Demo data
    </span>
  );
}

export function VerifiedBadge({ label = "Verified organisation" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-verified-50 px-2 py-0.5 text-xs font-semibold text-verified">
      <IconShield className="h-3.5 w-3.5" /> {label}
    </span>
  );
}

const STATUS_TONE: Record<string, string> = {
  verified: "bg-verified-50 text-verified",
  accepted: "bg-verified-50 text-verified",
  published: "bg-verified-50 text-verified",
  resolved: "bg-verified-50 text-verified",
  pending: "bg-warn-50 text-warn",
  pending_review: "bg-warn-50 text-warn",
  applied: "bg-brand-50 text-brand-700",
  shortlisted: "bg-coral-50 text-coral-800",
  checked_in: "bg-brand-50 text-brand-700",
  open: "bg-warn-50 text-warn",
  reviewing: "bg-coral-50 text-coral-800",
  draft: "bg-sand text-ink-soft",
  closed: "bg-sand text-ink-soft",
  withdrawn: "bg-sand text-ink-soft",
  dismissed: "bg-sand text-ink-soft",
  declined: "bg-danger-50 text-danger",
  rejected: "bg-danger-50 text-danger",
  suspended: "bg-danger-50 text-danger",
};
const STATUS_LABEL: Record<string, string> = {
  pending_review: "In review", checked_in: "Awaiting verification", declined: "Not selected", pending: "Pending review",
};

export function StatusPill({ status }: { status: string }) {
  const label = STATUS_LABEL[status] ?? status.replace(/_/g, " ");
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_TONE[status] ?? "bg-sand text-ink-soft"}`}>
      {status === "verified" && <IconCheck className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface/60 px-6 py-12 text-center">
      <p className="display text-xl text-ink">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-sm text-muted">{children}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children, actions }: { eyebrow?: string; title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="on-brand relative overflow-hidden bg-brand-600 text-white">
      <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -top-10 h-[130%] w-auto opacity-[0.14]">
        <path d="M60 210 L160 310 L330 90" fill="none" stroke="#fff" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold text-brand-100">{eyebrow}</p>}
        <h1 className="display mt-3 max-w-3xl text-4xl leading-[1.05] sm:text-[3.25rem]">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{children}</div>}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "warn" | "success" | "error"; children: ReactNode }) {
  const tones = {
    info: "border-brand-200 bg-brand-50 text-brand-900",
    warn: "border-coral-400/50 bg-coral-50 text-coral-800",
    success: "border-verified/30 bg-verified-50 text-verified",
    error: "border-danger/30 bg-danger-50 text-danger",
  } as const;
  return <div role={tone === "error" ? "alert" : "status"} className={`rounded-2xl border px-4 py-3 text-sm ${tones[tone]}`}>{children}</div>;
}

export function Pagination({ page, total, pageSize, href }: { page: number; total: number; pageSize: number; href: (p: number) => string }) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      {page > 1 && <Link className="btn-secondary btn-sm" href={href(page - 1)}>Previous</Link>}
      <span className="px-3 text-sm text-muted">Page {page} of {pages}</span>
      {page < pages && <Link className="btn-secondary btn-sm" href={href(page + 1)}>Next</Link>}
    </nav>
  );
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="display mt-1 text-4xl text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Avatar({ name, className = "h-10 w-10 text-sm" }: { name: string; className?: string }) {
  const letters = name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("") || "?";
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700 ${className}`}>
      {letters}
    </span>
  );
}
