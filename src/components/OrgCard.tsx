import Link from "next/link";
import type { Organisation } from "@/lib/types";
import { orgTypeLabel } from "@/lib/constants";
import { placeLabel } from "@/lib/format";
import { DemoBadge, VerifiedBadge } from "./ui";

export function OrgCard({ org }: { org: Organisation }) {
  return (
    <article className="card relative flex h-full flex-col p-6 transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-start gap-4">
        <span aria-hidden className="display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-xl text-peacock-700">
          {org.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug text-ink">
            <Link href={`/organisations/${org.slug}`} className="after:absolute after:inset-0">{org.name}</Link>
          </h3>
          <p className="text-sm text-muted">{orgTypeLabel(org.type)} · {placeLabel(org.city, org.state)}</p>
        </div>
      </div>
      {org.tagline && <p className="mt-4 text-sm leading-relaxed text-ink-soft">{org.tagline}</p>}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        {org.verification_status === "verified" && <VerifiedBadge />}
        {org.is_demo && <DemoBadge />}
      </div>
    </article>
  );
}
