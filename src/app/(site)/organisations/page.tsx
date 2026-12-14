import type { Metadata } from "next";
import Link from "next/link";
import { INDIAN_STATES, ORG_TYPES } from "@/lib/constants";
import { listOrganisations } from "@/lib/data/public";
import { OrgCard } from "@/components/OrgCard";
import { EmptyState, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Organisations",
  description: "Verified NGOs, community groups, institutions and initiatives looking for volunteers on Volunteer Connect.",
  alternates: { canonical: "/organisations" },
};

type SP = Promise<Record<string, string | undefined>>;

export default async function OrganisationsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const f = { q: (sp.q ?? "").slice(0, 80), state: sp.state ?? "", type: sp.type ?? "" };
  const orgs = await listOrganisations(f);
  return (
    <>
      <PageIntro eyebrow="Organisations" title="Groups doing the work on the ground">
        Every organisation listed here has been reviewed by our team before publishing opportunities. <Link href="/trust" className="link">How we review</Link>
      </PageIntro>
      <div className="container-page py-10">
        <form className="mb-8 grid gap-3 sm:grid-cols-[1.5fr_1fr_1fr_auto]" role="search" aria-label="Filter organisations">
          <label><span className="sr-only">Search</span><input name="q" defaultValue={f.q} className="input" placeholder="Search by name" /></label>
          <label><span className="sr-only">State</span>
            <select name="state" defaultValue={f.state} className="input"><option value="">All states</option>{INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label><span className="sr-only">Type</span>
            <select name="type" defaultValue={f.type} className="input"><option value="">All types</option>{ORG_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
          </label>
          <button className="btn-primary rounded-xl">Filter</button>
        </form>
        {orgs.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{orgs.map((o) => <OrgCard key={o.id} org={o} />)}</div>
        ) : (
          <EmptyState title="No verified organisations match yet" action={<Link href="/signup?as=organisation" className="btn-primary">Register your organisation</Link>}>
            We are onboarding organisations one at a time and only list them after review.
          </EmptyState>
        )}
      </div>
    </>
  );
}
