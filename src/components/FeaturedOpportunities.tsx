"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isDemoMode } from "@/lib/config";
import type { Opportunity } from "@/lib/types";
import { OpportunityCard, OpportunityGridSkeleton } from "./OpportunityCard";
import { EmptyState } from "./ui";

/**
 * The home page is prerendered, so live listings are fetched in the browser
 * (public data, read through row level security with the anon key).
 */
export function FeaturedOpportunities({ initial }: { initial: Opportunity[] }) {
  const demo = isDemoMode();
  const [items, setItems] = useState<Opportunity[] | null>(demo ? initial : null);
  useEffect(() => {
    if (demo) return;
    (async () => {
      const { createClient } = await import("@/lib/supabase/browser");
      const { data } = await createClient()
        .from("opportunities")
        .select("*, organisation:organisations!inner(id,slug,name,verification_status,is_demo,city,state)")
        .eq("status", "published")
        .eq("organisation.verification_status", "verified")
        .or(`ends_at.is.null,ends_at.gte.${new Date().toISOString()}`)
        .order("starts_at", { ascending: true, nullsFirst: false })
        .limit(6);
      setItems((data ?? []) as Opportunity[]);
    })().catch(() => setItems([]));
  }, [demo]);

  if (items === null) return <div className="mt-8"><OpportunityGridSkeleton count={3} /></div>;
  if (!items.length) {
    return (
      <div className="mt-8">
        <EmptyState title="We are onboarding our first organisations" action={<Link href="/signup?as=organisation" className="btn-primary">List your organisation</Link>}>
          Volunteer Connect is new. Verified opportunities will appear here as organisations complete review. Nothing is shown until it is real.
        </EmptyState>
      </div>
    );
  }
  return <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((o) => <OpportunityCard key={o.id} o={o} />)}</div>;
}
