import "server-only";
import { createClient } from "../supabase/server";
import { demoAudit, demoOpportunities, demoOrganisations, demoProfiles, demoReports } from "../demo-data";
import type { AuditEntry, Opportunity, Organisation, Profile, Report, Viewer } from "../types";

export async function adminOrganisations(v: Viewer, status?: string): Promise<Organisation[]> {
  if (v.isDemo) return demoOrganisations.filter((o) => !status || o.verification_status === status);
  const supabase = await createClient();
  let q = supabase.from("organisations").select("*").order("created_at", { ascending: false }).limit(200);
  if (status) q = q.eq("verification_status", status);
  const { data } = await q;
  return (data ?? []) as Organisation[];
}

export async function adminOpportunities(v: Viewer, status?: string): Promise<Opportunity[]> {
  if (v.isDemo) return demoOpportunities.filter((o) => !status || o.status === status);
  const supabase = await createClient();
  let q = supabase
    .from("opportunities")
    .select("*, organisation:organisations(id,slug,name,verification_status,is_demo,city,state)")
    .order("updated_at", { ascending: false })
    .limit(200);
  if (status) q = q.eq("status", status);
  const { data } = await q;
  return (data ?? []) as Opportunity[];
}

export async function adminUsers(v: Viewer, q?: string): Promise<Profile[]> {
  if (v.isDemo) return demoProfiles.filter((p) => !q || p.full_name.toLowerCase().includes(q.toLowerCase()));
  const supabase = await createClient();
  let query = supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(200);
  if (q) query = query.ilike("full_name", `%${q.replace(/[%,()*\\]/g, " ").trim()}%`);
  const { data } = await query;
  return (data ?? []) as Profile[];
}

export async function adminReports(v: Viewer): Promise<Report[]> {
  if (v.isDemo) return demoReports;
  const supabase = await createClient();
  const { data } = await supabase.from("reports").select("*").order("created_at", { ascending: false }).limit(200);
  return (data ?? []) as Report[];
}

export async function adminAudit(v: Viewer): Promise<AuditEntry[]> {
  if (v.isDemo) return demoAudit;
  const supabase = await createClient();
  const { data } = await supabase.from("admin_audit_log").select("*").order("created_at", { ascending: false }).limit(200);
  return (data ?? []) as AuditEntry[];
}

export async function adminCounts(v: Viewer) {
  if (v.isDemo) {
    return {
      pendingOrgs: demoOrganisations.filter((o) => o.verification_status === "pending").length,
      pendingOpps: demoOpportunities.filter((o) => o.status === "pending_review").length,
      openReports: demoReports.filter((r) => r.status === "open").length,
      users: demoProfiles.length,
    };
  }
  const supabase = await createClient();
  const head = { count: "exact" as const, head: true };
  const [a, b, c, d] = await Promise.all([
    supabase.from("organisations").select("id", head).eq("verification_status", "pending"),
    supabase.from("opportunities").select("id", head).eq("status", "pending_review"),
    supabase.from("reports").select("id", head).in("status", ["open", "reviewing"]),
    supabase.from("profiles").select("id", head),
  ]);
  return { pendingOrgs: a.count ?? 0, pendingOpps: b.count ?? 0, openReports: c.count ?? 0, users: d.count ?? 0 };
}
