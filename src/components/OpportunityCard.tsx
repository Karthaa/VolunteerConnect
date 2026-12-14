import Link from "next/link";
import type { Opportunity } from "@/lib/types";
import { categoryShort, modeLabel } from "@/lib/constants";
import { formatDateTime, placeLabel } from "@/lib/format";
import { DemoBadge } from "./ui";
import { IconCalendar, IconClock, IconPin, IconShield } from "./icons";

const CATEGORY_TINT: Record<string, string> = {
  education: "bg-[#e9f1fb] text-[#1f4f86]",
  environment: "bg-[#e8f4ec] text-[#22613b]",
  health: "bg-[#fbecec] text-[#8f2b2b]",
  disaster_relief: "bg-[#fdf0e3] text-[#8a4a0b]",
  animal_welfare: "bg-[#f4eefb] text-[#5b3a8a]",
  rural_development: "bg-[#f3f0e2] text-[#5f5418]",
  women_child_welfare: "bg-[#fcebf3] text-[#8a2a5b]",
  digital_literacy: "bg-[#e7f5f6] text-[#0b555c]",
  community_development: "bg-[#eef0f3] text-[#2c3a4b]",
  other: "bg-sand text-ink-soft",
};

export function CategoryTag({ id }: { id: string }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_TINT[id] ?? CATEGORY_TINT.other}`}>{categoryShort(id)}</span>;
}

export function OpportunityCard({ o, reasons }: { o: Opportunity; reasons?: string[] }) {
  return (
    <article className="group card relative flex h-full flex-col p-5 transition-shadow duration-200 hover:shadow-[var(--shadow-lift)]">
      <div className="flex flex-wrap items-center gap-2">
        <CategoryTag id={o.category} />
        <span className="chip">{modeLabel(o.mode)}</span>
        {o.is_demo && <DemoBadge className="ml-auto" />}
      </div>
      <h3 className="mt-3.5 text-lg font-semibold leading-snug text-ink">
        <Link href={`/opportunities/${o.slug}`} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none group-focus-within:underline">
          {o.title}
        </Link>
      </h3>
      {o.organisation && (
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          {o.organisation.verification_status === "verified" && <IconShield className="h-4 w-4 text-verified" />}
          {o.organisation.name}
        </p>
      )}
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">{o.summary}</p>
      <dl className="mt-auto grid gap-1.5 pt-5 text-sm text-ink-soft">
        <div className="flex items-center gap-2"><IconPin className="h-4 w-4 text-muted" /><dt className="sr-only">Location</dt><dd>{placeLabel(o.city, o.state, o.mode)}</dd></div>
        <div className="flex items-center gap-2"><IconCalendar className="h-4 w-4 text-muted" /><dt className="sr-only">When</dt><dd>{o.starts_at ? formatDateTime(o.starts_at) : o.commitment ?? "Flexible timing"}</dd></div>
        {o.hours_per_session && <div className="flex items-center gap-2"><IconClock className="h-4 w-4 text-muted" /><dt className="sr-only">Time</dt><dd>{o.hours_per_session} hours a session</dd></div>}
      </dl>
      {reasons && reasons.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-line pt-3 text-xs text-peacock-700">
          {reasons.map((r) => <li key={r}>• {r}</li>)}
        </ul>
      )}
    </article>
  );
}

export function OpportunityGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading opportunities">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card space-y-3 p-5">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-6 w-4/5" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-10 w-full" />
          <div className="skeleton h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
