import { CategoryTag } from "./OpportunityCard";
import { IconArrow, IconClock, IconPin } from "./icons";
import { PROGRAMMES, PROGRAMMES_CHECKED, type Programme } from "@/content/programmes";

const MODE = { in_person: "In person", remote: "Online", hybrid: "In person or online" } as const;

export function ProgrammeCard({ p }: { p: Programme }) {
  return (
    <article className="group card relative flex h-full flex-col p-5 transition-shadow duration-200 hover:shadow-[var(--shadow-lift)]">
      <div className="flex flex-wrap items-center gap-2">
        <CategoryTag id={p.category} />
        <span className="chip">{MODE[p.mode]}</span>
      </div>
      <p className="mt-3.5 text-sm font-semibold text-brand-700">{p.org}</p>
      <h3 className="mt-1 text-lg font-semibold leading-snug text-ink">
        <a href={p.apply} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none group-focus-within:underline">
          {p.title}
        </a>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
      <div className="mt-4 grid gap-1.5 text-sm text-ink-soft">
        <span className="flex items-start gap-2"><IconPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />{p.where}</span>
        <span className="flex items-start gap-2"><IconClock className="mt-0.5 h-4 w-4 shrink-0 text-muted" />{p.commitment}</span>
      </div>
      <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
        Apply on their site <IconArrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </p>
    </article>
  );
}

export function ProgrammeGrid({ category, limit }: { category?: string; limit?: number }) {
  const list = PROGRAMMES.filter((p) => !category || p.category === category).slice(0, limit);
  if (!list.length) return null;
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProgrammeCard key={p.id} p={p} />)}</div>
      <p className="mt-5 text-xs text-muted">
        Established programmes run by other organisations, summarised from their own websites (checked {PROGRAMMES_CHECKED}). Volunteer Connect is not affiliated with them and does not handle these applications.
      </p>
    </>
  );
}
