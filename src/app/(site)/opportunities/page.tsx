import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CATEGORIES, INDIAN_STATES, MODES, categoryLabel } from "@/lib/constants";
import { listOpportunities, PAGE_SIZE } from "@/lib/data/public";
import { isDemoMode } from "@/lib/config";
import { OpportunityCard, OpportunityGridSkeleton } from "@/components/OpportunityCard";
import { DemoBadge, EmptyState, Pagination } from "@/components/ui";
import { IconSearch } from "@/components/icons";
import { ProgrammeGrid } from "@/components/ProgrammeCard";

export const metadata: Metadata = {
  title: "Explore volunteering opportunities",
  description: "Search volunteering opportunities across India by cause, state and format. Every listing comes from a reviewed organisation.",
  alternates: { canonical: "/opportunities" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function OpportunitiesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const f = { q: one(sp.q).slice(0, 80), category: one(sp.category), state: one(sp.state), mode: one(sp.mode), page: Number(one(sp.page)) || 1 };
  const active = [f.q, f.category, f.state, f.mode].filter(Boolean).length;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-page py-10">
          <p className="eyebrow">Explore</p>
          <h1 className="display mt-2 flex flex-wrap items-center gap-3 text-4xl text-ink">
            {f.category ? categoryLabel(f.category) : "Volunteering opportunities"} {isDemoMode() && <DemoBadge />}
          </h1>
          <form className="mt-6 grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_0.8fr_auto]" role="search" aria-label="Filter opportunities">
            <label className="relative">
              <span className="sr-only">Search</span>
              <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input name="q" defaultValue={f.q} placeholder="Search by keyword, skill or city" className="input pl-10" />
            </label>
            <label>
              <span className="sr-only">Cause</span>
              <select name="category" defaultValue={f.category} className="input">
                <option value="">All causes</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">State</span>
              <select name="state" defaultValue={f.state} className="input">
                <option value="">All states</option>
                {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Format</span>
              <select name="mode" defaultValue={f.mode} className="input">
                <option value="">Any format</option>
                {MODES.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </label>
            <div className="flex gap-2">
              <button className="btn-primary flex-1 rounded-xl">Apply filters</button>
              {active > 0 && <Link href="/opportunities" className="btn-ghost rounded-xl">Clear</Link>}
            </div>
          </form>
        </div>
      </header>
      <div className="container-page py-10">
        <Suspense key={JSON.stringify(f)} fallback={<OpportunityGridSkeleton />}>
          <Results f={f} />
        </Suspense>
        {!f.q && !f.state && !f.mode && (
          <section className="mt-16 border-t border-line pt-12">
            <h2 className="display text-2xl sm:text-3xl">Established programmes you can join today</h2>
            <p className="mt-2 max-w-2xl text-muted">While organisations join Volunteer Connect, these well-known programmes are a good place to start.</p>
            <div className="mt-8"><ProgrammeGrid category={f.category || undefined} /></div>
          </section>
        )}
      </div>
    </>
  );
}

async function Results({ f }: { f: { q: string; category: string; state: string; mode: string; page: number } }) {
  const { items, total } = await listOpportunities(f);
  const qs = (p: number) => {
    const u = new URLSearchParams(Object.entries({ q: f.q, category: f.category, state: f.state, mode: f.mode }).filter(([, v]) => v) as [string, string][]);
    if (p > 1) u.set("page", String(p));
    return `/opportunities${u.size ? `?${u}` : ""}`;
  };
  if (!items.length) {
    return (
      f.q || f.category || f.state || f.mode ? (
        <EmptyState title="No listings on Volunteer Connect match yet" action={<Link href="/opportunities" className="btn-secondary">Clear filters</Link>}>
          Try a nearby state, switch to remote roles, or remove a filter. New opportunities appear as organisations complete review.
        </EmptyState>
      ) : (
        <EmptyState title="Organisations are joining now" action={<Link href="/signup?as=organisation" className="btn-primary">List your organisation</Link>}>
          Listings on Volunteer Connect appear here once an organisation has been reviewed. Until then, try one of the established programmes below.
        </EmptyState>
      )
    );
  }
  return (
    <>
      <p className="mb-5 text-sm text-muted" aria-live="polite">{total} {total === 1 ? "opportunity" : "opportunities"}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((o) => <OpportunityCard key={o.id} o={o} />)}
      </div>
      <Pagination page={f.page} total={total} pageSize={PAGE_SIZE} href={qs} />
    </>
  );
}
