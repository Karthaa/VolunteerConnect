import "server-only";
import { isDemoMode } from "../config";
import { createClient } from "../supabase/server";
import { demoOpportunities, demoOrganisations, demoRecords, demoApplications } from "../demo-data";
import type { Opportunity, Organisation } from "../types";

export const PAGE_SIZE = 12;
const ORG_FIELDS = "id,slug,name,verification_status,is_demo,city,state";
const OPP_SELECT = `*, organisation:organisations!inner(${ORG_FIELDS})`;

export interface OpportunityFilters {
  q?: string;
  category?: string;
  state?: string;
  mode?: string;
  page?: number;
}

const contains = (hay: string | null | undefined, needle: string) => (hay ?? "").toLowerCase().includes(needle.toLowerCase());
// Characters that would break a PostgREST or() filter are stripped from search text.
const cleanSearch = (q: string) => q.replace(/[,()%*\\]/g, " ").trim().slice(0, 80);

export async function listOpportunities(f: OpportunityFilters): Promise<{ items: Opportunity[]; total: number }> {
  const page = Math.max(1, f.page ?? 1);
  if (isDemoMode()) {
    let items = demoOpportunities.filter((o) => o.status === "published" && o.organisation?.verification_status === "verified");
    if (f.q) items = items.filter((o) => contains(o.title, f.q!) || contains(o.summary, f.q!) || contains(o.city, f.q!) || o.skills.some((s) => contains(s, f.q!)));
    if (f.category) items = items.filter((o) => o.category === f.category);
    if (f.state) items = items.filter((o) => o.state === f.state || (f.state === "remote" && o.mode === "remote"));
    if (f.mode) items = items.filter((o) => o.mode === f.mode);
    items = [...items].sort((a, b) => (a.starts_at ?? "9").localeCompare(b.starts_at ?? "9"));
    return { items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total: items.length };
  }
  const supabase = await createClient();
  let query = supabase
    .from("opportunities")
    .select(OPP_SELECT, { count: "exact" })
    .eq("status", "published")
    .eq("organisation.verification_status", "verified")
    .or(`ends_at.is.null,ends_at.gte.${new Date().toISOString()}`);
  const q = f.q ? cleanSearch(f.q) : "";
  if (q) query = query.or(`title.ilike.%${q}%,summary.ilike.%${q}%,city.ilike.%${q}%`);
  if (f.category) query = query.eq("category", f.category);
  if (f.state) query = query.eq("state", f.state);
  if (f.mode) query = query.eq("mode", f.mode);
  const { data, count, error } = await query
    .order("starts_at", { ascending: true, nullsFirst: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (error) throw new Error(error.message);
  return { items: (data ?? []) as Opportunity[], total: count ?? 0 };
}

export async function featuredOpportunities(limit = 6): Promise<Opportunity[]> {
  return (await listOpportunities({})).items.slice(0, limit);
}

export async function getOpportunity(slug: string): Promise<(Opportunity & { accepted: number }) | null> {
  if (isDemoMode()) {
    const o = demoOpportunities.find((x) => x.slug === slug && x.status === "published");
    if (!o) return null;
    return { ...o, accepted: demoApplications.filter((a) => a.opportunity_id === o.id && a.status === "accepted").length };
  }
  const supabase = await createClient();
  const { data } = await supabase.from("opportunities").select(OPP_SELECT).eq("slug", slug).maybeSingle();
  if (!data) return null;
  const { data: accepted } = await supabase.rpc("opportunity_fill", { p_opp: data.id });
  return { ...(data as Opportunity), accepted: Number(accepted ?? 0) };
}

export async function listOrganisations(f: { q?: string; state?: string; type?: string }): Promise<Organisation[]> {
  if (isDemoMode()) {
    let items = demoOrganisations.filter((o) => o.verification_status === "verified");
    if (f.q) items = items.filter((o) => contains(o.name, f.q!) || contains(o.tagline, f.q!));
    if (f.state) items = items.filter((o) => o.state === f.state);
    if (f.type) items = items.filter((o) => o.type === f.type);
    return items;
  }
  const supabase = await createClient();
  let query = supabase.from("organisations").select("*").eq("verification_status", "verified");
  const q = f.q ? cleanSearch(f.q) : "";
  if (q) query = query.or(`name.ilike.%${q}%,tagline.ilike.%${q}%`);
  if (f.state) query = query.eq("state", f.state);
  if (f.type) query = query.eq("type", f.type);
  const { data, error } = await query.order("name").limit(100);
  if (error) throw new Error(error.message);
  return (data ?? []) as Organisation[];
}

export async function getOrganisation(slug: string): Promise<{ org: Organisation; opportunities: Opportunity[]; verifiedHours: number } | null> {
  if (isDemoMode()) {
    const org = demoOrganisations.find((o) => o.slug === slug && o.verification_status === "verified");
    if (!org) return null;
    const hours = demoRecords.filter((r) => r.org_id === org.id && r.status === "verified").reduce((s, r) => s + Number(r.hours ?? 0), 0);
    return { org, opportunities: demoOpportunities.filter((o) => o.org_id === org.id), verifiedHours: hours };
  }
  const supabase = await createClient();
  const { data: org } = await supabase.from("organisations").select("*").eq("slug", slug).eq("verification_status", "verified").maybeSingle();
  if (!org) return null;
  const { data: opps } = await supabase.from("opportunities").select(OPP_SELECT).eq("org_id", org.id).eq("status", "published").order("starts_at");
  return { org: org as Organisation, opportunities: (opps ?? []) as Opportunity[], verifiedHours: 0 };
}

export interface PlatformStats {
  verified_organisations: number;
  published_opportunities: number;
  verified_records: number;
  verified_hours: number;
  demo: boolean;
}

export async function platformStats(): Promise<PlatformStats> {
  if (isDemoMode()) {
    return { verified_organisations: 0, published_opportunities: 0, verified_records: 0, verified_hours: 0, demo: true };
  }
  const supabase = await createClient();
  const { data } = await supabase.rpc("platform_stats").single<Omit<PlatformStats, "demo">>();
  return {
    verified_organisations: Number(data?.verified_organisations ?? 0),
    published_opportunities: Number(data?.published_opportunities ?? 0),
    verified_records: Number(data?.verified_records ?? 0),
    verified_hours: Number(data?.verified_hours ?? 0),
    demo: false,
  };
}

export interface CertificateCheck {
  volunteer_name: string;
  opportunity_title: string;
  organisation_name: string;
  organisation_slug: string;
  hours: number;
  participated_on: string;
  verified_at: string | null;
  status: "checked_in" | "verified" | "rejected";
  method: "qr_code" | "manual";
  is_demo: boolean;
}

export async function verifyCertificate(code: string): Promise<CertificateCheck | null> {
  const clean = code.trim().toUpperCase();
  if (isDemoMode()) {
    const r = demoRecords.find((x) => x.certificate_code === clean);
    if (!r) return null;
    return {
      volunteer_name: r.volunteer!.full_name, opportunity_title: r.opportunity!.title, organisation_name: r.organisation!.name,
      organisation_slug: r.organisation!.slug, hours: Number(r.hours), participated_on: r.checked_in_at, verified_at: r.verified_at,
      status: r.status, method: r.method, is_demo: true,
    };
  }
  if (!/^[0-9A-F]{12}$/.test(clean)) return null;
  const supabase = await createClient();
  const { data } = await supabase.rpc("verify_certificate", { p_code: clean }).maybeSingle<CertificateCheck>();
  return data ?? null;
}
